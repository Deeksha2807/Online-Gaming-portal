import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Game from './models/Game.js';
import Review from './models/Review.js';
import connectDB from './config/db.js';

dotenv.config();

const sampleGames = [
    {
        title: 'The Witcher 3: Wild Hunt',
        description: 'An epic open-world RPG adventure following Geralt of Rivia as he searches for his adopted daughter while navigating a war-torn fantasy world filled with monsters and political intrigue.',
        coverImage: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=XHrskkHf958',
        genre: ['RPG', 'Action', 'Adventure'],
        platform: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
        releaseDate: new Date('2015-05-19'),
        developer: 'CD Projekt Red',
        publisher: 'CD Projekt'
    },
    {
        title: 'Cyberpunk 2077',
        description: 'An open-world action-adventure set in Night City, a megalopolis obsessed with power, glamour and body modification. You play as V, a mercenary outlaw going after a one-of-a-kind implant.',
        coverImage: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=qIcTM8WXFjk',
        genre: ['RPG', 'Action', 'Sci-Fi'],
        platform: ['PC', 'PlayStation', 'Xbox'],
        releaseDate: new Date('2020-12-10'),
        developer: 'CD Projekt Red',
        publisher: 'CD Projekt'
    },
    {
        title: 'Elden Ring',
        description: 'A dark fantasy action RPG developed by FromSoftware and published by Bandai Namco. Explore a vast open world filled with danger, mystery, and epic boss battles.',
        coverImage: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=E3Huy2cdih0',
        genre: ['RPG', 'Action', 'Souls-like'],
        platform: ['PC', 'PlayStation', 'Xbox'],
        releaseDate: new Date('2022-02-25'),
        developer: 'FromSoftware',
        publisher: 'Bandai Namco'
    },
    {
        title: 'Red Dead Redemption 2',
        description: 'An epic tale of life in America at the dawn of the modern age. Follow Arthur Morgan and the Van der Linde gang as they rob, steal and fight across the heartland.',
        coverImage: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=eaW0tYpxyp0',
        genre: ['Action', 'Adventure', 'Western'],
        platform: ['PC', 'PlayStation', 'Xbox'],
        releaseDate: new Date('2018-10-26'),
        developer: 'Rockstar Games',
        publisher: 'Rockstar Games'
    },
    {
        title: 'God of War',
        description: 'Kratos and his son Atreus embark on a journey through Norse mythology in this critically acclaimed action-adventure game featuring brutal combat and emotional storytelling.',
        coverImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=K0u_kAWLJOA',
        genre: ['Action', 'Adventure', 'Mythology'],
        platform: ['PC', 'PlayStation'],
        releaseDate: new Date('2018-04-20'),
        developer: 'Santa Monica Studio',
        publisher: 'Sony Interactive Entertainment'
    },
    {
        title: 'Hades',
        description: 'A rogue-like dungeon crawler where you defy the god of the dead as you hack and slash your way out of the Underworld in this award-winning game from Supergiant Games.',
        coverImage: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=91t0ha9x0AE',
        genre: ['Rogue-like', 'Action', 'Indie'],
        platform: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
        releaseDate: new Date('2020-09-17'),
        developer: 'Supergiant Games',
        publisher: 'Supergiant Games'
    },
    {
        title: 'Hollow Knight',
        description: 'A beautifully hand-drawn metroidvania set in Hallownest, a vast interconnected underground kingdom. Master challenging combat and explore a hauntingly atmospheric world.',
        coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=UAO2urG23S4',
        genre: ['Metroidvania', 'Platformer', 'Indie'],
        platform: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
        releaseDate: new Date('2017-02-24'),
        developer: 'Team Cherry',
        publisher: 'Team Cherry'
    },
    {
        title: 'Stardew Valley',
        description: 'Escape to the countryside and build the farm of your dreams in this charming farming simulation RPG. Grow crops, raise animals, and become part of the local community.',
        coverImage: 'https://images.unsplash.com/photo-1625806786037-2af608423424?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=ot7uXNQskhs',
        genre: ['Simulation', 'RPG', 'Indie'],
        platform: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'],
        releaseDate: new Date('2016-02-26'),
        developer: 'ConcernedApe',
        publisher: 'ConcernedApe'
    },
    {
        title: 'Valorant',
        description: 'A free-to-play tactical shooter featuring unique agent abilities. Compete in 5v5 matches where precise gunplay meets strategic ability usage.',
        coverImage: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=e_E9W2vsRbQ',
        genre: ['FPS', 'Tactical', 'Competitive'],
        platform: ['PC'],
        releaseDate: new Date('2020-06-02'),
        developer: 'Riot Games',
        publisher: 'Riot Games'
    },
    {
        title: 'League of Legends',
        description: 'The world\'s most popular MOBA. Choose from over 160 champions and battle in strategic 5v5 team fights to destroy the enemy nexus.',
        coverImage: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=NBsI634H_1g',
        genre: ['MOBA', 'Strategy', 'Competitive'],
        platform: ['PC'],
        releaseDate: new Date('2009-10-27'),
        developer: 'Riot Games',
        publisher: 'Riot Games'
    },
    {
        title: 'Minecraft',
        description: 'A sandbox game where creativity knows no bounds. Build, explore, and survive in procedurally generated worlds made entirely of blocks.',
        coverImage: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=MmB9b5njVbA',
        genre: ['Sandbox', 'Survival', 'Creative'],
        platform: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch', 'Mobile'],
        releaseDate: new Date('2011-11-18'),
        developer: 'Mojang Studios',
        publisher: 'Mojang Studios'
    },
    {
        title: 'Among Us',
        description: 'A multiplayer social deduction game where crewmates must complete tasks while identifying and voting out the impostors among them.',
        coverImage: 'https://images.unsplash.com/photo-1614294148960-9aa740632a87?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=NSJ4cESNQfE',
        genre: ['Party', 'Social Deduction', 'Multiplayer'],
        platform: ['PC', 'Mobile', 'Nintendo Switch', 'PlayStation', 'Xbox'],
        releaseDate: new Date('2018-06-15'),
        developer: 'InnerSloth',
        publisher: 'InnerSloth'
    },
    {
        title: 'Dark Souls III',
        description: 'The final chapter in the Dark Souls trilogy. Face challenging enemies and epic bosses in a dark fantasy world where death is just the beginning.',
        coverImage: 'https://images.unsplash.com/photo-1580327344181-c1163234e5a0?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=_zDZYrUFqrw',
        genre: ['RPG', 'Action', 'Souls-like'],
        platform: ['PC', 'PlayStation', 'Xbox'],
        releaseDate: new Date('2016-04-12'),
        developer: 'FromSoftware',
        publisher: 'Bandai Namco'
    },
    {
        title: 'Celeste',
        description: 'A challenging platformer about climbing a mountain. Help Madeline survive her inner demons and discover the secrets of Celeste Mountain.',
        coverImage: 'https://images.unsplash.com/photo-1579373903781-fd5c0c30c4cd?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=ioIY5QWArT0',
        genre: ['Platformer', 'Indie', 'Adventure'],
        platform: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
        releaseDate: new Date('2018-01-25'),
        developer: 'Maddy Makes Games',
        publisher: 'Maddy Makes Games'
    },
    {
        title: 'Overwatch 2',
        description: 'A team-based hero shooter featuring diverse heroes with unique abilities. Work together in objective-based game modes in this free-to-play sequel.',
        coverImage: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=GKXS_YA9s7E',
        genre: ['FPS', 'Hero Shooter', 'Team-based'],
        platform: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
        releaseDate: new Date('2022-10-04'),
        developer: 'Blizzard Entertainment',
        publisher: 'Blizzard Entertainment'
    },
    {
        title: 'Forza Horizon 5',
        description: 'Your Ultimate Horizon Adventure awaits! Explore the vibrant and ever-evolving open world landscapes of Mexico with limitless, fun driving action in hundreds of the world’s greatest cars.',
        coverImage: 'https://images.unsplash.com/photo-1614294149010-950b698f72c0?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=FYH9n37B7Yw',
        genre: ['Racing', 'Open World', 'Simulation'],
        platform: ['PC', 'Xbox'],
        releaseDate: new Date('2021-11-09'),
        developer: 'Playground Games',
        publisher: 'Xbox Game Studios'
    },
    {
        title: 'FIFA 24 (FC 24)',
        description: 'The world’s game enters a new era. Experience authentic football with HyperMotionV technology, play styles optimized by Opta, and a revolutionized Frostbite Engine.',
        coverImage: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=XhP3Xh4LMA8',
        genre: ['Sports', 'Simulation'],
        platform: ['PC', 'PlayStation', 'Xbox', 'Nintendo Switch'],
        releaseDate: new Date('2023-09-29'),
        developer: 'EA Sports',
        publisher: 'Electronic Arts'
    },
    {
        title: 'Resident Evil 4 Remake',
        description: 'Survival is just the beginning. Six years have passed since the biological disaster in Raccoon City. Agent Leon S. Kennedy is sent to rescue the president’s kidnapped daughter.',
        coverImage: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=j5Xv2lM9s_0',
        genre: ['Horror', 'Action', 'Survival'],
        platform: ['PC', 'PlayStation', 'Xbox'],
        releaseDate: new Date('2023-03-24'),
        developer: 'Capcom',
        publisher: 'Capcom'
    },
    {
        title: 'Street Fighter 6',
        description: 'Here comes a new challenger! The next evolution of the Street Fighter series features a diverse roster of fighters and new gameplay modes like World Tour and Battle Hub.',
        coverImage: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=2MeQxS2_c8U',
        genre: ['Fighting', 'Action', 'Arcade'],
        platform: ['PC', 'PlayStation', 'Xbox'],
        releaseDate: new Date('2023-06-02'),
        developer: 'Capcom',
        publisher: 'Capcom'
    },
    {
        title: 'Half-Life: Alyx',
        description: 'Valve’s VR return to the Half-Life series. It’s the story of an impossible fight against a vicious alien race known as the Combine, set between the events of Half-Life and Half-Life 2.',
        coverImage: 'https://images.unsplash.com/photo-1622979135225-d2ba269fb1bd?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=O2W0N3uKXmo',
        genre: ['FPS', 'VR', 'Horror'],
        platform: ['PC', 'VR'],
        releaseDate: new Date('2020-03-23'),
        developer: 'Valve',
        publisher: 'Valve'
    },
    {
        title: 'Grand Theft Auto VI',
        description: 'The next chapter in the Grand Theft Auto series, set in the neon-soaked streets of Vice City and beyond. Experience the most immersive open world ever created.',
        coverImage: 'https://images.unsplash.com/photo-1605901309584-818e25960b8f?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=QdBZY2fkU-0',
        genre: ['Action', 'Open World', 'Adventure'],
        platform: ['PlayStation', 'Xbox'],
        releaseDate: new Date('2025-12-31'),
        developer: 'Rockstar Games',
        publisher: 'Rockstar Games'
    },
    {
        title: 'Tekken 8',
        description: 'The Fist Meets Fate. The longest-running video game storyline continues with state-of-the-art graphics and powerful new rivalries.',
        coverImage: 'https://images.unsplash.com/photo-1593118247619-e2d6f056869e?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=2hPuTQ_4uK0',
        genre: ['Fighting', 'Action'],
        platform: ['PC', 'PlayStation', 'Xbox'],
        releaseDate: new Date('2024-01-26'),
        developer: 'Bandai Namco',
        publisher: 'Bandai Namco'
    },
    {
        title: 'Starfield',
        description: 'In this next generation role-playing game set amongst the stars, create any character you want and explore with unparalleled freedom as you embark on an epic journey to answer humanity’s greatest mystery.',
        coverImage: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=kfYEiTdsyas',
        genre: ['RPG', 'Sci-Fi', 'Open World'],
        platform: ['PC', 'Xbox'],
        releaseDate: new Date('2023-09-06'),
        developer: 'Bethesda Game Studios',
        publisher: 'Bethesda Softworks'
    },
    {
        title: 'Baldurs Gate 3',
        description: 'Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power.',
        coverImage: 'https://images.unsplash.com/photo-1614621255551-37d40e940a45?w=500',
        trailerUrl: 'https://www.youtube.com/watch?v=OcP0WdH7rTs',
        genre: ['RPG', 'Strategy', 'Adventure'],
        platform: ['PC', 'PlayStation', 'Xbox', 'Mac'],
        releaseDate: new Date('2023-08-03'),
        developer: 'Larian Studios',
        publisher: 'Larian Studios'
    }
];

