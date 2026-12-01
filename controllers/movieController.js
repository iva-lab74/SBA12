const axios = require('axios');

const OMDB = 'http://www.omdbapi.com/';
//reads key in .env
const keyapi = process.env.OMDB_API_KEY;

//requesting 
exports.searchMovie = async (req, res) => {

    //query
    const title = req.query.title;
    //missing title
    if(!title) {
        return res.status(400).json({error:"Add a title"});
    }
    try {
        const response = await axios.get(OMDB, { 
            params: {i: id, apikey: keyapi}
    });

    res.json(response.data);

} catch (error) {
    res.status(500).json({ error: 'Error'});
}

};
