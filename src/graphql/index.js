const { ApolloServer } = require('@apollo/server');
const { ApolloServerPluginLandingPageLocalDefault } = require('@apollo/server/plugin/landingPage/default');
const { expressMiddleware } = require('@as-integrations/express4')

const typeDefs = `
    type Query {
        hello: String,
        getPerson(name: String, age: Int): String
    }
`;

const resolvers = {
    Query: {
        hello: () => 'hola graph',
        getPerson: (_, args) => `Hello, ${args.name}, I'm ${args.age}`
    }
}

const useGraphql = async (app) => {
    const server = new ApolloServer({
        typeDefs,
        resolvers,
        playgroud: true,
        plugins: [
            ApolloServerPluginLandingPageLocalDefault()
        ]
    });
    await server.start();
    app.use(expressMiddleware(server,{
        context: async ({req}) => ({
            token: req.headers.token
        })
    }))
}

module.exports = useGraphql
