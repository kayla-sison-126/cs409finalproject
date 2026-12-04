
import { useState } from "react";
import "../styles/ProductFilterPopup.css";

function ProductFilterPopup({
  title,
  options,
  selectedOptions,
  onSelectionChange,
  onClose,
  onBack,
  onNext,
  tagDefinitions,
  columns = 5,
  isFinal = false
}) {
  const [showHelp, setShowHelp] = useState(false);

  const handleSelect = (option) => {
    let updatedOptions;

    // "Any" cannot be selected alongside other options
    if (options.includes("Any")) {
      if (option === "Any") {
        updatedOptions = selectedOptions.includes("Any") ? [] : ["Any"];
      } else {
        updatedOptions = selectedOptions.filter(
          (item) => item !== "Any"
        );

        if (updatedOptions.includes(option)) {
          updatedOptions = updatedOptions.filter(
            (item) => item !== option
          );
        } else {
          updatedOptions = [...updatedOptions, option];
        }
      }
    } else {
      if (selectedOptions.includes(option)) {
        updatedOptions = selectedOptions.filter(
          (item) => item !== option
        );
      } else {
        updatedOptions = [...selectedOptions, option];
      }
    }

    onSelectionChange(updatedOptions);
  };

  return (
    <div className="product-popup">
      <button
        className="popup-close"
        onClick={onClose}
        aria-label="Close popup"
      >
        ×
      </button>

      <h3 className="popup-title">{title}</h3>

      {showHelp ? (
        <div className="popup-content popup-definitions">
          <p className="definitions-intro">
            Learn what each product tag means.
          </p>

          {Object.entries(tagDefinitions).map(([tag, definition]) => (
            <div className="tag-definition" key={tag}>
              <strong>{tag}</strong>
              <p>{definition}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="popup-content">
          <div
            className="product-type-grid"
            style={{
              gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`
            }}
          >
            {options.map((option) => (
              <button
                key={option}
                className={`product-type-button ${selectedOptions.includes(option) ? "selected" : ""
                  }`}
                onClick={() => handleSelect(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className={`popup-footer ${showHelp ? "help-footer" : ""}`}>
        {!showHelp && onBack && (
          <button className="popup-back" onClick={onBack}>
            ← back
          </button>
        )}

        {isFinal && !showHelp && (
          <button
            className="popup-help-button"
            onClick={() => setShowHelp(true)}
          >
            help ?
          </button>
        )}

        {showHelp ? (
          <button
            className="popup-next"
            onClick={() => setShowHelp(false)}
          >
            back to tags
          </button>
        ) : (
          <button
            className="popup-next"
            onClick={onNext}
            disabled={selectedOptions.length === 0}
          >
            {isFinal ? "done ✓" : "next →"}
          </button>
        )}
      </div>
    </div>
  );
}

export default ProductFilterPopup;
