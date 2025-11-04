import { MongoClient, ServerApiVersion } from "mongodb";
import { configDotenv } from "dotenv";

configDotenv();
const uri = process.env.MONGODB_URI;

export const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

export const database = client.db("smart-deals-db");
