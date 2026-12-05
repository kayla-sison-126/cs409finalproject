
import { useState } from "react";
import ProductPopupFlow from "../components/ProductPopupFlow";
import "../styles/ProductResultsPopup.css";

export default function YourWishlist() {
  const [showPopup, setShowPopup] = useState(false);
  const [wishlistProducts, setWishlistProducts] = useState([]);

  const handleComplete = (result) => {
    setWishlistProducts((previous) => [
      ...previous,
      ...result.products
    ]);

    console.log("Added to wishlist:", result);
  };

  const handleAdd = () => {
    setShowPopup(true);
  };

  const handleClose = () => {
    setShowPopup(false);
  };

  return (
    <div className="shelf-content">
      {/* Wishlist heading */}
      <div className="yourshelf-title">
        <p id="yourshelf-your">your&nbsp;</p>
        <p id="yourshelf-shelf">wishlist</p>
      </div>

      {/* Wishlist controls */}
      <div className="shelf-controls">
        <button className="shelf-btn" type="button">
          <svg
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="4 5 20 5 14 12 14 19 10 21 10 12 4 5" />
          </svg>
          <span>filter</span>
        </button>

        <label className="shelf-search">
          <input
            type="text"
            placeholder="find your product..."
          />
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <circle
              cx="10"
              cy="10"
              r="6"
              fill="none"
              stroke="#f8efe6"
              strokeWidth="2"
            />
            <path
              d="M15 15l6 6"
              stroke="#f8efe6"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </label>

        <button
          className="shelf-btn shelf-add-btn"
          type="button"
          onClick={handleAdd}
        >
          <span>add</span>
          <span aria-hidden="true">+</span>
        </button>
      </div>

      {/* Products added to wishlist */}
      <div className="wishlist-added-grid">
        {wishlistProducts.map((product, index) => (
          <div
            className="wishlist-added-card"
            key={`${product.id}-${index}`}
          >
            <div className="wishlist-added-image">
              <span>product image</span>
            </div>

            <div className="wishlist-added-info">
              <strong>{product.name}</strong>
              <p>Shade: {product.selectedShade}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Product filter and results popup */}
      {showPopup && (
        <ProductPopupFlow
          onClose={handleClose}
          onComplete={handleComplete}
          destination="wishlist"
        />
      )}
    </div>
  );
}
