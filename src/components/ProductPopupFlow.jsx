
import { useEffect, useState } from "react";
import { api } from "../api";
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

    const [productCategories, setProductCategories] = useState(["Any"]);
    const [productTags, setProductTags] = useState(["Any"]);
    const [loadingOptions, setLoadingOptions] = useState(false);
    const [optionsError, setOptionsError] = useState("");

    // Convert database values into readable option labels
    const formatOption = (value) => {
        return value
            .trim()
            .replace(/[_-]+/g, " ")
            .replace(/\b\w/g, (letter) => letter.toUpperCase());
    };

    // Make values comparable even if capitalization or spacing differs
    const normalizeOption = (value) => {
        return value.trim().toLowerCase().replace(/[\s-]+/g, "_");
    };

    // Reset category and tag selections when product types change
    const handleTypesChange = (updatedTypes) => {
        setSelectedTypes(updatedTypes);
        setSelectedCategories([]);
        setSelectedTags([]);
    };

    // Get available categories and tags from matching database products
    useEffect(() => {
        if (selectedTypes.length === 0) {
            setProductCategories(["Any"]);
            setProductTags(["Any"]);
            return;
        }

        let isCurrentRequest = true;

        const loadFilterOptions = async () => {
            setLoadingOptions(true);
            setOptionsError("");

            try {
                const products = await api(
                    `/products?types=${encodeURIComponent(selectedTypes.join(","))}`
                );

                if (!isCurrentRequest) return;

                // Collect unique categories from matching products
                const categories = [
                    ...new Set(
                        products
                            .map((product) => product.category)
                            .filter(Boolean)
                    )
                ];

                // Collect unique tags from matching products
                const tags = [
                    ...new Set(
                        products.flatMap((product) => product.tags || [])
                    )
                ];

                setProductCategories([
                    "Any",
                    ...categories
                        .sort((a, b) => a.localeCompare(b))
                        .map(formatOption)
                ]);

                setProductTags([
                    "Any",
                    ...tags
                        .sort((a, b) => a.localeCompare(b))
                        .map(formatOption)
                ]);
            } catch (error) {
                if (!isCurrentRequest) return;

                console.error("Could not load product filter options:", error);
                setOptionsError("Could not load product categories and tags. Please try again.");
                setProductCategories(["Any"]);
                setProductTags(["Any"]);
            } finally {
                if (isCurrentRequest) {
                    setLoadingOptions(false);
                }
            }
        };

        loadFilterOptions();

        return () => {
            isCurrentRequest = false;
        };
    }, [selectedTypes]);

    // Only show definitions for tags available in the selected products
    const availableTagDefinitions = Object.fromEntries(
        Object.entries(tagDefinitions).filter(([tag]) =>
            productTags.some(
                (availableTag) =>
                    normalizeOption(availableTag) === normalizeOption(tag)
            )
        )
    );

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
                onSelectionChange={handleTypesChange}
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
                tagDefinitions={availableTagDefinitions}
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
            {loadingOptions && currentStep === 1 && (
                <p>Loading available categories and tags...</p>
            )}

            {optionsError && currentStep === 1 && (
                <p>{optionsError}</p>
            )}

            {activePopup}
        </div>
    );
}

export default ProductPopupFlow;
