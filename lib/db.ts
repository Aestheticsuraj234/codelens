import mongoose from "mongoose"

const MONGODB_URL = process.env.MONGODB_URL


if(!MONGODB_URL) {
    throw new Error("MONGODB_URL is not defined")
}


const connectDB = async()=>{
    try {
        await mongoose.connect(MONGODB_URL)
        console.log("Connected to MongoDB")
    } catch (error) {
        console.log("Error connecting to MongoDB", error)
        throw new Error("Error connecting to MongoDB")
    }
}

export default connectDB