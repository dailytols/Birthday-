import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import HeartsContainer from './HeartsContainer';
import ConfettiCannon from './ConfettiCannon';

interface WelcomePageProps {
    showPage: (page: Page) => void;
}

const HEADING_TEXT = "Happy Birthday, My Love!";
const PARAGRAPH_TEXT = "Har din tumhare saath ek celebration hai. Aaj, hum apni kuch khaas yaadein dekhenge. 🎂";

const WelcomePage: React.FC<WelcomePageProps> = ({ showPage }) => {
    const [heading, setHeading] = useState('');
    const [paragraph, setParagraph] = useState('');
    const [showButton, setShowButton] = useState(false);
    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => {
        const timerIds: number[] = [];

        const type = (text: string, setter: React.Dispatch<React.SetStateAction<string>>, onComplete?: () => void) => {
            let index = 0;
            const intervalId = window.setInterval(() => {
                setter((prev) => prev + text.charAt(index));
                index++;
                if (index >= text.length) {
                    window.clearInterval(intervalId);
                    if (onComplete) onComplete();
                }
            }, 50);
            timerIds.push(intervalId);
        };

        type(HEADING_TEXT, setHeading, () => {
            setShowConfetti(true);
            const timeoutId = window.setTimeout(() => {
                type(PARAGRAPH_TEXT, setParagraph, () => {
                    setShowButton(true);
                });
            }, 500);
            timerIds.push(timeoutId);
        });

        return () => {
            timerIds.forEach(id => window.clearInterval(id));
        };
    }, []);

    return (
        <section className="page active bg-gradient-pink-lavender text-white text-center z-20">
            {showConfetti && <ConfettiCannon onComplete={() => setShowConfetti(false)} />}
            <HeartsContainer />
            <div className="relative z-10 bg-black bg-opacity-20 p-8 rounded-2xl shadow-2xl backdrop-blur-sm max-w-md w-full mx-auto fade-in-scale-animation">
                <div className="text-4xl mb-4 animate-bounce">🥳</div>
                <h2 className="font-heading text-5xl md:text-6xl text-white mb-4 leading-tight" style={{ textShadow: '0 0 15px #FFC1CC' }}>{heading}</h2>
                <p className="text-xl md:text-2xl font-light mb-8 min-h-[6rem]">{paragraph}</p>
                {showButton && (
                    <button onClick={() => showPage(Page.Memories)} className="btn-surprise">
                        View Our Memories! 📸
                    </button>
                )}
            </div>
        </section>
    );
};

export default WelcomePage;