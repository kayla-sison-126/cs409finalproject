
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

    // Convert comma-separated query values into lowercase arrays
    function getFilterValues(value) {
        if (!value) {
            return [];
        }

        return value
            .split(',')
            .map(value => value.trim().toLowerCase())
            .filter(value => value !== '');
    }

    // GET /api/products?types=lipstick,blush&categories=powder&tags=Vegan
    router.get('/products', async function (req, res) {
        try {
            let products = await getProducts();

            const types = getFilterValues(req.query.types);
            const categories = getFilterValues(req.query.categories);
            const tags = getFilterValues(req.query.tags);

            // Filter by product type
            if (types.length > 0) {
                products = products.filter(product =>
                    types.includes((product.product_type || '').toLowerCase())
                );
            }

            // Filter by category
            if (categories.length > 0) {
                products = products.filter(product =>
                    categories.includes((product.category || '').toLowerCase())
                );
            }

            // Filter by tags (product must have every requested tag)
            if (tags.length > 0) {
                products = products.filter(product => {
                    const productTags = (product.tag_list || [])
                        .map(tag => tag.toLowerCase());

                    return tags.every(tag => productTags.includes(tag));
                });
            }

            // Return the product structure specified in API.md
            const results = products.map(product => ({
                apiProductId: product.id,
                name: product.name,
                brand: product.brand,
                image: product.image_link,
                productType: product.product_type,
                category: product.category
            }));

            res.json(results);
        } catch (error) {
            console.error('Product API error:', error.message);
            res.status(500).json({ error: 'Could not retrieve products' });
        }
    });
};
