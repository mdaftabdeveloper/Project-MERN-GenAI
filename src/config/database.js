const mongoose = require("mongoose");

async function connectToDB() {
    try {
        mongoose.connect(process.env.MONGO_URI);
        console.log("Database Connected");
    } catch (error) {
        console.log(error);
    }
}

module.exports = connectToDB;
