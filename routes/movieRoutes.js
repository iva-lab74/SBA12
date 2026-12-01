const express = require('express');


//router
const router = express.Router();

const { searchMovies, movieDetails} = require('../controllers/movieController');

//api search, when searching
router.get('/search', searchMovies);

//for the details
router.get('/movies/:id', movieDetails);

//export the routher so that server.js can import it 
module.exports = router;