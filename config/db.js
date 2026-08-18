const mongoose = require('mongoose');

const connectDb = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/gayatrimottii");
        console.log("Database connected successfully");
    } catch(err) {
        console.log("Database connection error!!!!");
    }
}

module.exports = connectDb