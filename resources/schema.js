import { gql } from 'apollo-server';

export const typeDefs = gql`
    type Dish {
        _id: ID!
        idDish: String!
        name: String!
        calories: Int!
        isVegetarian: Boolean!
        value: Int!
        comments: String!
    }

    input DishInput {
        idDish: String!
        name: String!
        calories: Int!
        isVegetarian: Boolean!
        value: Int!
        comments: String!
    }

    input UpdateDishInput {
        idDish: String
        name: String
        calories: Int
        isVegetarian: Boolean
        value: Int
        comments: String
    }

    type Query {
        getHello: String!
        getAll: [Dish!]!
        getById(id: ID!): Dish
        getBetweenCalories(min: Int!, max: Int!): [Dish!]!
    }

    type Mutation {
        createRecipe(input: DishInput!): Dish!
        updateRecipe(id: ID!, input: UpdateDishInput!): Dish!
        deleteRecipe(id: ID!): Boolean!
    }
`;