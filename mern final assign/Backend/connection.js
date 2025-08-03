const mongoose = require("mongoose");

const mongoURI =
  "mongodb://admin:admin123@cluster0-shard-00-00.p8z6tkh.mongodb.net:27017,cluster0-shard-00-01.p8z6tkh.mongodb.net:27017,cluster0-shard-00-02.p8z6tkh.mongodb.net:27017/movieapp?ssl=true&replicaSet=atlas-p8z6tkh-shard-0&authSource=admin&retryWrites=true&w=majority";

mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log("DB connection error:", error);
  });

