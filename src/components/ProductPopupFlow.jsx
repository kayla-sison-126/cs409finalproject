
import { useState } from "react";
import ProductFilterPopup from "./ProductFilterPopup";
import ProductResultsPopup from "./ProductResultsPopup";

function ProductPopupFlow({
    onClose,
    onComplete,
    destination = "wishlist"
}) {
    const productTypes = [
        "Blush", "Bronzer", "Eyebrow", "Eyeliner", "Eyeshadow",
        "Foundation", "Lip Liner", "Lipstick", "Mascara", "Nail Polish"
    ];

    const productCategories = [
        "Any", "Bb cc", "Concealer", "Contour", "Cream",
        "Gel", "Highlighter", "Lip gloss", "Lip stain", "Lipstick",
        "Liquid", "Mineral", "Palette", "Pencil", "Powder"
    ];

    const productTags = [
        "Any", "Chemical Free", "Gluten Free", "Hypo-allergenic",
        "Natural", "No Talc", "Non-GMO", "Peanut Free Product",
        "Sugar Free", "USDA Organic", "Vegan", "alcohol free",
        "cruelty free", "oil free", "silicone free", "water free"
    ];

    const tagDefinitions = {
        "Chemical Free": "Avoids certain ingredients considered harsh or unwanted. Check the ingredient list for details.",
        "Gluten Free": "Made without gluten, a protein found in wheat, barley, and rye.",
        "Hypo-allergenic": "Designed to be less likely to cause an allergic reaction, but reactions are still possible.",
        "Natural": "Made with ingredients from natural sources. The term can mean different things to different brands.",
        "No Talc": "Made without talc.",
        "Non-GMO": "Made without genetically modified ingredients.",
        "Peanut Free Product": "Made without peanut ingredients. Check for possible cross-contact if you have an allergy.",
        "Sugar Free": "Contains little to no sugar, based on labeling standards.",
        "USDA Organic": "Certified by the USDA to meet organic standards.",
        "Vegan": "Made without animal-derived ingredients.",
        "alcohol free": "Made without certain types of alcohol. Check the ingredients for details.",
        "cruelty free": "Not tested on animals, according to the brand or its certification.",
        "oil free": "Made without oils.",
        "silicone free": "Made without silicone ingredients.",
        "water free": "Made without water."
    };

    const [currentStep, setCurrentStep] = useState(0);

    const [selectedTypes, setSelectedTypes] = useState([]);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedTags, setSelectedTags] = useState([]);

    const handleNext = () => {
        setCurrentStep((previousStep) => previousStep + 1);
    };

    const handleBack = () => {
        setCurrentStep((previousStep) => previousStep - 1);
    };

    const filters = {
        productTypes: selectedTypes,
        productCategories: selectedCategories,
        productTags: selectedTags
    };

    const handleComplete = (result) => {
        if (onComplete) {
            onComplete(result);
        }
    };

    let activePopup;

    if (currentStep === 0) {
        activePopup = (
            <ProductFilterPopup
                title="product type"
                options={productTypes}
                selectedOptions={selectedTypes}
                onSelectionChange={setSelectedTypes}
                onClose={onClose}
                onNext={handleNext}
                columns={5}
            />
        );
    } else if (currentStep === 1) {
        activePopup = (
            <ProductFilterPopup
                title="product category"
                options={productCategories}
                selectedOptions={selectedCategories}
                onSelectionChange={setSelectedCategories}
                onClose={onClose}
                onBack={handleBack}
                onNext={handleNext}
                columns={5}
            />
        );
    } else if (currentStep === 2) {
        activePopup = (
            <ProductFilterPopup
                title="product tags"
                options={productTags}
                selectedOptions={selectedTags}
                onSelectionChange={setSelectedTags}
                onClose={onClose}
                onBack={handleBack}
                onNext={handleNext}
                columns={5}
                isFinal={true}
                tagDefinitions={tagDefinitions}
            />
        );
    } else {
        activePopup = (
            <ProductResultsPopup
                filters={filters}
                onClose={onClose}
                onBack={handleBack}
                onComplete={handleComplete}
                destination={destination}
            />
        );
    }

    return (
        <div className="popup-overlay">
            {activePopup}
        </div>
    );
}

export default ProductPopupFlow;
