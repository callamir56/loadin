// Function for getting random number between 1 and 3 for song choose

function getRandomSongNumber() {
    return random = Math.floor(Math.random() * 3) + 1;
  }
// Function for getting random number between 1 and 3 for song choose

// Function for setting a random song
  function setNewSong() {
  if (random == 1) {
    document.getElementById("loading").src = "song/song1.mp3";
    songname.innerHTML = "Asketa & Natan Chaim - More [NCS Release]";
  }
  else if (random == 2) {
    document.getElementById("loading").src = "song/song2.mp3";
    songname.innerHTML = "Akacia - Electric [NCS Release]";
  }
  else if (random == 3) {
    document.getElementById("loading").src = "song/song3.mp3";
    songname.innerHTML = "Wiguez & Vizzen - Running Wild [NCS Release]";
  }

  }
// Function for setting a random song

// Function for random song select on page loaded
document.addEventListener("DOMContentLoaded", function () {
    // Volání funkcí pro výběr a nastavení náhodné písně
    var random = getRandomSongNumber();
    setNewSong(random);
  });
// Function for random song select page loaded

// Function for lower or higher up sound in background, its working function in script but its not noted in text//
var play = false;
var vid = document.getElementById("loading");
vid.volume = 0.2;
window.addEventListener('keyup', function(e) {
    if (e.which == 38) { // ArrowDOWN
        vid.volume = Math.min(vid.volume + 0.025, 1);
    } else if (e.which == 40) { // ArrowUP
        vid.volume = Math.max(vid.volume - 0.025, 0);
    };
});
// Function for lower or higher up sound in background, its working function in script but its not noted in text//

var mutetext = document.getElementById("text");
var songname = document.getElementById("songname");

window.addEventListener("keyup", function(event) {
    if (event.which == 37) { // ArrowLEFT
        if (document.getElementById("loading").src.endsWith("song2.mp3")) {
            document.getElementById("loading").src = "song/song1.mp3";
            songname.innerHTML = "Asketa & Natan Chaim - More [NCS Release]";

        } else if (document.getElementById("loading").src.endsWith("song1.mp3")) {
            document.getElementById("loading").src = "song/song3.mp3";
            songname.innerHTML = "Wiguez & Vizzen Ft. Maestro Chives - Running Wild (EH!DE Remix) [NCS Release]";

        } else if (document.getElementById("loading").src.endsWith("song3.mp3")) {
            document.getElementById("loading").src = "song/song2.mp3";
            songname.innerHTML = "Akacia - Electric [NCS Release]";
        }
        document.getElementById("loading").play();
        mutetext.innerHTML = "MUTE";
    }

    if (event.which == 39) { // ArrowRIGHT
        if (document.getElementById("loading").src.endsWith("song2.mp3")) {
            document.getElementById("loading").src = "song/song3.mp3";
            songname.innerHTML = "Wiguez & Vizzen Ft. Maestro Chives - Running Wild (EH!DE Remix) [NCS Release]";

        } else if (document.getElementById("loading").src.endsWith("song3.mp3")) {
            document.getElementById("loading").src = "song/song1.mp3";
            songname.innerHTML = "Asketa & Natan Chaim - More [NCS Release]";

        } else if (document.getElementById("loading").src.endsWith("song1.mp3")) {
            document.getElementById("loading").src = "song/song2.mp3";
            songname.innerHTML = "Akacia - Electric [NCS Release]";

        }
        document.getElementById("loading").play();
        mutetext.innerHTML = "MUTE";
    }
    
});


// Function for pause and play music in background//
var audio = document.querySelector('audio');

if (audio) {

    window.addEventListener('keydown', function(event) {

        var key = event.which || event.keyCode;
        var x = document.getElementById("text").innerText;
        var y = document.getElementById("text");

        if (key === 32 && x == "MUTE") { // spacebar

            event.preventDefault();

            audio.paused ? audio.play() : audio.pause();
            y.innerHTML = "UNMUTE";

        } else if (key === 32 && x == "UNMUTE") {

            event.preventDefault();

            audio.paused ? audio.play() : audio.pause();
            y.innerHTML = "MUTE";
        }
    });
}
// Function for pause and play music in background//

//SHADED-TEXT - Function for switching words in loading animation

