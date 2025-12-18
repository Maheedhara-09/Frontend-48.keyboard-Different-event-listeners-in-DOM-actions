const AudioContext = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioContext();

const noteFrequencies = {
    sa: 261.63,
    re: 293.66,
    ga: 329.63,
    ma: 349.23,
    pa: 392.00,
    dha: 440.00,
    ni: 493.88,
    sa2: 523.25
};
function playTone(frequency, duration = 300) {
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.type = 'sine'; // waveform
    oscillator.frequency.value = frequency;

    gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration / 1000);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + duration / 1000);
}
function pressKey(keyElement) {
    keyElement.classList.add('active');
    setTimeout(() => keyElement.classList.remove('active'), 150);
}
const keys = document.querySelectorAll('.key');
keys.forEach(key => {
    key.addEventListener('click', () => {
        const note = key.id;
        playTone(noteFrequencies[note]);
        pressKey(key);
    });
});