const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
const port = 3000;
const os = require('os');
require('dotenv').config();

mongoose.connect(process.env.MongoUrl, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}). then (() => {
    console.log('Connected to MongoDB');
}).catch(err  => {
    console.error('MongoDB connection error:',err);
});

app.get('/',(req, res) => {
    res.send(`
        <h1> Mongo db information</h1>
        `);
});
app.use(express.json());

app.use('/api/placement',router);

app.listen(port, () => {
console.log(`http://localhost:${port}/`);
});