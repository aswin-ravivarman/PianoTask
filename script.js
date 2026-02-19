const audioContext = new (window.AudioContext || window.webkitAudioContext)();
const piano = document.getElementById("piano");


const TOTAL_KEYS = 20;
const whiteKeyWidth = 70;
const pattern = [1, 1, 0, 1, 1, 1, 0]; 
const keyboardMap = [
    "A","S","D","F","G","H","J","K","L","C",
    "Q","W","E","R","T","Y","U","I","O","P"
];

const C4 = 261.63;

function getFrequency(semitonesFromC4) {
    return C4 * Math.pow(2, semitonesFromC4 / 12);
}


function playSound(freq) {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.type = "triangle";

    const now = audioContext.currentTime;

    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(1, now + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 1);

    oscillator.frequency.value = freq;
    oscillator.start(now);
    oscillator.stop(now + 1);
}

let whiteIndex = 0;
let semitoneCounter = 0;
let createdKeys = 0;

while (createdKeys < TOTAL_KEYS) {

    const whiteKey = document.createElement("div");
    whiteKey.classList.add("key", "white");

    const whiteFreq = getFrequency(semitoneCounter);
    whiteKey.dataset.freq = whiteFreq;
    whiteKey.dataset.key = keyboardMap[createdKeys];
    whiteKey.innerText = keyboardMap[createdKeys];

    whiteKey.addEventListener("mousedown", () => {
        whiteKey.classList.add("pressed");
        playSound(whiteFreq);
    });

    whiteKey.addEventListener("mouseup", () => {
        whiteKey.classList.remove("pressed");
    });

    piano.appendChild(whiteKey);

    createdKeys++;
    semitoneCounter++;

    if (createdKeys >= TOTAL_KEYS) break;

    if (pattern[whiteIndex % 7] === 1) {

        const blackKey = document.createElement("div");
        blackKey.classList.add("key", "black");

        const blackFreq = getFrequency(semitoneCounter);
        blackKey.dataset.freq = blackFreq;
        blackKey.dataset.key = keyboardMap[createdKeys];
        blackKey.innerText = keyboardMap[createdKeys];

        blackKey.style.left =
            (whiteIndex + 1) * whiteKeyWidth - 22 + "px";

        blackKey.addEventListener("mousedown", () => {
            blackKey.classList.add("pressed");
            playSound(blackFreq);
        });

        blackKey.addEventListener("mouseup", () => {
            blackKey.classList.remove("pressed");
        });

        piano.appendChild(blackKey);

        createdKeys++;
        semitoneCounter++;
    }

    whiteIndex++;
}


document.addEventListener("keydown", (e) => {
    const key = e.key.toUpperCase();
    const element = document.querySelector(`[data-key="${key}"]`);

    if (element) {
        element.classList.add("pressed");
        playSound(parseFloat(element.dataset.freq));
    }
});

document.addEventListener("keyup", (e) => {
    const key = e.key.toUpperCase();
    const element = document.querySelector(`[data-key="${key}"]`);

    if (element) {
        element.classList.remove("pressed");
    }
});
