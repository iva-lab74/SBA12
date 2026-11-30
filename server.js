require('dotenv').config();

const express = require('express');

const movieRoute = require('./routes/movieRoute');

const app = express();

//port
const port = 3000;

//search with api
app.use('/api', movieRoute);

app.listen(port, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});