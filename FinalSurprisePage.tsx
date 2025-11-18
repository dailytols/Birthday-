import React, { useState, useEffect, useRef } from 'react';
import HeartsContainer from './HeartsContainer';

const letterText = `My Dearest Maham,

Happy Birthday! 🎉 Aaj ka din bahut special hai, kyunki yeh tumhara din hai. Main bas yeh kehna chahta hoon ki tum meri life mein kitni important ho.

Tumhari smile, tumhari baatein, aur tumhara saath... sab kuch mere liye ek blessing hai. Tumhare jaisa pure-hearted insaan maine kabhi nahi dekha. ❤️

Har din main God ka thank you karta hoon ki tum meri life mein aayi. Tumhari presence hi sab kuch behtar bana deti hai.

I hope tumhara yeh birthday aur aane waala saal khushiyon se bhara ho. Tum woh sab kuch deserve karti ho jo tumhara dil chahta hai.

Always remember, main hamesha tumhare saath hoon, no matter what.

Lots and lots of love,

~ Your Forever`;

const FinalSurprisePage: React.FC = () => {
    const [typedText, setTypedText] = useState('');
    const [showButton, setShowButton] = useState(false);
    const [showCursor, setShowCursor] = useState(true);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let i = 0;
        const typingSpeed = 40;

        const typeLetter = () => {
            if (i < letterText.length) {
                setTypedText(letterText.slice(0, i + 1));
                i++;
                if (contentRef.current) {
                    contentRef.current.scrollTop = contentRef.current.scrollHeight;
                }
                setTimeout(typeLetter, typingSpeed);
            } else {
                setShowCursor(false);
                setTimeout(() => {
                    setShowButton(true);
                }, 500);
            }
        };

        typeLetter();

    }, []);

    return (
        <section className="page active bg-gradient-pink-lavender text-white text-center z-20">
            <HeartsContainer emoji="💖" />
            <div className="relative z-10 bg-black bg-opacity-20 p-8 rounded-2xl shadow-2xl backdrop-blur-sm max-w-xl w-full mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-6 text-center">Ek Chota Sa Letter... 💌</h2>

                <div className="notepad-view h-[60vh] md:h-[70vh] max-h-[600px]">
                    <div ref={contentRef} className="h-full overflow-y-auto hide-scrollbar">
                        <span style={{ whiteSpace: 'pre-wrap' }}>{typedText}</span>
                        {showCursor && <span className="typing-cursor"></span>}
                    </div>
                </div>
                <button
                    onClick={() => window.location.reload()}
                    className={`btn-surprise mt-6 transition-all duration-500 ${showButton ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                    disabled={!showButton}
                >
                    Start Over ❤️
                </button>
            </div>
        </section>
    );
};

export default FinalSurprisePage;