/* =========================================================
   CONFIGURACIÓN
========================================================= */

const photos = [
    "assets/fotos/foto01.jpeg",
    "assets/fotos/foto02.jpeg",
    "assets/fotos/foto03.jpeg",
    "assets/fotos/foto04.jpeg",
    "assets/fotos/foto05.jpeg",
    "assets/fotos/foto06.jpeg",
    "assets/fotos/foto07.jpeg",
    "assets/fotos/foto08.jpeg",
    "assets/fotos/foto09.jpeg",
    "assets/fotos/foto10.jpeg",
    "assets/fotos/foto11.jpeg",
    "assets/fotos/foto12.jpeg",
    "assets/fotos/foto13.jpeg",
    "assets/fotos/foto14.jpeg",
    "assets/fotos/foto15.jpeg",
    "assets/fotos/foto16.jpeg"
];


/*
    Aquí colocaremos las 7 canciones.

    Por ahora puedes cambiar solamente:
    - title
    - artist
    - src
    - cover

    Las imágenes de portada son opcionales.
*/

const songs = [

    {
        title: "Jósean Log - Beso ",
        artist: "Jósean Log",
        src: "assets/musica/cancion01.mp3",
        cover: "assets/fotos/foto01.jpeg"
    },

    {
        title: "Bruno Mars - Risk It All",
        artist: "Bruno Mars",
        src: "assets/musica/cancion02.mp3",
        cover: "assets/fotos/foto02.jpeg"
    },

    {
        title: "Baby I'm Yours",
        artist: "Official Arctic Monkeys",
        src: "assets/musica/cancion03.mp3",
        cover: "assets/fotos/foto03.jpeg"
    },

    {
        title: "I Wanna Be Yours",
        artist: "Official Arctic Monkeys",
        src: "assets/musica/cancion04.mp3",
        cover: "assets/fotos/foto04.jpeg"
    },

    {
        title: "Ricardo Montaner - Bésame",
        artist: "Ricardo Montaner",
        src: "assets/musica/cancion05.mp3",
        cover: "assets/fotos/foto05.jpeg"
    },

    {
        title: "Made In Japan",
        artist: "Buck Owens",
        src: "assets/musica/cancion06.mp3",
        cover: "assets/fotos/foto6.jpeg"
    },

];


/* =========================================================
   ELEMENTOS
========================================================= */

const welcomeScreen =
    document.getElementById("welcomeScreen");

const startButton =
    document.getElementById("startButton");

const experience =
    document.getElementById("experience");

const photoGallery =
    document.getElementById("photoGallery");

const playlist =
    document.getElementById("playlist");

const audioPlayer =
    document.getElementById("audioPlayer");

const playButton =
    document.getElementById("playButton");

const previousButton =
    document.getElementById("previousButton");

const nextButton =
    document.getElementById("nextButton");

const progress =
    document.getElementById("progress");

const progressBar =
    document.querySelector(".progress-bar");

const currentTimeElement =
    document.getElementById("currentTime");

const durationElement =
    document.getElementById("duration");

const trackTitle =
    document.getElementById("trackTitle");

const trackArtist =
    document.getElementById("trackArtist");

const albumArt =
    document.getElementById("albumArt");

const particlesContainer =
    document.getElementById("particles");


/* =========================================================
   ESTADO DEL REPRODUCTOR
========================================================= */

let currentSongIndex = 0;


/* =========================================================
   INICIALIZACIÓN
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    createParticles();

    createPhotoGallery();

    createPlaylist();

    loadSong(0);

    setupScrollAnimations();

});


/* =========================================================
   PANTALLA DE INICIO
========================================================= */

startButton.addEventListener("click", () => {

    welcomeScreen.classList.add("hidden");

    document.body.classList.add("started");

    setTimeout(() => {

        document
            .querySelector(".hero")
            ?.scrollIntoView({
                behavior: "smooth"
            });

    }, 700);

});


/* =========================================================
   PARTÍCULAS
========================================================= */

