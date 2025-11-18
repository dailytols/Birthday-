import React, { useState, useRef } from 'react';
import { Page } from '../types';
import { MEMORIES_DATA } from '../constants';
import HeartsContainer from './HeartsContainer';

interface MemoriesPageProps {
    showPage: (page: Page) => void;
}

const MemoriesPage: React.FC<MemoriesPageProps> = ({ showPage }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [cardStyles, setCardStyles] = useState<{ [key: number]: React.CSSProperties }>({});
    const [feedback, setFeedback] = useState<'like' | 'dislike' | null>(null);
    const dragStartPos = useRef<{ x: number } | null>(null);

    const handleSwipe = (direction: 'left' | 'right') => {
        if (currentIndex >= MEMORIES_DATA.length) return;

        setFeedback(direction === 'right' ? 'like' : 'dislike');

        const outX = (direction === 'left' ? -1 : 1) * window.innerWidth;
        const rotation = (direction === 'left' ? -20 : 20);

        setCardStyles(prev => ({
            ...prev,
            [currentIndex]: {
                transform: `translateX(${outX}px) rotate(${rotation}deg)`,
                transition: 'transform 0.5s ease-out',
            }
        }));

        setTimeout(() => {
            setCurrentIndex(prev => prev + 1);
            setFeedback(null); // Reset feedback for the next card
        }, 500);
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        dragStartPos.current = { x: e.clientX };
        
        setCardStyles(prev => ({
            ...prev,
            [currentIndex]: {
                ...prev[currentIndex],
                transition: 'none',
            }
        }));
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!dragStartPos.current) return;
        const deltaX = e.clientX - dragStartPos.current.x;
        const rotation = deltaX / 20;
        setCardStyles(prev => ({
            ...prev,
            [currentIndex]: {
                ...prev[currentIndex],
                transform: `translateX(${deltaX}px) rotate(${rotation}deg)`,
            }
        }));
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
        if (!dragStartPos.current) return;
        const deltaX = e.clientX - dragStartPos.current.x;
        
        if (Math.abs(deltaX) > 100) {
            handleSwipe(deltaX < 0 ? 'left' : 'right');
        } else {
            setCardStyles(prev => ({
                ...prev,
                [currentIndex]: {
                    transform: 'translateX(0px) rotate(0deg)',
                    transition: 'transform 0.3s ease-in-out',
                }
            }));
        }

        dragStartPos.current = null;
    };

    const isFinished = currentIndex >= MEMORIES_DATA.length;

    return (
        <section className="page active bg-memories text-red-velvet z-20 page-memories">
            <HeartsContainer emoji="✨" />
            <h1 className="memories-heading">
                Our Beautiful Journey
            </h1>
            
            <div className="card-stack-wrapper">
                <div className="card-stack">
                    {MEMORIES_DATA.slice().reverse().map((memory, index) => {
                        const reversedIndex = MEMORIES_DATA.length - 1 - index;
                        const isActive = reversedIndex === currentIndex;
                        const isNext = reversedIndex === currentIndex + 1;
                        
                        let style: React.CSSProperties = {};

                        if (isActive) {
                            style = cardStyles[reversedIndex] || { transform: 'translateX(0px) rotate(0deg)' };
                        } else if (isNext) {
                            style = { transform: 'scale(0.95) translateY(-10px)', zIndex: -1 };
                        } else if(reversedIndex > currentIndex) {
                            style = { transform: `scale(${1 - (reversedIndex - currentIndex) * 0.05}) translateY(-${(reversedIndex - currentIndex) * 10}px)`, zIndex: -(reversedIndex - currentIndex) };
                        } else {
                            style = { transform: 'translateX(100vw)', opacity: 0 };
                        }

                        if (reversedIndex < currentIndex) return null;

                        return (
                             <div
                                key={memory.id}
                                className="tinder-card"
                                style={style}
                                {...(isActive && {
                                    onPointerDown: handlePointerDown,
                                    onPointerMove: handlePointerMove,
                                    onPointerUp: handlePointerUp,
                                    onPointerLeave: (e) => dragStartPos.current && handlePointerUp(e),
                                })}
                            >
                                {isActive && feedback && (
                                    <div className={`tinder-feedback ${feedback}`}>
                                        {feedback === 'like' ? 'LIKE' : 'NOPE'}
                                    </div>
                                )}
                                <div 
                                    className="tinder-card-photo"
                                    style={{ backgroundImage: `url(${memory.image})` }}
                                >
                                    <div className="tinder-card-info">
                                        <p className="tinder-caption">{memory.caption}</p>
                                        <p className="tinder-date">{memory.date}</p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="tinder-nav">
                    {!isFinished ? (
                         <>
                            <button className="swipe-btn" onClick={() => handleSwipe('left')}>
                                <svg className="text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"></path></svg>
                            </button>
                            <button className="swipe-btn" onClick={() => handleSwipe('right')}>
                                <svg className="text-pink-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd"></path></svg>
                            </button>
                         </>
                    ) : (
                         <button onClick={() => showPage(Page.Question)} className="btn-surprise mt-4">Next Step ➡️</button>
                    )}
                </div>
            </div>
        </section>
    );
};

export default MemoriesPage;