var shadedText = document.querySelector('.shaded-text');
var texts = ["JOINING SERVER", "PREPARING ASSETS", "ESTABLISHING CONNECTION"];
var currentText = 0;

setInterval(function() {
currentText = (currentText + 1) % texts.length;
shadedText.classList.remove('fade-out');
void shadedText.offsetWidth;
shadedText.classList.add('fade-out');
setTimeout(function() {
shadedText.textContent = texts[currentText];
}, 1000);
}, 4000);
//SHADED-TEXT - Function for switching words in loading animation

//PLACEHOLDER - Function for getting handoverdata from lua script
window.addEventListener('DOMContentLoaded', () => {
  // a thing to note is the use of innerText, not innerHTML: names are user input and could contain bad HTML!
  document.querySelector('#namePlaceholder > span').innerText = window.nuiHandoverData.name;
});
//PLACEHOLDER - Function for getting handoverdata from lua scrip

//RANDOMPHRASES - Phrases generated after your steamname
(function welcometext() {
    var welcomes = ['Begin your exciting new adventure.', 'Discover the wonders of your new city.', 'Open the door to a brand-new chapter.', 'Step into a world of new possibilities.', 'Embrace your fresh beginning.', ];
    var randomWelcome = Math.floor(Math.random() * welcomes.length);
    document.getElementById('welcomeDisplay').innerHTML = welcomes[randomWelcome];
  })();
//RANDOMPHRASES - Phrases generated after your steamname

//BACKGROUND VIDEO - Looks for the background video and plays the first file that works
(function backgroundVideo() {
    var video = document.getElementById('bgvideo');
    if (!video) return;

    // Checked in this order. .webm first, because FiveM plays it reliably.
    var candidates = [
        'video/bgvideo.webm',
        'video/bgvideo.mp4',
        'bgvideo.webm',
        'bgvideo.mp4'
    ];
    var WAIT = 4000; // ms without any answer before the next file is tried
    var index = -1;
    var playing = false;
    var timer = null;
    var report = [];

    function describeError() {
        var e = video.error;
        if (!e) return 'unknown error';
        var kinds = { 1: 'aborted', 2: 'could not be read', 3: 'found, but could not be decoded (unsupported codec)', 4: 'file not found' };
        var kind = kinds[e.code] || 'error ' + e.code;
        // Chromium reports a file it can open but not play as a demuxer/decoder error
        if (e.code === 4 && /DEMUXER|DECODE/i.test(e.message || '')) kind = 'found, but its format/codec is not supported here';
        return kind + (e.message ? ' [' + e.message + ']' : '');
    }

    function wait() {
        clearTimeout(timer);
        timer = setTimeout(function () { fail('no answer'); }, WAIT);
    }

    function fail(reason) {
        report.push(candidates[index] + ' -> ' + reason);
        next();
    }

    function next() {
        clearTimeout(timer);
        playing = false;
        index++;
        if (index >= candidates.length) {
            video.removeAttribute('src');
            video.load();
            var mp4 = video.canPlayType('video/mp4; codecs="avc1.42E01E"') ? 'yes' : 'NO';
            var webm = video.canPlayType('video/webm; codecs="vp9"') || video.canPlayType('video/webm; codecs="vp8"') ? 'yes' : 'NO';
            console.warn('[bd_loadingscreen] Background video could not be played.\n  ' + report.join('\n  ') +
                '\n  This client can play: mp4/H.264 = ' + mp4 + ', webm/VP8-VP9 = ' + webm +
                '\n  Fix: convert the video to .webm (VP8 or VP9) and save it as video/bgvideo.webm');
            return;
        }
        video.src = candidates[index];
        video.load();
        wait();
    }

    video.addEventListener('error', function () {
        if (index < candidates.length) fail(describeError());
    });
    video.addEventListener('progress', function () {
        if (!playing && index < candidates.length) wait();
    });
    video.addEventListener('loadedmetadata', function () {
        // An mp4 whose picture codec is not supported can still "load" with sound only
        if (!video.videoWidth) fail('found, but the picture could not be decoded (unsupported codec)');
    });
    video.addEventListener('loadeddata', function () {
        if (!video.videoWidth) return;
        playing = true;
        clearTimeout(timer);
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
    });

    next();
})();
//BACKGROUND VIDEO - Looks for the background video and plays the first file that works
