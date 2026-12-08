
import { useEffect, useState } from "react";
import { api } from "../api";
import ProductPopupFlow from "../components/ProductPopupFlow";
import "../styles/ProductResultsPopup.css";
import "../styles/YourWishlist.css";

// Displays a product image or a fallback if the image cannot load
function WishlistImage({ src, alt, className = "" }) {
  const [imageFailed, setImageFailed] = useState(false);

  if (!src || imageFailed) {
    return (
      <div className={`${className} wishlist-image-fallback`}>
        <span>image unavailable</span>
      </div>
    );
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      onError={() => setImageFailed(true)}
    />
  );
}

// Individual wishlist card with a front and back
function WishlistCard({ savedProduct, onSaveCaption }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [captionDraft, setCaptionDraft] = useState(
    savedProduct.caption || ""
  );
  const [captionSaving, setCaptionSaving] = useState(false);
  const [captionError, setCaptionError] = useState("");

  const handleSave = async () => {
    try {
      setCaptionSaving(true);
      setCaptionError("");

      await onSaveCaption(savedProduct, captionDraft);
      setIsEditing(false);
    } catch (error) {
      setCaptionError(error.message);
    } finally {
      setCaptionSaving(false);
    }
  };

  return (
    <div className={`wishlist-card ${isFlipped ? "flipped" : ""}`}>
      <div className="wishlist-card-inner">

        {/* Front: Product image */}
        <div
          className="wishlist-card-front"
          onClick={() => setIsFlipped(true)}
        >
          <WishlistImage
            src={savedProduct.product.image}
            alt={savedProduct.product.name}
          />
        </div>

        {/* Back: Product details */}
        <div className="wishlist-card-back">
          <button
            className="wishlist-card-back-btn"
            type="button"
            onClick={() => setIsFlipped(false)}
          >
            Back to image
          </button>

          <h3>{savedProduct.product.name}</h3>

          <p>{savedProduct.product.brand}</p>

          <p>
            Shade: {savedProduct.shade?.name || "Not selected"}
          </p>

          <div className="wishlist-card-caption">
            <h4>My caption</h4>

            {isEditing ? (
              <>
                <textarea
                  value={captionDraft}
                  onChange={(event) =>
                    setCaptionDraft(event.target.value)
                  }
                  placeholder="Write a caption..."
                  maxLength={200}
                />

                <p>{captionDraft.length}/200</p>

                {captionError && <p>{captionError}</p>}

                <button
                  type="button"
                  onClick={handleSave}
                  disabled={captionSaving}
                >
                  {captionSaving ? "Saving..." : "Save"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCaptionDraft(savedProduct.caption || "");
                    setIsEditing(false);
                    setCaptionError("");
                  }}
                  disabled={captionSaving}
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <p>{savedProduct.caption || "No caption yet."}</p>

                {/* <button
                  type="button"
                  onClick={() => {
                    setCaptionDraft(savedProduct.caption || "");
                    setIsEditing(true);
                  }}
                >
                  Edit caption
                </button> */}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function YourWishlist() {
  const [showPopup, setShowPopup] = useState(false);
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // Load saved wishlist products
  useEffect(() => {
    async function loadWishlist() {
      try {
        const products = await api("/me/products?list=wishlist");
        setWishlistProducts(products);
      } catch (error) {
        console.error("Could not load wishlist:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadWishlist();
  }, []);

  // Save selected products to the wishlist
  const handleComplete = async (result) => {
    const savedProducts = [];

    for (const product of result.products) {
      const savedProduct = await api("/me/products", {
        method: "POST",
        body: {
          list: result.destination,
          product: product,
          shade: product.selectedShade || {},
          caption: product.caption || ""
        }
      });

      savedProducts.push(savedProduct);
    }

    setWishlistProducts((previous) => {
      const updated = [...previous];

      savedProducts.forEach((savedProduct) => {
        const existingIndex = updated.findIndex(
          (item) => item._id === savedProduct._id
        );

        if (existingIndex >= 0) {
          updated[existingIndex] = savedProduct;
        } else {
          updated.unshift(savedProduct);
        }
      });

      return updated;
    });
  };

  // Save a caption for a wishlist product
  const handleSaveCaption = async (savedProduct, caption) => {
    const updatedProduct = await api(
      `/me/products/${savedProduct._id}/caption`,
      {
        method: "PUT",
        body: { caption }
      }
    );

    setWishlistProducts((previous) =>
      previous.map((item) =>
        item._id === updatedProduct._id ? updatedProduct : item
      )
    );
  };

  const filteredProducts = wishlistProducts.filter((savedProduct) => {
    const searchText = search.toLowerCase().trim();

    const name = savedProduct.product.name || "";
    const brand = savedProduct.product.brand || "";
    const productType = savedProduct.product.productType || "";
    const shade = savedProduct.shade?.name || "";
    const caption = savedProduct.caption || "";

    return (
      name.toLowerCase().includes(searchText) ||
      brand.toLowerCase().includes(searchText) ||
      productType.toLowerCase().includes(searchText) ||
      shade.toLowerCase().includes(searchText) ||
      caption.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="shelf-content wishlist-page">
      <div className="yourshelf-title">
        <p id="yourshelf-your">your&nbsp;</p>
        <p id="yourshelf-shelf">wishlist</p>
      </div>

      <div className="shelf-controls">
        {/* <button className="shelf-btn" type="button">
          filter
        </button> */}

        <label className="shelf-search">
          <input
            type="text"
            placeholder="find your product..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>

        <button
          className="shelf-btn shelf-add-btn"
          type="button"
          onClick={() => setShowPopup(true)}
        >
          <span>add</span>
          <span aria-hidden="true">+</span>
        </button>
      </div>

      {loading && <p>Loading wishlist...</p>}
      {error && <p>{error}</p>}

      {/* Pinterest-style product gallery */}
      <div className="wishlist-gallery">
        {filteredProducts.map((savedProduct) => (
          <WishlistCard
            key={savedProduct._id}
            savedProduct={savedProduct}
            onSaveCaption={handleSaveCaption}
          />
        ))}
      </div>

      {filteredProducts.length === 0 && !loading && (
        <p>
          {search
            ? "No matching products found."
            : "Your wishlist is empty. Add your first product!"}
        </p>
      )}

      {/* Add product popup */}
      {showPopup && (
        <ProductPopupFlow
          onClose={() => setShowPopup(false)}
          onComplete={handleComplete}
          destination="wishlist"
        />
      )}
    </div>
  );
}
