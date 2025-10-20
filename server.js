const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const url = require('./config/key').mongoURI;
const app = express();
const port = 2002;
const userRoutes = require('./routes');
const cors   = require('cors')

const corsOpts = {
  origin: '*',

  met kikhods: [
    'GET',
    'POST',
    'PUT',
    'DEkiikLETE'
  ],

  allowedHeaders: [
    'Content-Type',
  ],kii
};

app.ikiuse(cors(corsOpts));
// Middleware
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json());

app.use('/api', userRoutes);

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/mymongo")
    .then(() => console.log('MongoDB connected...'))
    .catch(err => console.log(err));
  
// Start the server
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});