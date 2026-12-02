
// Import the Express library to create the server.
const express = require('express');

// Create an Express application.
const app = express();

// Set the server port number.
const port = 4000;

// Import CORS to allow requests from different origins.
const cors = require('cors');
app.use(cors());

// Set headers to allow different types of requests.
app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  next();
});

// Import body-parser to read data sent from the client.
const bodyParser = require('body-parser');

// Allow the server to read form data.
app.use(bodyParser.urlencoded({ extended: true }));

// Allow the server to read JSON data.
app.use(bodyParser.json());

// Import Mongoose to connect to MongoDB.
const mongoose = require('mongoose');

// Connect to the MongoDB database.
mongoose.connect('mongodb+srv://admin:admin@martinscluster.w5rtkz0.mongodb.net/');

// Create a schema that describes the movie data.
const movieSchema = new mongoose.Schema({
  title: String,  // Stores the movie title.
  year: String,   // Stores the movie release year.
  poster: String  // Stores the movie poster image URL.
});

// Create a Movie model using the movie schema.
const Movie = mongoose.model('Movie', movieSchema);


// GET request for the main homepage.
app.get('/', (req, res) => {

  // Send a Hello World message to the browser.
  res.send('Hello World');
});


// GET request to retrieve all movies from MongoDB.
app.get('/api/movies', async (req, res) => {

  // Find all movies stored in the database.
  const movies = await Movie.find({});

  // Send the movies back as JSON.
  res.json(movies);
});


// This is an alternative GET route using a hardcoded movie array.
// It is commented out and is not currently being used.

/*
app.get('/api/movies', (req, res) => {
  const myMovies = [
    {
      "Title": "Avengers: Infinity War (server)",
      "Year": "2018",
      "imdbID": "tt4154756",
      "Type": "movie",
      "Poster": "https://m.media-amazon.com/images/M/MV5BMjMxNjY2MDU1OV5BMl5BanBnXkFtZTgwNzY1MTUwNTM@._V1_SX300.jpg"
    },
    {
      "Title": "Captain America: Civil War (server)",
      "Year": "2016",
      "imdbID": "tt3498820",
      "Type": "movie",
      "Poster": "https://m.media-amazon.com/images/M/MV5BMjQ0MTgyNjAxMV5BMl5BanBnXkFtZTgwNjUzMDkyODE@._V1_SX300.jpg"
    },
    {
      "Title": "World War Z (server)",
      "Year": "2013",
      "imdbID": "tt0816711",
      "Type": "movie",
      "Poster": "https://m.media-amazon.com/images/M/MV5BNDQ4YzFmNzktMmM5ZC00MDZjLTk1OTktNDE2ODE4YjM2MjJjXkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_SX300.jpg"
    }
  ]

  // Send the movie array back as JSON.
  res.json({ myArray: myMovies });
});
*/


// POST request to add a new movie to MongoDB.
app.post('/api/movies', async (req, res) => {

  // Get the movie details from the request body.
  const { title, year, poster } = req.body;

  // Create a new movie using the information received.
  const newMovie = new Movie({ title, year, poster });

  // Save the new movie to the database.
  await newMovie.save();

  // Send a success message and the new movie back.
  res.status(201).json({
    message: 'Movie created successfully',
    movie: newMovie
  });
});


// GET request to retrieve one movie using its MongoDB ID.
app.get('/api/movie/:id', async (req, res) => {

  // Find the movie that matches the ID in the URL.
  const movie = await Movie.findById(req.params.id);

  // Send the selected movie back.
  res.send(movie);
});


// DELETE request to remove one movie using its MongoDB ID.
app.delete('/api/movie/:id', async (req, res) => {
  try {

    // Display the ID of the movie being deleted.
    console.log('Deleting movie with ID:', req.params.id);

    // Find the movie by ID and delete it from MongoDB.
    const movie = await Movie.findByIdAndDelete(req.params.id);

    // Check if the movie exists.
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' });
    }

    // Send a success message if the movie was deleted.
    res.status(200).json({
      message: 'Movie deleted successfully',
      movie
    });

  } catch (error) {

    // Send an error message if the movie ID is invalid.
    res.status(400).json({ message: 'Invalid movie ID' });
  }
});


// Start the server and listen on port 4000.
app.listen(port, () => {

  // Display a message in the terminal when the server starts.
  console.log(`Server is running on http://localhost:${port}`);
});