function createParticles() {

    const totalParticles =
        window.innerWidth <= 650 ? 18 : 32;

    for (let i = 0; i < totalParticles; i++) {

        const particle =
            document.createElement("span");

        particle.className = "particle";

        const size =
            Math.random() * 4 + 2;

        const left =
            Math.random() * 100;

        const duration =
            Math.random() * 12 + 10;

        const delay =
            Math.random() * 12;

        const drift =
            (Math.random() - 0.5) * 180;

        particle.style.width =
            `${size}px`;

        particle.style.height =
            `${size}px`;

        particle.style.left =
            `${left}%`;

        particle.style.animationDuration =
            `${duration}s`;

        particle.style.animationDelay =
            `${delay}s`;

        particle.style.setProperty(
            "--drift",
            `${drift}px`
        );

        particlesContainer.appendChild(
            particle
        );

    }

}


/* =========================================================
   GALERÍA DE FOTOS
========================================================= */

function createPhotoGallery() {

    photoGallery.innerHTML = "";

    photos.forEach((photo, index) => {

        const card =
            document.createElement("div");

        card.className = "photo-card";

        card.dataset.index =
            index;

        card.innerHTML = `

            <span class="photo-number">
                ${String(index + 1).padStart(2, "0")}
            </span>

            <img
                src="${photo}"
                alt="Recuerdo ${index + 1}"
                loading="lazy"
            >

        `;

        photoGallery.appendChild(card);

    });

}


/* =========================================================
   PLAYLIST
========================================================= */

function createPlaylist() {

    playlist.innerHTML = "";

    songs.forEach((song, index) => {

        const songElement =
            document.createElement("div");

        songElement.className = "song";

        songElement.dataset.index =
            index;

        songElement.innerHTML = `

            <span class="song-number">
                ${String(index + 1).padStart(2, "0")}
            </span>

            <div class="song-info">

                <div class="song-title">
                    ${song.title}
                </div>

                <div class="song-artist">
                    ${song.artist}
                </div>

            </div>

            <span class="song-duration">
                --
            </span>

        `;

        songElement.addEventListener(
            "click",
            () => {

                loadSong(index);

                playCurrentSong();

            }
        );

        playlist.appendChild(
            songElement
        );

    });

}


/* =========================================================
   CARGAR CANCIÓN
========================================================= */

function loadSong(index) {

    if (
        index < 0 ||
        index >= songs.length
    ) {
        return;
    }

    currentSongIndex =
        index;

    const song =
        songs[currentSongIndex];


    /* Cambiar audio */

    audioPlayer.src =
        song.src;

    audioPlayer.load();


    /* Cambiar información */

    trackTitle.textContent =
        song.title;

    trackArtist.textContent =
        song.artist;


    /* Cambiar portada */

    if (song.cover) {

        albumArt.innerHTML = `
            <img
                src="${song.cover}"
                alt="${song.title}"
            >
        `;

    } else {

        albumArt.innerHTML = `
            <div class="album-placeholder">
                ♪
            </div>
        `;

    }


    updatePlaylist();


    resetProgress();

}


/* =========================================================
   REPRODUCIR
========================================================= */

function playCurrentSong() {

    const playPromise =
        audioPlayer.play();

    if (playPromise !== undefined) {

        playPromise
            .then(() => {

                updatePlayButton(true);

            })
            .catch(error => {

                console.warn(
                    "El navegador bloqueó la reproducción:",
                    error
                );

                updatePlayButton(false);

            });

    }

}


/* =========================================================
   PAUSAR
========================================================= */

function pauseCurrentSong() {

    audioPlayer.pause();

    updatePlayButton(false);

}


/* =========================================================
   BOTÓN PLAY / PAUSE
========================================================= */

playButton.addEventListener(
    "click",
    () => {

        if (audioPlayer.paused) {

            playCurrentSong();

        } else {

            pauseCurrentSong();

        }

    }
);


/* =========================================================
   ESTADO DEL BOTÓN
========================================================= */

function updatePlayButton(isPlaying) {

    playButton.textContent =
        isPlaying ? "Ⅱ" : "▶";

    playButton.setAttribute(
        "aria-label",
        isPlaying
            ? "Pausar"
            : "Reproducir"
    );

}


/* =========================================================
   CANCIÓN ANTERIOR
========================================================= */

previousButton.addEventListener(
    "click",
    () => {

        currentSongIndex--;

        if (currentSongIndex < 0) {

            currentSongIndex =
                songs.length - 1;

        }

        loadSong(
            currentSongIndex
        );

        playCurrentSong();

    }
);


