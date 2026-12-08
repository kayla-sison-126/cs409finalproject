
let productsCache = null;

module.exports = function (router) {

    // Get products from the Makeup API and cache the full list
    async function getProducts() {
        if (productsCache) {
            return productsCache;
        }

        const response = await fetch(
            'https://makeup-api.herokuapp.com/api/v1/products.json',
            { signal: AbortSignal.timeout(15000) }
        );

        if (!response.ok) {
            throw new Error('Could not retrieve products from Makeup API');
        }

        productsCache = await response.json();

        return productsCache;
    }

    // Normalize filter values so spaces and hyphens match underscores
    function normalize(value) {
        return (value || '')
            .trim()
            .toLowerCase()
            .replace(/[\s-]+/g, '_');
    }

    // Convert comma-separated query values into arrays
    function getFilterValues(value) {
        if (!value) {
            return [];
        }

        return value
            .split(',')
            .map(value => normalize(value))
            .filter(value => value !== '' && value !== 'any');
    }

    // GET /api/products?types=lipstick,blush&categories=powder&tags=vegan
    router.get('/products', async function (req, res) {
        try {
            let products = await getProducts();

            const types = getFilterValues(req.query.types);
            const categories = getFilterValues(req.query.categories);
            const tags = getFilterValues(req.query.tags);

            // Filter by product type
            if (types.length > 0) {
                products = products.filter(product =>
                    types.includes(normalize(product.product_type))
                );
            }

            // Filter by category
            if (categories.length > 0) {
                products = products.filter(product =>
                    categories.includes(normalize(product.category))
                );
            }

            // Filter by tags (match ANY selected tag)
            if (tags.length > 0) {
                products = products.filter(product => {
                    const productTags = (product.tag_list || [])
                        .map(tag => normalize(tag));

                    return tags.some(tag => productTags.includes(tag));
                });
            }

            // Return product information needed by the frontend
            const results = products.map(product => ({
                apiProductId: product.id,
                name: product.name,
                brand: product.brand,
                image: product.image_link,
                productType: product.product_type,
                category: product.category,

                tags: product.tag_list || [],

                shades: (product.product_colors || []).map(color => ({
                    name: color.colour_name || color.hex_value || 'Unnamed shade',
                    hex: color.hex_value || ''
                }))
            }));

            res.json(results);

        } catch (error) {
            console.error('Product API error:', error.message);
            res.status(500).json({
                error: 'Could not retrieve products'
            });
        }
    });
};
