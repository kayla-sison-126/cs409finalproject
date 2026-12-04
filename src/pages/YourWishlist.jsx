
import { useState } from "react";
import ProductPopupFlow from "../components/ProductPopupFlow";

export default function YourWishlist() {
  const [showPopup, setShowPopup] = useState(false);

  const handleComplete = (selections) => {
    console.log("Product filters:", selections);
  };

  const handleAdd = () => {
    setShowPopup(true);
  };

  const handleClose = () => {
    setShowPopup(false);
  };

  return (
    <div className="wishlist-page">
      <h2>Your Wishlist</h2>

      <button className="wishlist-add-button" onClick={handleAdd}>
        + Add
      </button>

      {showPopup && (
        <ProductPopupFlow
          onClose={handleClose}
          onComplete={handleComplete}
        />
      )}
    </div>
  );
}
