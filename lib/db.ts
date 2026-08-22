import mongoose from "mongoose";
import { MongoClient } from "mongodb";

const MONGODB_URL = process.env.MONGODB_URL

if (!MONGODB_URL) {
    throw new Error("MONGODB_URL is not defined")
}

export function isValidObjectId(id: string): boolean {
    return mongoose.isValidObjectId(id);
}

export const mongoClient = new MongoClient(MONGODB_URL)

export const mongoDb = mongoClient.db();

declare global {
    // eslint-disable-next-line no-var
    var mongooseReady: Promise<typeof mongoose> | undefined;
}

async function connectDB() {
    if (!global.mongooseReady) {
        global.mongooseReady = mongoose
            .connect(MONGODB_URL!)
            .then((connection) => {
                console.log("MongoDB connected");
                return connection;
            })
            .catch((error) => {
                // Allow the next request to retry if the connection fails.
                global.mongooseReady = undefined;
                console.error("MongoDB connection error:", error);
                throw new Error("Failed to connect to MongoDB");
            });
    }

    return global.mongooseReady;
}

export default connectDB