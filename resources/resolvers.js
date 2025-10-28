import { get } from "http";

const resolvers = {
Query: {
    getHello: () => "Hello, World!"
}
}

export { resolvers };