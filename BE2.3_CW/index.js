const { initializeDatabase} = require('./db/db.connect');
const Movie = require('./models/movie.models');
initializeDatabase();

const newMovie = {
    title: "New Movie",
    releaseYear: 2023,
    genre: ["Drama"],
    director: "Aditya Roy Chopra",
    actors: ["Actor1", "Actor2"],
    language: "Hindi",
    country: "India",
    rating: 6.1,
    plot: "A young man and woman fall in love on a Europe trip.",
    awards: "Multiple Filmfare Awards",
    posterUrl: "https://example.com/poster1.jpg",
    trailerUrl: "https://example.com/trailer1.mp4"
  }

  async function createMovie(newMovie) {
    try {
        const movie = new Movie(newMovie);
        const saveMovie = await movie.save();
        console.log("New Movie data:", saveMovie);
    } catch (error) {
        throw error;
    }
}

// createMovie(newMovie);

// find a movie with a particular title
async function readMoveByTitle(movieTitle){
    try {
        const movie = await Movie.findOne({title: movieTitle});
        console.log(movie);
    }
    catch (error) {
        throw error;
    }
}

// readMoveByTitle("Dilwale Dulhania Le Jayenge");

// to get all movies in the database
async function readAllMovies() {
    try {
        const allMovies = await Movie.find();
        console.log(allMovies);
    } catch (error) {
        throw error;
    }
}

// readAllMovies();

// get movie by director name
async function readMovieByDirector(directorName) {
    try {
        const movieByDirector = await Movie.findOne({ director: directorName });
        console.log(movieByDirector);
    } catch (error) {
        throw error;
    }
}

// readMovieByDirector("Kabir Khan");

// find a movie by id and update its rating
async function updateMovie(movieId, dataToUpdate){
    try {
        const updatedMovie = await Movie.findByIdAndUpdate(movieId, dataToUpdate, {new: true});
        console.log("Movie updated successfully:", updatedMovie);
    } catch(error){
        console.log("Error updating movie:", error);
    }
}
//  updateMovie("6ade47255d8b5b2c92240cf9", {rating: 8.0});

// find one data and update its value
async function updateMovieDetail(movieTitle, dataToUpdate){
    try {
        const updatedMovie = await Movie.findOneAndUpdate({title: movieTitle}, dataToUpdate, {new: true});
        console.log(updatedMovie);
    } catch (error) {
        console.log("Error in changing data:", error)
    }
}
updateMovieDetail("Kabhi Khushi Kabhie Gham", {releaseYear: 2010});

