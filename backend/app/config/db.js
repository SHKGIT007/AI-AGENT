const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        // await mongoose.connect("mongodb://localhost:27017/aiVideo", {
        //  useNewUrlParser: true, useUnifiedTopology: true
        // });
        // console.log("✅ MongoDB connected successfully");
        mongoose.connect('mongodb://localhost:27017/aiVideo')
            .then(() => {
                console.log('✅ MongoDB database connection established successfully');
            })
            .catch(err => {
                console.error('❌ MongoDB connection error:', err);
            });
    } catch (error) {
        console.error("❌ MongoDB connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
