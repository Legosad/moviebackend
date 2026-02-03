import User from "../models/User.js"

export const getUser = async (req, res) => {
    try {
        const id = req.params.id;
        const user = await User.findById(id);
        res.json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select("-password");
        
        if (!user) {
            return res.status(404).json({ message: "User Not Found" });
        }
        res.json(user);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export const updateMe = async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(req.user._id, req.body, { new: true }).select("-password");

        res.json(updatedUser)
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}


export const addFavorites = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.user._id, { $addToSet: { favorites: req.body.movieId } }, { new: true }).populate("favorites");
        
        res.json(user.favorites);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

export const removeFavorites = async (req, res) => {
    try {
        const user = await User.findByIdAndUpdate(req.user._id, { $pull: { favorites: req.params.movieId } }, { new: true }).populate("favorites");

        res.json(user.favorites);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}