const { getProduct, getProducts } = require('./product.resolvers')

const resolvers = {
    Query: {
        hello: () => 'hola graph',
        getPerson: (_, args) => `Hello, ${args.name}, I'm ${args.age}`,
        getInt: () => 42,
        getFloat: () => 3.14,
        getString: () => 'Hello, world!',
        getBoolean: () => true,
        getID: () => '1234567890',
        products: getProducts,
        product: getProduct
    }
}

module.exports = resolvers