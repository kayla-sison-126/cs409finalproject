
import { useState } from "react";
import "../styles/ProductResultsPopup.css";

// Temporary sample products for the frontend.
// These can later be replaced with products from your API.
const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: "Stila Stay All Day Waterproof Liquid Eye Liner",
    brand: "Stila",
    type: "Eyeliner",
    category: "Liquid",
    tags: ["Vegan", "cruelty free", "water free"],
    shades: ["Intense Black (Jet Black)", "Dark Brown", "Midnight Blue"]
  },
  {
    id: 2,
    name: "Maybelline Fit Me Matte + Poreless Foundation",
    brand: "Maybelline",
    type: "Foundation",
    category: "Liquid",
    tags: ["Vegan", "oil free"],
    shades: ["Fair Ivory", "Classic Ivory", "Natural Beige", "Warm Honey"]
  },
  {
    id: 3,
    name: "Rare Beauty Soft Pinch Liquid Blush",
    brand: "Rare Beauty",
    type: "Blush",
    category: "Liquid",
    tags: ["Vegan", "cruelty free"],
    shades: ["Happy", "Hope", "Joy", "Bliss"]
  },
  {
    id: 4,
    name: "NYX Slim Lip Pencil",
    brand: "NYX",
    type: "Lip Liner",
    category: "Pencil",
    tags: ["Vegan", "cruelty free"],
    shades: ["Nude Pink", "Natural", "Espresso", "Mauve"]
  },
  {
    id: 5,
    name: "e.l.f. Halo Glow Highlight Beauty Wand",
    brand: "e.l.f.",
    type: "Highlighter",
    category: "Liquid",
    tags: ["Vegan", "cruelty free"],
    shades: ["Champagne Campaign", "Rose Quartz", "Liquid Gold"]
  },
  {
    id: 6,
    name: "Fenty Beauty Gloss Bomb",
    brand: "Fenty Beauty",
    type: "Lipstick",
    category: "Lip gloss",
    tags: ["Vegan", "cruelty free"],
    shades: ["Fenty Glow", "Fu$$y", "Hot Chocolit"]
  },
  {
    id: 7,
    name: "Milani Baked Blush",
    brand: "Milani",
    type: "Blush",
    category: "Powder",
    tags: ["cruelty free"],
    shades: ["Luminoso", "Dolce Pink", "Berry Amore"]
  },
  {
    id: 8,
    name: "NYX Epic Ink Waterproof Liquid Eyeliner",
    brand: "NYX",
    type: "Eyeliner",
    category: "Liquid",
    tags: ["Vegan", "cruelty free"],
    shades: ["Black", "Brown"]
  },
  {
    id: 9,
    name: "Too Faced Better Than Sex Mascara",
    brand: "Too Faced",
    type: "Mascara",
    category: "Liquid",
    tags: ["cruelty free"],
    shades: ["Black", "Chocolate"]
  }
];

function ProductResultsPopup({
  filters,
  onBack,
  onClose,
  onComplete,
  destination = "wishlist"
}) {
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [selectedShades, setSelectedShades] = useState({});

  // Match products against the filters selected in the previous screens.
  // Multiple selections within a filter group use OR logic.
  // Different filter groups use AND logic.
  const matchingProducts = SAMPLE_PRODUCTS.filter((product) => {
    const matchesType =
      filters.productTypes.length === 0 ||
      filters.productTypes.includes(product.type);

    const matchesCategory =
      filters.productCategories.length === 0 ||
      filters.productCategories.includes("Any") ||
      filters.productCategories.includes(product.category);

    const matchesTags =
      filters.productTags.length === 0 ||
      filters.productTags.includes("Any") ||
      filters.productTags.some((tag) => product.tags.includes(tag));

    return matchesType && matchesCategory && matchesTags;
  });

  const handleToggleProduct = (product) => {
    const alreadySelected = selectedProducts.some(
      (selected) => selected.id === product.id
    );

    if (alreadySelected) {
      setSelectedProducts((previous) =>
        previous.filter((selected) => selected.id !== product.id)
      );

      setSelectedShades((previous) => {
        const updated = { ...previous };
        delete updated[product.id];
        return updated;
      });
    } else {
      setSelectedProducts((previous) => [...previous, product]);

      // Start with the first available shade.
      setSelectedShades((previous) => ({
        ...previous,
        [product.id]: product.shades[0]
      }));
    }
  };

  const handleShadeChange = (productId, shade) => {
    setSelectedShades((previous) => ({
      ...previous,
      [productId]: shade
    }));
  };

  const handleAddSelections = () => {
    const productsToAdd = selectedProducts.map((product) => ({
      ...product,
      selectedShade: selectedShades[product.id]
    }));

    onComplete({
      filters,
      products: productsToAdd,
      destination
    });

    onClose();
  };

  return (
    <div className="results-overlay">
      <div className="results-popup">
        <button
          className="results-close"
          type="button"
          onClick={onClose}
          aria-label="Close popup"
        >
          ×
        </button>

        <div className="results-header">
          <h2>matching products</h2>
          <p>
            Select the products you want to add and choose your preferred shade.
          </p>
        </div>

        <div className="results-content">
          {matchingProducts.length === 0 ? (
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
                  (selected) => selected.id === product.id
                );

                return (
                  <div
                    className={`results-card ${isSelected ? "selected" : ""}`}
                    key={product.id}
                  >
                    <div className="results-image">
                      <div
                        className="results-image-placeholder"
                        aria-label="Product image placeholder"
                      >
                        <svg
                          viewBox="0 0 100 100"
                          width="85"
                          height="85"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="5"
                          aria-hidden="true"
                        >
                          <rect x="12" y="15" width="76" height="70" rx="8" />
                          <circle cx="68" cy="35" r="9" />
                          <path d="M15 72 L42 45 L83 82" />
                        </svg>
                      </div>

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
                        <select
                          className="results-shade-select"
                          value={selectedShades[product.id] || ""}
                          onChange={(event) =>
                            handleShadeChange(product.id, event.target.value)
                          }
                          aria-label={`Choose shade for ${product.name}`}
                        >
                          {product.shades.map((shade) => (
                            <option key={shade} value={shade}>
                              {shade}
                            </option>
                          ))}
                        </select>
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
            disabled={selectedProducts.length === 0}
          >
            add selections to {destination} ✓
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductResultsPopup;
