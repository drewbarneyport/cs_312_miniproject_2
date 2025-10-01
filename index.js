// modules
const express = require('express');
const axios = require('axios');
const path = require('path');

// express app
const app = express();
const PORT = 3000;

// ejs view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// parse form data
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// static files 
app.use(express.static(path.join(__dirname, 'public')));

// input form
app.get('/', (req, res) => {
  res.render('index', { error: null });
});

// form sub and get a joke
app.post('/get-joke', async (req, res) => {
  try {
    const { category, type } = req.body;
    
    // api url
    let apiUrl = `https://v2.jokeapi.dev/joke/${category || 'Any'}`;
    
    // query params
    const params = [];
    if (type) {
      params.push(`type=${type}`);
    }
    
    if (params.length > 0) {
      apiUrl += '?' + params.join('&');
    }

    // request w using Axios
    const response = await axios.get(apiUrl);
    const jokeData = response.data;

    // valid joke
    if (jokeData.error) {
      return res.render('index', { 
        error: 'cant fetch joke, try again pls' 
      });
    }

    // joke data
    res.render('result', { joke: jokeData });

  } catch (error) {
    console.error('Error fetching joke:', error.message);
    res.render('index', { 
      error: 'error! try again pls' 
    });
  }
});

 // Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});