import React, { useState } from 'react';
import { Page } from '../types';
import { SECRET_CODE } from '../constants';
import HeartsContainer from './HeartsContainer';

interface PasswordPageProps {
    showPage: (page: Page) => void;
}

const PasswordPage: React.FC<PasswordPageProps> = ({ showPage }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isShaking, setIsShaking] = useState(false);
    const [isUnlocked, setIsUnlocked] = useState(false);

    const handleUnlock = () => {
        if (isUnlocked) return;

        if (password === SECRET_CODE) {
            setError('');
            setIsUnlocked(true);
            setTimeout(() => {
                showPage(Page.Welcome);
            }, 1500);
        } else {
            setError('Galat code, Maharani! Try again.');
            setPassword('');
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 500);
        }
    };

    return (
        <section className="page active bg-gradient-pink-lavender text-white text-center z-20">
            <HeartsContainer />
            <div className="relative z-10 bg-black bg-opacity-20 p-8 rounded-2xl shadow-2xl backdrop-blur-sm max-w-sm w-full">
                <h2 className="font-heading text-5xl md:text-6xl text-white mb-6" style={{ textShadow: '0 0 10px #FFC1CC' }}>Hello Maharani!</h2>
                
                {isUnlocked ? (
                    <div className="flex flex-col items-center justify-center py-8 min-h-[236px]">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-16 h-16 text-green-300 zoom-in-out" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                        </svg>
                        <p className="mt-4 text-lg md:text-xl text-green-300 font-semibold text-center">
                            Correct! Unlocking your surprise...
                        </p>
                    </div>
                ) : (
                    <>
                        <p className="text-lg md:text-xl font-light mb-6">Secret Code daal kar Birthday Surprise unlock kijiye 💌</p>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Code daalo"
                            className={`input-secret text-center w-full max-w-xs px-4 py-3 rounded-full text-lg shadow-inner mb-4 ${isShaking ? 'shake' : ''}`}
                            onKeyDown={(e) => e.key === 'Enter' && handleUnlock()}
                        />
                        <button onClick={handleUnlock} className="btn-surprise">Unlock</button>
                        <p className="mt-3 h-6 text-red-300">{error}</p>
                        <button onClick={() => showPage(Page.Game)} className="text-white text-sm mt-4 opacity-80 hover:opacity-100 underline focus:outline-none">
                            Code nahi pata? Code paane ke liye game khelo!
                        </button>
                    </>
                )}
            </div>
        </section>
    );
};

export default PasswordPage;