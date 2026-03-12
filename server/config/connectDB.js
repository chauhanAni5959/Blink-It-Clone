import mongoose from "mongoose"; 
import dotenv from 'dotenv';
dotenv.config();

if (!process.env.MONGODB_URI) {  
    throw new Error(  
        "Please provide the mongodb url correctly in the .env file"
    );
}

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("connected to DB");
    } catch (error) {  // Fix param name
        console.log("mongo db error " + error);
        process.exit(1);
    }
}

export default connectDB;
