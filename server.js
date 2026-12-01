require('dotenv').config();

const express = require('express');

const movieRoute = require('./routes/movieRoutes');

const app = express();

//port
const PORT = 3000;

//search with api
app.use('/api', movieRoute);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});