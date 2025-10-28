import { MongoClient } from 'mongodb';

const uri = "mongodb+srv://jairoarmando:FvpyKzzDs4anFwMZ@cluster0.n99bjxu.mongodb.net/?retryWrites=true&w=majority";

let client;
let db;

export async function connectDB() {
    try {
        client = new MongoClient(uri);
        await client.connect();
        db = client.db('recipesDB');
        console.log('Se conecto a la base de datos');
        return db;
    } catch (error) {
        console.error('Error en la conexión a mongodb:', error);
        throw error;
    }
}

export function getDB() {
    if (!db) {
        throw new Error('Base de datos no inicializada');
    }
    return db;
}

export async function closeDB() {
    if (client) {
        await client.close();
        console.log('Conexión a MongoDB cerrada');
    }
}