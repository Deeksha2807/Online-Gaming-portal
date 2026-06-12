import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    game: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Game',
        required: true
    },
    rating: {
        type: Number,
        required: [true, 'Rating is required'],
        min: [1, 'Rating must be at least 1'],
        max: [5, 'Rating cannot exceed 5']
    },
    comment: {
        type: String,
        required: [true, 'Review comment is required'],
        minlength: [10, 'Review must be at least 10 characters long']
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

// Ensure one review per user per game
reviewSchema.index({ user: 1, game: 1 }, { unique: true });

// Update the updatedAt timestamp before saving
reviewSchema.pre('save', function (next) {
    this.updatedAt = Date.now();
    next();
});

// Update game rating after review is saved
reviewSchema.post('save', async function () {
    const Game = mongoose.model('Game');
    const game = await Game.findById(this.game);
    if (game) {
        await game.updateRating();
    }
});

// Update game rating after review is deleted
reviewSchema.post('findOneAndDelete', async function (doc) {
    if (doc) {
        const Game = mongoose.model('Game');
        const game = await Game.findById(doc.game);
        if (game) {
            await game.updateRating();
        }
    }
});

const Review = mongoose.model('Review', reviewSchema);

export default Review;
