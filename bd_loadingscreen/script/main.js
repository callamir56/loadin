var songs = (window.Config && Array.isArray(Config.songs)) ? Config.songs.filter(function (s) { return s && s.file; }) : [];
var currentSong = 0;
var vid = document.getElementById("loading");
var songname = document.getElementById("songname");
var mutetext = document.getElementById("text");

function setSong(index) {
    if (!songs.length) {
        songname.textContent = "";
        return;
    }
    currentSong = (index + songs.length) % songs.length;
    vid.src = "song/" + songs[currentSong].file;
    songname.textContent = songs[currentSong].name || songs[currentSong].file;
}

setSong(Math.floor(Math.random() * songs.length));
vid.volume = 0.2;

window.addEventListener('keyup', function(e) {
    if (e.which == 38) {
        vid.volume = Math.min(vid.volume + 0.025, 1);
    } else if (e.which == 40) {
        vid.volume = Math.max(vid.volume - 0.025, 0);
    };
});

window.addEventListener("keyup", function(event) {
    if (!songs.length) return;

    if (event.which == 37) {
        setSong(currentSong - 1);
    } else if (event.which == 39) {
        setSong(currentSong + 1);
    } else {
        return;
    }
    var playing = vid.play();
    if (playing && playing.catch) playing.catch(function () {});
    mutetext.innerHTML = "MUTE";
});

window.addEventListener('keydown', function(event) {
    var key = event.which || event.keyCode;
    if (key !== 32) return;

    event.preventDefault();
    if (vid.paused) {
        var playing = vid.play();
        if (playing && playing.catch) playing.catch(function () {});
        mutetext.innerHTML = "MUTE";
    } else {
        vid.pause();
        mutetext.innerHTML = "UNMUTE";
    }
});

var shadedText = document.querySelector('.shaded-text');
var texts = ["JOINING SERVER", "LOADING ASSETS", "CONNECTING"];
var currentText = 0;

function nextText() {
    currentText = (currentText + 1) % texts.length;
    shadedText.textContent = texts[currentText];
}

(function swapLoop() {
    var ROUND = 5000, SWAP_AT = 3000;
    var fade = shadedText.getAnimations ? shadedText.getAnimations()[0] : null;

    function elapsed() {
        return fade && fade.currentTime ? fade.currentTime % ROUND : 0;
    }

    if (!fade) {
        setTimeout(function() { nextText(); setInterval(nextText, ROUND); }, SWAP_AT);
        return;
    }

    function schedule() {
        var now = elapsed();
        var wait = now < SWAP_AT - 50 ? SWAP_AT - now : ROUND + SWAP_AT - now;
        setTimeout(function() {
            var at = elapsed();
            if (at > 2100 && at < 3900) nextText();
            schedule();
        }, wait);
    }
    schedule();
})();

function fitShadedText() {
    var probe = shadedText.cloneNode(false);
    probe.style.cssText = 'position:absolute;visibility:hidden;min-width:0;animation:none;';
    shadedText.parentNode.appendChild(probe);
    var widest = 0;
    texts.forEach(function(text) {
        probe.textContent = text;
        widest = Math.max(widest, probe.getBoundingClientRect().width);
    });
    shadedText.parentNode.removeChild(probe);
    shadedText.style.minWidth = Math.ceil(widest) + 'px';
}
fitShadedText();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitShadedText);

(function backgroundVideo() {
    var video = document.getElementById('bgvideo');
    if (!video) return;

    var candidates = [
        'video/bgvideo.webm',
        'video/bgvideo.mp4',
        'bgvideo.webm',
        'bgvideo.mp4'
    ];
    var WAIT = 4000;
    var index = -1;
    var playing = false;
    var timer = null;
    var report = [];

    function describeError() {
        var e = video.error;
        if (!e) return 'unknown error';
        var kinds = { 1: 'aborted', 2: 'could not be read', 3: 'found, but could not be decoded (unsupported codec)', 4: 'file not found' };
        var kind = kinds[e.code] || 'error ' + e.code;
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
