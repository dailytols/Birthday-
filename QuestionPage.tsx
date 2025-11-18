
import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import HeartsContainer from './HeartsContainer';
import { playSuccessSound } from './sound';

interface QuestionPageProps {
    showPage: (page: Page) => void;
}

const SECRET_ANSWER = "hamesha";
const CONFIRMATION_WORD = "Forever...";

const QuestionPage: React.FC<QuestionPageProps> = ({ showPage }) => {
    const [answer, setAnswer] = useState('');
    const [error, setError] = useState('');
    const [isShaking, setIsShaking] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [confirmationText, setConfirmationText] = useState('');

    useEffect(() => {
        if (isSuccess) {
            let index = 0;
            const intervalId = setInterval(() => {
                setConfirmationText(CONFIRMATION_WORD.slice(0, index + 1));
                index++;
                if (index > CONFIRMATION_WORD.length) {
                    clearInterval(intervalId);
                    setTimeout(() => {
                        showPage(Page.FinalSurprise);
                    }, 750);
                }
            }, 150); 

            return () => clearInterval(intervalId);
        }
    }, [isSuccess, showPage]);

    const handleAnswerSubmit = () => {
        if (isSuccess) return;

        if (answer.trim().toLowerCase() === SECRET_ANSWER) {
            setError('');
            playSuccessSound();
            setIsSuccess(true);
        } else {
            setError('Try again, my love... My heart knows the answer!');
            setAnswer('');
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 500);
        }
    };

    return (
        <section className="page active bg-gradient-pink-lavender text-white text-center z-20">
            <HeartsContainer />
            <div className="relative z-10 bg-black bg-opacity-20 p-8 rounded-2xl shadow-2xl backdrop-blur-sm max-w-sm w-full mx-auto" style={{ transform: 'none' }}>
                <h2 className="font-heading text-5xl md:text-6xl text-white mb-4 leading-tight" style={{ textShadow: '0 0 10px #FFC1CC' }}>Bas Ek Sawaal...</h2>
                <p className="text-xl md:text-2xl font-light mb-8">
                    Will you be mine forever, Maharani?
                    <br />
                    (Ek lafz mein jawaab do...)
                </p>

                {!isSuccess ? (
                    <>
                        <input
                            type="text"
                            value={answer}
                            onChange={(e) => setAnswer(e.target.value)}
                            placeholder="Your answer..."
                            className={`input-secret text-center w-full max-w-xs px-4 py-3 rounded-full text-lg shadow-inner mb-4 ${isShaking ? 'shake' : ''}`}
                            onKeyDown={(e) => e.key === 'Enter' && handleAnswerSubmit()}
                        />
                        <button onClick={handleAnswerSubmit} className="btn-surprise">Enter</button>
                        
                        <p className="mt-3 h-6 text-red-300">
                            {error}
                        </p>

                        <button onClick={() => showPage(Page.BalloonPop)} className="text-white text-sm mt-4 opacity-80 hover:opacity-100 underline focus:outline-none">
                            Jawaab nahi pata? Yahan click karo!
                        </button>
                    </>
                ) : (
                    <div className="mt-3 h-auto py-10">
                        <p className="font-cursive text-5xl text-yellow-300" style={{ textShadow: '0 0 10px var(--gold)' }}>
                            {confirmationText}
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default QuestionPage;
