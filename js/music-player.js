document.addEventListener('DOMContentLoaded', function() {
    // Create and append music player elements
    const musicPlayerHTML = `
        <div id="music-player-container">
            <!-- Floating Music Button -->
            <div class="music-control">
                <button id="musicToggle" class="btn btn-danger rounded-circle">
                    <i class="fas fa-music"></i>
                </button>
            </div>
            
            <!-- Audio Elements -->
            <audio id="song1">
                <source src="MUSIC/JOLLIBEE_BIDA_ANG_SAYA_LYRICS___BEE_DANCE_____Jollibee_Dance_____Jollibee_Song__(256k).mp3" type="audio/mp3">
            </audio>
            <audio id="song2">
                <source src="MUSIC/JOLLY_JOLLY_LYRICS___JOLLIBEE_SONG___Jollibee_dance___Dancing_Jollibee___Singing_Jollibee(256k).mp3" type="audio/mp3">
            </audio>
            <audio id="song3">
                <source src="MUSIC/JOLLIBEE I LOVE YOU SABADO LYRICS ( Bigger Lyrics on Screen ) Jollibee Song and Dance.mp3" type="audio/mp3">
            </audio>
            <audio id="song4">
                <source src="MUSIC/IBA ANG SARAP SA JOLLIBEE LYRICS ( Jollibee Song  Jollibee Dance ) ( Dancing Jollibee ).mp3" type="audio/mp3">
            </audio>
        </div>
    `;
    document.body.insertAdjacentHTML('afterbegin', musicPlayerHTML);

    // Music player functionality
    const musicToggle = document.getElementById('musicToggle');
    const songs = [
        document.getElementById('song1'),
        document.getElementById('song2'),
        document.getElementById('song3'),
        document.getElementById('song4')
    ];
    let isPlaying = false;
    let currentSong = 0;

    // Function to stop all songs
    function stopAllSongs() {
        songs.forEach(song => {
            song.pause();
            song.currentTime = 0;
        });
    }

    // Function to play next song
    function playNextSong() {
        stopAllSongs();
        currentSong = (currentSong + 1) % songs.length;
        songs[currentSong].play();
    }

    // Add ended event listeners to all songs
    songs.forEach(song => {
        song.addEventListener('ended', playNextSong);
    });

    // Toggle music button click handler
    musicToggle.addEventListener('click', function() {
        if (isPlaying) {
            stopAllSongs();
            musicToggle.classList.remove('playing');
            musicToggle.innerHTML = '<i class="fas fa-music"></i>';
        } else {
            stopAllSongs();
            songs[currentSong].play();
            musicToggle.classList.add('playing');
            musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
        }
        isPlaying = !isPlaying;
    });
});