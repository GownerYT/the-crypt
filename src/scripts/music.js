import music from "../assets/music.mp3"

const audio = new Audio(music);

audio.loop = true;
audio.volume = 1;

export function playMusic() {
    audio.play().catch(error => {
        console.log("No se pudo reproducir la música:", error);
    });
}

export function stopMusic() {
    audio.pause();
}

export function toggleMusic() {
    if (audio.paused) {
        playMusic();
    } else {
        stopMusic();
    }
}