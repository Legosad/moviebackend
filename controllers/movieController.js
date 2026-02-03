import Movie from "../models/Movie.js";

export const getMovies = async (req, res) => {
    try {
        const movies = await Movie.find();
        res.json(movies);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMovie = async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) {
            res.status(404).json({ message: "Movie not Found" });
        }
        res.json(movie)
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const createMovie = async (req, res) => {
    try {
        const movie = await Movie.create(req.body);
        res.status(201).json(movie);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export const updateMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!movie) return res.status(404).json({ message: "Movie not Found" });
        res.json(movie);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export const deleteMovie = async (req, res) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id);
        if (!movie) return res.status(404).json({ message: "Movie not Found" });
        res.json({message: "Movie deleted"});
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}
