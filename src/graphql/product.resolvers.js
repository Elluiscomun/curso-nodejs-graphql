const getProducts = async () => {
    return [
        {
            id: '1',
            name: 'Product 1',
            price: 10.99,
            description: 'This is a sample product'
        },
        {
            id: '2',
            name: 'Product 2',
            price: 19.99,
            description: 'This is another sample product'
        }
    ]
}

const getProduct = async (_, { id }) => {
    return {
        id,
        name: 'Product 1',
        price: 10.99,
        description: 'This is a sample product'
    }
}

module.exports = { getProducts, getProduct }