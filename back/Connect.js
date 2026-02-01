const dotenv = require('dotenv');
dotenv.config();
const { MongoClient } = require('mongodb');
const url = process.env.MONGO_URI;
const port = process.env.PORT;
const client = new MongoClient(url);
const dbName = 'LifeMedLab';

const ConnectDb = async (databasename) => {
    try {
        await client.connect();
        const db = client.db(dbName);
        const collection = db.collection(databasename);
        return collection;
    } catch (error) {
        console.error('Error connecting to the database:', error);
        throw error;
    }
};

module.exports = ConnectDb;
