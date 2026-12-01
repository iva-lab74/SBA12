const axios = require('axios');

const OMDB = 'http://www.omdbapi.com/';
//reads key in .env
const keyapi = process.env.OMDB_API_KEY;

//requesting 
exports.searchMovies = async (req, res) => {

    //query
    const title = req.query.title;
    //missing title
    if (!title) {
        return res.status(400).json({ error: "Add a title" });
    }
    try {
        const response = await axios.get(OMDB, {
            params: { t: title, apikey: keyapi }
        });

        res.json(response.data);

    } catch (error) {
        res.status(500).json({ error: 'Error' });
    }

};

//now for Movie details same as prev
exports.movieDetails = async (req, res) => {
    const id = req.params.id;

    try {
        const response = await axios.get(OMDB, {
            params: { i: id, apikey: keyapi }
        });
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: 'Error' });
    }
};
