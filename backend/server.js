const express = require('express');
// require('dotenv').config();
const cors = require('cors');
var bodyParser = require('body-parser')
var axios = require('axios');
 const connectDB = require("./app/config/db");
const mongoose = require('mongoose');

const app = express();

var corsOptions = {
  origin: "*"
};
app.use(cors(corsOptions));
app.use(bodyParser.json({ limit: '50mb', extended: true }));
app.use(bodyParser.urlencoded({
  limit: '50mb', extended: true
}));

// mongoose.connect('mongodb://localhost:27017/aiVideo')
//   .then(() => {
//     console.log('✅ MongoDB database connection established successfully');
//   })
//   .catch(err => {
//     console.error('❌ MongoDB connection error:', err);
//   });


const PORT = process.env.PORT || 6363;
app.listen(PORT, () => {
       connectDB();
      console.log(`Server is running on http://localhost:${PORT}`);
    });