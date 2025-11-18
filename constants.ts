import type { Memory } from './types';

export const SECRET_CODE = "1234";

export const GAME_EMOJIS = ["💖", "✨", "😊", "🌹", "💖", "✨", "😊", "🌹", "💫", "💞", "📸", "❤️", "💫", "💞", "📸", "❤️"];

export const MEMORIES_DATA: Memory[] = [
    {
        id: 1,
        image: 'https://picsum.photos/seed/date1/300/400',
        caption: 'The day it all started!',
        date: 'Our First Date',
    },
    {
        id: 2,
        image: 'https://picsum.photos/seed/cafe/300/400',
        caption: 'Coffee aur tumhari hasi!',
        date: 'Favorite Cafe Visit',
    },
    {
        id: 3,
        image: 'https://picsum.photos/seed/drive/300/400',
        caption: 'Hamara woh long drive adventure!',
        date: 'Long Drive Adventure',
    },
    {
        id: 4,
        image: 'https://picsum.photos/seed/chats/300/400',
        caption: 'Woh der raat ki baatein!',
        date: 'Late Night Chats',
    },
    {
        id: 5,
        image: 'https://picsum.photos/seed/favepic/300/400',
        caption: 'Meri sabse pasandida photo tumhari!',
        date: 'My Favourite Picture of You',
    },
    {
        id: 6,
        image: 'https://picsum.photos/seed/crazy/300/400',
        caption: 'Jab hum pagalpan karte the!',
        date: 'Our Crazy Moment',
    },
    {
        id: 7,
        image: 'https://picsum.photos/seed/dreamtrip/300/400',
        caption: 'Humara dream trip plan!',
        date: 'Dream Trip Planning',
    },
    {
        id: 8,
        image: 'https://picsum.photos/seed/laughter/300/400',
        caption: 'That time we laughed until we cried.',
        date: 'Unforgettable Laughter',
    },
    {
        id: 9,
        image: 'https://picsum.photos/seed/sunset/300/400',
        caption: 'Watching the sunset together.',
        date: 'Golden Hour Memories',
    },
    {
        id: 10,
        image: 'https://picsum.photos/seed/promise/300/400',
        caption: 'And the best is yet to come...',
        date: 'To Our Future',
        isLast: true,
    },
];