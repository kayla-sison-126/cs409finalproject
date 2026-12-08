
import { useEffect, useState } from "react";
import { api } from "../api";
import "../styles/ProductResultsPopup.css";

function ProductResultsPopup({
  filters,
  onBack,
  onClose,
  onComplete,
  destination = "wishlist"
}) {
  const [matchingProducts, setMatchingProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [selectedShades, setSelectedShades] = useState({});
  const [captions, setCaptions] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);

  // Retrieve real products using the selected filters.
  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams();

        if (filters.productTypes.length > 0) {
          params.set("types", filters.productTypes.join(","));
        }

        if (
          filters.productCategories.length > 0 &&
          !filters.productCategories.includes("Any")
        ) {
          params.set("categories", filters.productCategories.join(","));
        }

        if (
          filters.productTags.length > 0 &&
          !filters.productTags.includes("Any")
        ) {
          params.set("tags", filters.productTags.join(","));
        }

        const query = params.toString();
        const path = query ? `/products?${query}` : "/products";

        const products = await api(path);

        setMatchingProducts(products);
      } catch (error) {
        console.error("Could not load products:", error);
        setError("Could not load products. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, [
    filters.productTypes,
    filters.productCategories,
    filters.productTags
  ]);

  // Select or deselect a product.
  const handleToggleProduct = (product) => {
    const productId = product.apiProductId;

    const alreadySelected = selectedProducts.some(
      (selected) => selected.apiProductId === productId
    );

    if (alreadySelected) {
      setSelectedProducts((previous) =>
        previous.filter(
          (selected) => selected.apiProductId !== productId
        )
      );

      setSelectedShades((previous) => {
        const updated = { ...previous };
        delete updated[productId];
        return updated;
      });

      setCaptions((previous) => {
        const updated = { ...previous };
        delete updated[productId];
        return updated;
      });
    } else {
      setSelectedProducts((previous) => [...previous, product]);

      // Automatically select the first available shade.
      setSelectedShades((previous) => ({
        ...previous,
        [productId]: product.shades.length > 0 ? 0 : ""
      }));
    }
  };

  // Change the selected shade.
  const handleShadeChange = (productId, shadeIndex) => {
    setSelectedShades((previous) => ({
      ...previous,
      [productId]: shadeIndex
    }));
  };

  // Change a product's caption.
  const handleCaptionChange = (productId, caption) => {
    setCaptions((previous) => ({
      ...previous,
      [productId]: caption
    }));
  };

  // Send selected products and captions to the parent component.
  const handleAddSelections = async () => {
    setSaving(true);
    setSaveError("");

    try {
      const productsToAdd = selectedProducts.map((product) => {
        const shadeIndex = selectedShades[product.apiProductId];

        const selectedShade =
          shadeIndex !== "" && product.shades[Number(shadeIndex)]
            ? product.shades[Number(shadeIndex)]
            : {};

        return {
          ...product,
          selectedShade,
          caption: captions[product.apiProductId] || ""
        };
      });

      await onComplete({
        filters,
        products: productsToAdd,
        destination
      });

      onClose();
    } catch (error) {
      console.error("Could not save selected products:", error);
      setSaveError(error.message || "Could not save products. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="results-overlay">
      <div className="results-popup">
        <button
          className="results-close"
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          disabled={saving}
        >
          ×
        </button>

        <div className="results-header">
          <h2>matching products</h2>
          <p>
            Select the products you want to add, choose a shade, and write a caption.
          </p>
        </div>

        <div className="results-content">
          {loading ? (
            <div className="results-empty">
              <p>Loading products...</p>
            </div>
          ) : error ? (
            <div className="results-empty">
              <p>{error}</p>
            </div>
          ) : matchingProducts.length === 0 ? (
            <div className="results-empty">
              <h3>No matching products found</h3>
              <p>
                Try changing your filters to see more products.
              </p>
              <button type="button" onClick={onBack}>
                ← back to filters
              </button>
            </div>
          ) : (
            <div className="results-grid">
              {matchingProducts.map((product) => {
                const isSelected = selectedProducts.some(
                  (selected) =>
                    selected.apiProductId === product.apiProductId
                );

                return (
                  <div
                    className={`results-card ${isSelected ? "selected" : ""}`}
                    key={product.apiProductId}
                  >
                    <div className="results-image">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                        />
                      ) : (
                        <div className="results-image-placeholder">
                          <span>No image available</span>
                        </div>
                      )}

                      <button
                        type="button"
                        className={`results-select ${isSelected ? "active" : ""}`}
                        onClick={() => handleToggleProduct(product)}
                        aria-label={
                          isSelected
                            ? `Remove ${product.name}`
                            : `Select ${product.name}`
                        }
                      >
                        {isSelected ? "✓" : "+"}
                      </button>
                    </div>

                    <div className="results-product-info">
                      <p className="results-brand">{product.brand}</p>
                      <h3>{product.name}</h3>

                      <p className="results-shade-label">
                        {isSelected
                          ? "Choose shade:"
                          : `${product.shades.length} available shades`}
                      </p>

                      {isSelected && (
                        <>
                          {product.shades.length > 0 ? (
                            <select
                              className="results-shade-select"
                              value={selectedShades[product.apiProductId] ?? 0}
                              onChange={(event) =>
                                handleShadeChange(
                                  product.apiProductId,
                                  event.target.value
                                )
                              }
                              aria-label={`Choose shade for ${product.name}`}
                            >
                              {product.shades.map((shade, index) => (
                                <option key={index} value={index}>
                                  {shade.name}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <p>No shades listed</p>
                          )}

                          <div className="results-caption">
                            <label htmlFor={`caption-${product.apiProductId}`}>
                              Your caption
                            </label>
                            <textarea
                              id={`caption-${product.apiProductId}`}
                              value={captions[product.apiProductId] || ""}
                              onChange={(event) =>
                                handleCaptionChange(
                                  product.apiProductId,
                                  event.target.value
                                )
                              }
                              placeholder="Write a caption..."
                              maxLength={200}
                              rows={3}
                            />
                            <p>
                              {(captions[product.apiProductId] || "").length}/200
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="results-footer">
          <button
            type="button"
            className="results-back"
            onClick={onBack}
            disabled={saving}
          >
            ← back to filters
          </button>

          <span className="results-count">
            {selectedProducts.length} selected
          </span>

          <button
            type="button"
            className="results-add"
            onClick={handleAddSelections}
            disabled={selectedProducts.length === 0 || saving}
          >
            {saving
              ? "saving..."
              : `add selections to ${destination} ✓`}
          </button>
        </div>

        {saveError && <p className="results-error">{saveError}</p>}
      </div>
    </div>
  );
}

export default ProductResultsPopup;
