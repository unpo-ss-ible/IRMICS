require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// middleware
app.use(cors({ origin: process.env.FRONTEND_URL || true }));
app.use(express.json());
app.use((req, res, next) => {
  console.log("Middleware executed!");
  console.log(`Method ${req.method}`);
  console.log(`Path ${req.path}`);
  next();
});

// Routes

// DB Connection
async function startServer() {
  try {
    const getMongoURI = () => {
      if (!process.env.MONGO_LOCAL) {
        throw new Error("MONGO_LOCAL is not configured!");
      }
      return process.env.MONGO_LOCAL;
    };
    const getPort = () => {
        if(!process.env.PORT){
            throw new Error("PORT is not configured!");
        }
        return process.env.PORT
    }

    await mongoose.connect(getMongoURI());
    app.listen(getPort(), () => {
        console.log(`Listening on PORT: ${getPort()}`);
    })
  } catch (error) {
    console.log(`An error occurred, ${error}`);
    process.exit(1);
  }
}

if (require.main === module){
    startServer();
}

module.exports = { app, startServer}