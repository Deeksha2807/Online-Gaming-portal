import mongoose from 'mongoose';

const gameSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Game title is required'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Game description is required']
    },
    coverImage: {
        type: String,
        required: [true, 'Cover image URL is required']
    },
    trailerUrl: {
        type: String,
        required: [true, 'Trailer URL is required']
    },
    genre: {
        type: [String],
        required: [true, 'At least one genre is required']
    },
    platform: {
        type: [String],
        required: [true, 'At least one platform is required']
    },
    releaseDate: {
        type: Date,
        required: [true, 'Release date is required']
    },
    developer: {
        type: String,
        required: false
    },
    publisher: {
        type: String,
        required: false
    },
    averageRating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    },
    totalReviews: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Method to calculate average rating
gameSchema.methods.updateRating = async function () {
    const Review = mongoose.model('Review');
    const reviews = await Review.find({ game: this._id });

    if (reviews.length === 0) {
        this.averageRating = 0;
        this.totalReviews = 0;
    } else {
        const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
        this.averageRating = (sum / reviews.length).toFixed(1);
        this.totalReviews = reviews.length;
    }

    await this.save();
};

const Game = mongoose.model('Game', gameSchema);

export default Game;
