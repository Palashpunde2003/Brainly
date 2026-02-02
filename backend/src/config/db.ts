import mongoose from "mongoose";

const connectDb = async () => {
    try{
        if(!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is not defined");
        }

        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        
    } catch (error){
        if (error instanceof Error) {
            console.error(`Error: ${error.message}`);
        } else {
            console.error("Unknown error while connecting to MongoDB");
        }
        process.exit(1);
    }
};

export default connectDb;
