
import { useEffect, useState } from "react";
import { api } from "../api";
import ProductPopupFlow from "../components/ProductPopupFlow";
import "../styles/Shelf.css";
import "../styles/ProductResultsPopup.css";

// Group database product types into Shelf sections
const CATEGORY_TYPES = {
  eye: ["eyebrow", "eyeliner", "eyeshadow", "mascara"],
  lip: ["lip_liner", "lipstick", "lip_gloss", "lip_stain"],
  face: [
    "blush",
    "bronzer",
    "foundation",
    "concealer",
    "contour",
    "highlighter"
  ],
  nails: ["nail_polish"]
};

// Individual product image
function ProductTile({ product, onClick }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <button
      className="shelf-tile"
      type="button"
      onClick={onClick}
      title={product.name}
    >
      {product.image && !imageFailed ? (
        <img
          src={product.image}
          alt={product.name}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="shelf-tile-placeholder" />
      )}
    </button>
  );
}

export default function Shelf() {
  const [showPopup, setShowPopup] = useState(false);
  const [shelfProducts, setShelfProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isEditingCaption, setIsEditingCaption] = useState(false);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load saved Shelf products
  useEffect(() => {
    async function loadShelf() {
      try {
        const products = await api("/me/products?list=shelf");
        setShelfProducts(products);
      } catch (error) {
        console.error("Could not load Shelf:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadShelf();
  }, []);

  // Save selected products to the Shelf
  const handleComplete = async (result) => {
    const savedProducts = [];

    for (const product of result.products) {
      const savedProduct = await api("/me/products", {
        method: "POST",
        body: {
          list: "shelf",
          product,
          shade: product.selectedShade || {}
        }
      });

      savedProducts.push(savedProduct);
    }

    setShelfProducts((previous) => {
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

  // Save a caption for a Shelf product
  const handleSaveCaption = async (savedProduct, caption) => {
    const updatedProduct = await api(
      `/me/products/${savedProduct._id}/caption`,
      {
        method: "PUT",
        body: { caption }
      }
    );

    setShelfProducts((previous) =>
      previous.map((item) =>
        item._id === updatedProduct._id ? updatedProduct : item
      )
    );

    setSelectedProduct(updatedProduct);
  };

  // Filter products using the search bar
  const filteredProducts = shelfProducts.filter((savedProduct) =>
    `${savedProduct.product.name} ${savedProduct.product.brand}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Organize products into Shelf categories
  const groupedProducts = Object.entries(CATEGORY_TYPES).map(
    ([category, types]) => ({
      category,
      products: filteredProducts.filter((savedProduct) =>
        types.includes(
          (savedProduct.product.productType || "").toLowerCase()
        )
      )
    })
  );

  return (
    <div className="shelf-content">
      <div className="yourshelf-title">
        <p id="yourshelf-your">your&nbsp;</p>
        <p id="yourshelf-shelf">shelf</p>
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

      {loading && <p>Loading Shelf...</p>}
      {error && <p>{error}</p>}

      <div className="shelf-board">
        {!loading && !error && shelfProducts.length === 0 && (
          <p>Your Shelf is empty. Add some products to get started!</p>
        )}

        {groupedProducts.map(({ category, products }) => (
          products.length > 0 && (
            <section className="shelf-row" key={category}>
              <span className="shelf-tag">{category}</span>

              <div className="shelf-items">
                {products.map((savedProduct) => (
                  <ProductTile
                    key={savedProduct._id}
                    product={savedProduct.product}
                    onClick={() => {
                      setSelectedProduct(savedProduct);
                      setIsEditingCaption(false);
                    }}
                  />
                ))}
              </div>
            </section>
          )
        ))}
      </div>

      {/* Add product popup */}
      {showPopup && (
        <ProductPopupFlow
          onClose={() => setShowPopup(false)}
          onComplete={handleComplete}
          destination="shelf"
        />
      )}

      {/* Product details popup */}
      {selectedProduct && (
        <div className="popup-overlay">
          <div className="shelf-product-popup">

            <button
              className="results-close"
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
            >
              ×
            </button>

            <div className="shelf-popup-details">
              <div className="shelf-popup-info">

                <h2>{selectedProduct.product.name}</h2>

                <p>
                  <strong>category:</strong>{" "}
                  <em>
                    {Object.entries(CATEGORY_TYPES).find(
                      ([category, types]) =>
                        types.includes(
                          (selectedProduct.product.productType || "").toLowerCase()
                        )
                    )?.[0] || "other"}
                  </em>
                </p>

                <p>
                  <strong>brand:</strong>{" "}
                  <em>{selectedProduct.product.brand || "Unknown"}</em>
                </p>

                <p>
                  <strong>product:</strong>{" "}
                  <em>
                    {(selectedProduct.product.productType || "")
                      .replace(/_/g, " ")}
                  </em>
                </p>

                <p>
                  <strong>shade:</strong>{" "}
                  <em>
                    {selectedProduct.shade?.name || "Not selected"}
                  </em>
                </p>

                <div className="shelf-popup-caption">
                  <p>
                    <strong>caption:</strong>{" "}
                    {!isEditingCaption && (
                      <em>
                        {selectedProduct.caption || "No caption yet."}
                      </em>
                    )}
                  </p>

                  {isEditingCaption && (
                    <>
                      <textarea
                        value={selectedProduct.caption || ""}
                        onChange={(event) =>
                          setSelectedProduct({
                            ...selectedProduct,
                            caption: event.target.value
                          })
                        }
                        placeholder="Write a caption..."
                        maxLength={200}
                      />

                      <p>
                        {(selectedProduct.caption || "").length}/200
                      </p>

                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await handleSaveCaption(
                              selectedProduct,
                              selectedProduct.caption || ""
                            );
                            setIsEditingCaption(false);
                          } catch (error) {
                            alert(
                              "Could not save caption. Please try again."
                            );
                          }
                        }}
                      >
                        Save
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          const original = shelfProducts.find(
                            (item) => item._id === selectedProduct._id
                          );

                          setSelectedProduct(original);
                          setIsEditingCaption(false);
                        }}
                      >
                        Cancel
                      </button>
                    </>
                  )}

                  {!isEditingCaption && (
                    <button
                      type="button"
                      onClick={() => setIsEditingCaption(true)}
                    >
                      Edit
                    </button>
                  )}
                </div>
              </div>

              <div className="shelf-popup-image">
                {selectedProduct.product.image ? (
                  <img
                    src={selectedProduct.product.image}
                    alt={selectedProduct.product.name}
                  />
                ) : (
                  <div className="shelf-tile-placeholder" />
                )}
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
