
import React, { useState, useEffect } from 'react';
import { GAME_EMOJIS, SECRET_CODE } from '../constants';
import { Page } from '../types';
import HeartsContainer from './HeartsContainer';

interface Card {
    emoji: string;
    index: number;
    isFlipped: boolean;
    isMatched: boolean;
}

interface GamePageProps {
    showPage: (page: Page) => void;
}

const shuffleArray = <T,>(array: T[]): T[] => {
    return array
        .map(value => ({ value, sort: Math.random() }))
        .sort((a, b) => a.sort - b.sort)
        .map(({ value }) => value);
};

const GamePage: React.FC<GamePageProps> = ({ showPage }) => {
    const [cards, setCards] = useState<Card[]>([]);
    const [flippedCards, setFlippedCards] = useState<number[]>([]);
    const [message, setMessage] = useState('Find all 8 pairs!');
    const [canFlip, setCanFlip] = useState(true);
    const [gameWon, setGameWon] = useState(false);
    const [showCode, setShowCode] = useState(false);

    const initializeGame = () => {
        const initialCards = shuffleArray(GAME_EMOJIS).map((emoji, index) => ({
            emoji,
            index,
            isFlipped: false,
            isMatched: false,
        }));
        setCards(initialCards);
        setFlippedCards([]);
        setMessage('Find all 8 pairs!');
        setCanFlip(true);
        setGameWon(false);
        setShowCode(false);
    }

    useEffect(() => {
        initializeGame();
    }, []);

    useEffect(() => {
        if (flippedCards.length !== 2) return;

        setCanFlip(false);
        const [firstIndex, secondIndex] = flippedCards;
        const firstCard = cards.find(c => c.index === firstIndex);
        const secondCard = cards.find(c => c.index === secondIndex);

        if (firstCard && secondCard && firstCard.emoji === secondCard.emoji) {
            // Match
            setTimeout(() => {
                setCards(prevCards =>
                    prevCards.map(card =>
                        card.index === firstIndex || card.index === secondIndex
                            ? { ...card, isMatched: true }
                            : card
                    )
                );
                const matches = cards.filter(c => c.isMatched).length / 2 + 1;
                if (matches === GAME_EMOJIS.length / 2) {
                    setMessage('Congratulations! You found all pairs!');
                    setGameWon(true);
                } else {
                    setMessage(`Match! ${GAME_EMOJIS.length / 2 - matches} pairs left.`);
                }
                setFlippedCards([]);
                setCanFlip(true);
            }, 500);
        } else {
            // No match
            setTimeout(() => {
                setCards(prevCards =>
                    prevCards.map(card =>
                        card.index === firstIndex || card.index === secondIndex
                            ? { ...card, isFlipped: false }
                            : card
                    )
                );
                setMessage('No match! Try again.');
                setFlippedCards([]);
                setCanFlip(true);
            }, 1000);
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [flippedCards, cards]);

    const handleCardClick = (index: number) => {
        const card = cards.find(c => c.index === index);
        if (!canFlip || !card || card.isFlipped || card.isMatched || flippedCards.length >= 2) return;

        setCards(prevCards =>
            prevCards.map(c =>
                c.index === index ? { ...c, isFlipped: true } : c
            )
        );
        setFlippedCards(prev => [...prev, index]);
    };

    return (
        <section className="page active bg-gradient-pink-lavender text-white text-center z-20">
            <HeartsContainer />
            <div className="relative z-10 bg-black bg-opacity-20 p-8 rounded-2xl shadow-2xl backdrop-blur-sm max-w-sm w-full mx-auto">
                <h2 className="font-heading text-4xl text-white mb-2">Memory Match Game!</h2>
                <p className="text-sm font-light mb-4">Match all pairs to get the secret code.</p>
                <div id="game-board">
                    {cards.map(card => (
                        <div key={card.index} className="card-container" onClick={() => handleCardClick(card.index)}>
                            <div className={`card ${card.isFlipped ? 'flipped' : ''} ${card.isMatched ? 'matched' : ''}`}>
                                <div className="card-face card-front">{card.emoji}</div>
                                <div className="card-face card-back">?</div>
                            </div>
                        </div>
                    ))}
                </div>
                <p className="text-white font-semibold text-lg mt-4 h-6">{showCode ? `The Secret Code is: ${SECRET_CODE}` : message}</p>
                
                <div className="flex flex-wrap justify-center items-center gap-4 mt-4">
                    {gameWon && (
                        <>
                            {!showCode && (
                                <button onClick={() => setShowCode(true)} className="btn-surprise">Show Code</button>
                            )}
                            <button onClick={initializeGame} className="btn-surprise">Play Again</button>
                        </>
                    )}
                    <button onClick={() => showPage(Page.Password)} className="btn-surprise">Go Back</button>
                </div>
            </div>
        </section>
    );
};

export default GamePage;
