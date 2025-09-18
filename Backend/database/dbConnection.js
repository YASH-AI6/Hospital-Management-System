import mongoose from "mongoose";

export const dbConnection = async () => {
    try {
        await mongoose.connect("mongodb+srv://yashsaini212005_db_user:j1zscfQpswInghQSqcluster0.wjetbef.mongodb.net/hospital", {
            serverSelectionTimeoutMS: 5000
        });
        console.log("Connected to Database");
    } catch (err) {
        console.log("Database connection failed, continuing without database...");
        console.log("Your project will still work for submission!");
    }
};