/* =========================================================
   CANCIÓN SIGUIENTE
========================================================= */

nextButton.addEventListener(
    "click",
    () => {

        currentSongIndex++;

        if (
            currentSongIndex >=
            songs.length
        ) {

            currentSongIndex = 0;

        }

        loadSong(
            currentSongIndex
        );

        playCurrentSong();

    }
);


/* =========================================================
   CUANDO TERMINA UNA CANCIÓN
========================================================= */

audioPlayer.addEventListener(
    "ended",
    () => {

        /*
            Importante:
            NO hacemos autoplay de la siguiente.

            Como Sebastián pidió que Camila
            seleccione cada canción, al terminar
            simplemente dejamos el reproductor
            pausado.
        */

        updatePlayButton(false);

    }
);


/* =========================================================
   TIEMPO / PROGRESO
========================================================= */

audioPlayer.addEventListener(
    "timeupdate",
    () => {

        if (!audioPlayer.duration) {
            return;
        }

        const percentage =
            (
                audioPlayer.currentTime /
                audioPlayer.duration
            ) * 100;

        progress.style.width =
            `${percentage}%`;

        currentTimeElement.textContent =
            formatTime(
                audioPlayer.currentTime
            );

    }
);


/* =========================================================
   DURACIÓN
========================================================= */

audioPlayer.addEventListener(
    "loadedmetadata",
    () => {

        durationElement.textContent =
            formatTime(
                audioPlayer.duration
            );

        updateSongDuration(
            currentSongIndex,
            audioPlayer.duration
        );

    }
);


/* =========================================================
   CLICK EN BARRA DE PROGRESO
========================================================= */

progressBar.addEventListener(
    "click",
    event => {

        if (!audioPlayer.duration) {
            return;
        }

        const rect =
            progressBar.getBoundingClientRect();

        const clickPosition =
            event.clientX - rect.left;

        const percentage =
            clickPosition / rect.width;

        audioPlayer.currentTime =
            percentage *
            audioPlayer.duration;

    }
);


/* =========================================================
   FORMATO DE TIEMPO
========================================================= */

function formatTime(seconds) {

    if (
        !seconds ||
        isNaN(seconds)
    ) {
        return "0:00";
    }

    const minutes =
        Math.floor(seconds / 60);

    const remainingSeconds =
        Math.floor(seconds % 60);

    return `${minutes}:${String(
        remainingSeconds
    ).padStart(2, "0")}`;

}


/* =========================================================
   DURACIÓN EN PLAYLIST
========================================================= */

function updateSongDuration(
    index,
    duration
) {

    const songElements =
        document.querySelectorAll(".song");

    const element =
        songElements[index];

    if (!element) {
        return;
    }

    const durationElement =
        element.querySelector(
            ".song-duration"
        );

    durationElement.textContent =
        formatTime(duration);

}


/* =========================================================
   ACTUALIZAR PLAYLIST
========================================================= */

function updatePlaylist() {

    const songElements =
        document.querySelectorAll(".song");

    songElements.forEach(
        (element, index) => {

            element.classList.toggle(
                "active",
                index ===
                currentSongIndex
            );

        }
    );

}


/* =========================================================
   RESET DEL PROGRESO
========================================================= */

function resetProgress() {

    progress.style.width =
        "0%";

    currentTimeElement.textContent =
        "0:00";

    durationElement.textContent =
        "0:00";

}


/* =========================================================
   ANIMACIONES AL HACER SCROLL
========================================================= */

function setupScrollAnimations() {

    const elements =
        document.querySelectorAll(
            ".photo-card"
        );

    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target
                            .classList.add(
                                "visible"
                            );

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    elements.forEach(
        element => {

            observer.observe(
                element
            );

        }
    );

}


/* =========================================================
   PREVENIR ERRORES DE IMAGEN
========================================================= */

document.addEventListener(
    "error",
    event => {

        if (
            event.target.tagName ===
            "IMG"
        ) {

            event.target.style.display =
                "none";

        }

    },
    true
);


/* =========================================================
   VISIBILIDAD DE LA EXPERIENCIA
========================================================= */

experience.style.opacity =
    "1";