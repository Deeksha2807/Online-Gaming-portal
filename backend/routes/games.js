import express from 'express';
import Game from '../models/Game.js';
import { protect } from '../middleware/auth.js';
import { admin } from '../middleware/admin.js';

const router = express.Router();

// @route   GET /api/games
// @desc    Get all games with search, filter, and sort
// @access  Public
router.get('/', async (req, res) => {
    try {
        const { search, genre, platform, sort } = req.query;

        let query = {};

        // Search by title
        if (search) {
            query.title = { $regex: search, $options: 'i' };
        }

        // Filter by genre
        if (genre) {
            query.genre = { $in: [genre] };
        }

        // Filter by platform
        if (platform) {
            query.platform = { $in: [platform] };
        }

        // Build sort object
        let sortOption = {};
        if (sort === 'rating') {
            sortOption = { averageRating: -1 };
        } else if (sort === 'newest') {
            sortOption = { releaseDate: -1 };
        } else if (sort === 'oldest') {
            sortOption = { releaseDate: 1 };
        } else if (sort === 'popular') {
            sortOption = { totalReviews: -1 };
        } else {
            sortOption = { createdAt: -1 };
        }

        const games = await Game.find(query).sort(sortOption);
        res.json(games);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/games/:id
// @desc    Get single game by ID
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const game = await Game.findById(req.params.id);

        if (game) {
            res.json(game);
        } else {
            res.status(404).json({ message: 'Game not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/games
// @desc    Create a new game
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    try {
        const { title, description, coverImage, genre, platform, releaseDate, developer, publisher } = req.body;

        const game = await Game.create({
            title,
            description,
            coverImage,
            genre,
            platform,
            releaseDate,
            developer,
            publisher
        });

        res.status(201).json(game);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/games/:id
// @desc    Update a game
// @access  Private/Admin
router.put('/:id', protect, admin, async (req, res) => {
    try {
        const game = await Game.findById(req.params.id);

        if (game) {
            game.title = req.body.title || game.title;
            game.description = req.body.description || game.description;
            game.coverImage = req.body.coverImage || game.coverImage;
            game.genre = req.body.genre || game.genre;
            game.platform = req.body.platform || game.platform;
            game.releaseDate = req.body.releaseDate || game.releaseDate;
            game.developer = req.body.developer || game.developer;
            game.publisher = req.body.publisher || game.publisher;

            const updatedGame = await game.save();
            res.json(updatedGame);
        } else {
            res.status(404).json({ message: 'Game not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   DELETE /api/games/:id
// @desc    Delete a game
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const game = await Game.findById(req.params.id);

        if (game) {
            await Game.findByIdAndDelete(req.params.id);
            res.json({ message: 'Game removed' });
        } else {
            res.status(404).json({ message: 'Game not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;
