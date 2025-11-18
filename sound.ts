
const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();

// Function to resume audio context on user interaction, required by modern browsers.
const resumeAudioContext = () => {
    if (audioContext && audioContext.state === 'suspended') {
        audioContext.resume();
    }
};

// Add event listeners for the first user interaction to enable audio.
document.addEventListener('click', resumeAudioContext, { once: true });
document.addEventListener('touchstart', resumeAudioContext, { once: true });


/**
 * Plays a short, subtle click sound.
 */
export const playClickSound = () => {
    if (!audioContext) return;
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.2);

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
};

/**
 * Plays a soft "swoosh" sound for page transitions.
 */
export const playTransitionSound = () => {
    if (!audioContext) return;
    const bufferSize = audioContext.sampleRate * 0.2;
    const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
    const output = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
    }

    const noiseSource = audioContext.createBufferSource();
    noiseSource.buffer = buffer;

    const gainNode = audioContext.createGain();
    gainNode.gain.setValueAtTime(0, audioContext.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.05, audioContext.currentTime + 0.03);
    gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.2);

    noiseSource.connect(gainNode);
    gainNode.connect(audioContext.destination);
    noiseSource.start();
    noiseSource.stop(audioContext.currentTime + 0.2);
};

/**
 * Plays a playful, bright confirmation arpeggio.
 */
export const playSuccessSound = () => {
    if (!audioContext) return;
    const notes = [880.00, 1108.73, 1318.51]; // A5, C#6, E6
    const now = audioContext.currentTime;

    notes.forEach((note, i) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(note, now + i * 0.1);
        gainNode.gain.setValueAtTime(0.2, now + i * 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.1 + 0.2);

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.start(now + i * 0.1);
        oscillator.stop(now + i * 0.1 + 0.2);
    });
};
