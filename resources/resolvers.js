import { ObjectId } from 'mongodb';
import { getDB } from '../script/db.js';

const resolvers = {
  Query: {
    getAll: async () => {
      try {
        const db = getDB();
        const dishes = await db.collection('dishes').find({}).toArray();
        return dishes;
      } catch (error) {
        throw new Error(`Error obteniendo platos: ${error.message}`);
      }
    },

    getById: async (_, args) => {
      try {
        const db = getDB();
        if (!ObjectId.isValid(args.id)) {
          throw new Error('ID invalido');
        }
        const dish = await db.collection('dishes').findOne({ 
          _id: new ObjectId(args.id) 
        });
        if (!dish) {
          throw new Error('Plato no encontrado');
        }
        return dish;
      } catch (error) {
        throw new Error(`Error obteniendo plato: ${error.message}`);
      }
    },

    getBetweenCalories: async (_, args) => {
      try {
        const db = getDB();
        const dishes = await db.collection('dishes').find({
          calories: { $gte: args.min, $lte: args.max }
        }).toArray();
        return dishes;
      } catch (error) {
        throw new Error(`Error filtrando por calorias: ${error.message}`);
      }
    }
  },

  Mutation: {
    createRecipe: async (_, args) => {
      try {
        const db = getDB();
        const result = await db.collection('dishes').insertOne(args.input);
        const createdDish = await db.collection('dishes').findOne({ 
          _id: result.insertedId 
        });
        return createdDish;
      } catch (error) {
        throw new Error(`Error creando plato: ${error.message}`);
      }
    },

    updateRecipe: async (_, args) => {
    try {
        const db = getDB();
        if (!ObjectId.isValid(args.id)) {
        throw new Error('ID invalido');
        }
        const result = await db.collection('dishes').findOneAndUpdate(
        { _id: new ObjectId(args.id) },
        { $set: args.input },
        { returnDocument: 'after' }
        );
        if (!result) {
        throw new Error('Plato no encontrado');
        }
        return result;
    } catch (error) {
        throw new Error(`Error actualizando plato: ${error.message}`);
    }
    },

    deleteRecipe: async (_, args) => {
      try {
        const db = getDB();
        if (!ObjectId.isValid(args.id)) {
          throw new Error('ID invalido');
        }
        const result = await db.collection('dishes').deleteOne({ 
          _id: new ObjectId(args.id) 
        });
        if (result.deletedCount === 0) {
          throw new Error('Plato no encontrado');
        }
        return true;
      } catch (error) {
        throw new Error(`Error eliminando plato: ${error.message}`);
      }
    }
  }
};

export { resolvers };