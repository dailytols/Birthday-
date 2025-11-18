import React, { useState, useEffect, useMemo } from 'react';
import { Page } from '../types';
import HeartsContainer from './HeartsContainer';

interface BalloonPopPageProps {
    showPage: (page: Page) => void;
}

const BALLOON_COUNT = 8;
const SECRET_ANSWER = "hamesha";

const SkyBackground = () => (
    <div className="sky-background">
        <div className="cloud cloud-1"></div>
        <div className="cloud cloud-2"></div>
        <div className="cloud cloud-3"></div>
    </div>
);


const BalloonSVG = ({ color }: { color: string }) => {
    const gradientId = `grad-${color.replace(/[^a-zA-Z0-9]/g, '')}`;
    return (
        <svg viewBox="0 0 100 180" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <radialGradient id={gradientId} cx="40%" cy="40%" r="50%" fx="30%" fy="30%">
                    <stop offset="0%" style={{ stopColor: 'rgba(255,255,255,0.7)', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: color, stopOpacity: 1 }} />
                </radialGradient>
            </defs>
            <path
                d="M50,115 C20,115 10,100 10,80 C10,40 40,0 50,0 C60,0 90,40 90,80 C90,100 80,115 50,115 Z"
                fill={`url(#${gradientId})`}
            />
            <path
                d="M45,115 L55,115 L53,123 Q50,125 47,123 Z"
                fill={color}
            />
            {/* String */}
            <path d="M50,123 C55,140 45,160 50,180" className="balloon-string" />
        </svg>
    );
};

interface Balloon {
    id: number;
    popped: boolean;
    style: React.CSSProperties;
    color: string;
    isAnswer: boolean;
}

const BalloonPopPage: React.FC<BalloonPopPageProps> = ({ showPage }) => {
    const [balloons, setBalloons] = useState<Balloon[]>([]);
    const [found, setFound] = useState(false);
    const [typedPassword, setTypedPassword] = useState('');

    const answerBalloonId = useMemo(() => Math.floor(Math.random() * BALLOON_COUNT), []);

    useEffect(() => {
        const initialBalloons: Balloon[] = [];
        for (let i = 0; i < BALLOON_COUNT; i++) {
            initialBalloons.push({
                id: i,
                popped: false,
                isAnswer: i === answerBalloonId,
                color: `hsl(${Math.random() * 360}, 100%, 75%)`,
                style: {
                    left: `${Math.random() * 85}%`,
                    top: `${Math.random() * 75}%`,
                    animationDelay: `${Math.random() * 10}s`,
                },
            });
        }
        setBalloons(initialBalloons);
    }, [answerBalloonId]);

    useEffect(() => {
        if (found) {
            let index = 0;
            const intervalId = setInterval(() => {
                setTypedPassword(SECRET_ANSWER.slice(0, index + 1));
                index++;
                if (index > SECRET_ANSWER.length) {
                    clearInterval(intervalId);
                }
            }, 150);
            return () => clearInterval(intervalId);
        }
    }, [found]);

    const handlePop = (id: number) => {
        if (found) return;

        const balloon = balloons.find(b => b.id === id);
        if (balloon?.isAnswer) {
            setFound(true);
        }

        setBalloons(prev =>
            prev.map(b => (b.id === id ? { ...b, popped: true } : b))
        );
    };

    return (
        <section className="page active bg-gradient-pink-lavender text-white text-center z-20">
            <HeartsContainer />

            <div className="relative z-10 bg-black bg-opacity-20 p-8 rounded-2xl shadow-2xl backdrop-blur-sm max-w-lg w-full mx-auto">
                 <h2 className="font-heading text-4xl text-white mb-2">Ready, Set, Pop!</h2>
                 <p className="text-base font-light mb-4">Click on the balloons to pop them. One of them holds the secret answer!</p>
                 
                 <div className="balloon-game-area">
                    <SkyBackground />
                    {balloons.map(b => (
                        <div
                            key={b.id}
                            className={`balloon ${b.popped ? 'popped' : ''}`}
                            style={b.style}
                            onClick={() => handlePop(b.id)}
                        >
                           {!b.popped && <BalloonSVG color={b.color} />}
                        </div>
                    ))}
                    {found && (
                         <div className="absolute inset-0 flex items-center justify-center p-4">
                            <div className="password-letter">
                                <p className="font-cursive text-xl mb-2">You found the answer!</p>
                                <p className="font-heading text-4xl">{typedPassword}</p>
                            </div>
                        </div>
                    )}
                 </div>

                 <button onClick={() => showPage(Page.Question)} className="btn-surprise">Go Back</button>
            </div>
        </section>
    );
};

export default BalloonPopPage;