const reviewComments = [
    "Absolutely masterpiece! The story, the world, the characters - everything is perfect.",
    "Incredible game with hundreds of hours of content.",
    "Graphics are mind-blowing, but the story is a bit weak.",
    "Had so much fun playing this with friends. Highly recommended!",
    "A solid 9/10 experience. Can't wait for the sequel.",
    "One of the best games I've played this year.",
    "Challenging but rewarding. The combat system is deep and satisfying.",
    "The music alone makes this game worth playing.",
    "A bit buggy at launch, but they fixed most issues.",
    "Simply beautiful art style and atmosphere.",
    "The ending left me in tears. What a journey!",
    "Addictive gameplay loop. Can't put it down.",
    "Multiplayer is a blast, very competitive.",
    "The open world feels alive and full of secrets.",
    "Innovative mechanics that redefine the genre."
];

const seedDatabase = async () => {
    try {
        await connectDB();

        // Clear existing data
        await User.deleteMany();
        await Game.deleteMany();
        await Review.deleteMany();

        console.log('🗑️  Cleared existing data');

        // Create admin user
        const adminUser = await User.create({
            username: 'admin',
            email: 'admin@gamersportal.com',
            password: 'admin123',
            isAdmin: true
        });

        console.log('👤 Created admin user');

        // Create 10 sample users
        const users = [];
        for (let i = 0; i < 10; i++) {
            const user = await User.create({
                username: `gamer${i + 1}`,
                email: `gamer${i + 1}@example.com`,
                password: 'password123'
            });
            users.push(user);
        }
        console.log('👥 Created 10 sample users');

        // Create games
        const createdGames = await Game.insertMany(sampleGames);
        console.log(`🎮 Created ${createdGames.length} games`);

        // Create random reviews for each game
        const reviews = [];

        for (const game of createdGames) {
            // Create 3-7 random reviews per game
            const numReviews = Math.floor(Math.random() * 5) + 3;

            // Shuffle users to get random reviewers
            const shuffledUsers = [...users].sort(() => 0.5 - Math.random());

            for (let i = 0; i < numReviews; i++) {
                reviews.push({
                    user: shuffledUsers[i]._id,
                    game: game._id,
                    rating: Math.floor(Math.random() * 2) + 4, // Mostly 4 or 5 stars
                    comment: reviewComments[Math.floor(Math.random() * reviewComments.length)]
                });
            }
        }

        await Review.insertMany(reviews);
        console.log(`⭐ Created ${reviews.length} random reviews`);

        // Update game ratings
        for (const game of createdGames) {
            await game.updateRating();
        }
        console.log('📊 Updated game ratings');

        console.log('\n✅ Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
};

seedDatabase();
