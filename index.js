import { ApolloServer } from 'apollo-server';
import { typeDefs } from './resources/schema.js';
import { resolvers } from './resources/resolvers.js';
import { connectDB } from './script/db.js';

const PORT = process.env.PORT || 4000;

await connectDB();

const server = new ApolloServer({
    typeDefs,
    resolvers,
});

const { url } = await server.listen(PORT);
console.log(`Server ready at: ${url}`);