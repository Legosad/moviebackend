import mongoose from "mongoose";

const movieSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
        },
        genre: {
            type: String,
            required: true,
        },
        releaseYear: {
            type: Number,
            required: true,
        },
        rating: {
            type: Number,
            min: 0,
            max: 10,
            default: 0,
        },
        posterUrl: {
            type: String,
            required: false,
        }
    }, {
    timestamps: true,
}
);

const Movie = mongoose.model("Movie", movieSchema);
export default Movie;