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

function whenHidden(element, hiddenFrom, hiddenTo, action) {
    var style = getComputedStyle(element);
    var round = parseFloat(style.animationDuration) * 1000;
    var delay = parseFloat(style.animationDelay) * 1000;
    if (!(round > 0)) return;

    var fade = element.getAnimations ? element.getAnimations()[0] : null;
    var started = performance.now();
    var target = round * (hiddenFrom + hiddenTo) / 2;

    function position() {
        var time = fade && typeof fade.currentTime === 'number' ? fade.currentTime : performance.now() - started;
        time -= delay;
        return time < 0 ? time : time % round;
    }

    (function schedule() {
        var now = position();
        var wait = now < target - 50 ? target - now : round + target - now;
        setTimeout(function() {
            var at = position() / round;
            if (at > hiddenFrom && at < hiddenTo) action();
            schedule();
        }, wait);
    })();
}

whenHidden(shadedText, 0.42, 0.78, nextText);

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

(function staffTeam() {
    var box = document.querySelector('.scroll-box');
    var staff = (window.Config && Array.isArray(Config.staff)) ? Config.staff : [];
    if (!box) return;
    var rows = 0;

    staff.forEach(function(entry) {
        if (!entry) return;
        var members = (Array.isArray(entry.names) ? entry.names : [entry.names]).map(function(member) {
            var custom = member && typeof member === 'object';
            return { name: custom ? member.name : member, image: (custom && member.image) || entry.image };
        }).filter(function(member) { return member.name; });
        if (!members.length) return;

        var delay = (rows++ * 0.45) + 's';
        var current = 0;

        var person = document.createElement('div');
        person.className = 'person';

        var image = document.createElement('img');
        if (members[0].image) image.src = 'img/' + members[0].image;
        image.style.animationDelay = delay;
        person.appendChild(image);

        var text = document.createElement('span');
        text.className = 'menu-text';
        text.style.animationDelay = delay;
        var name = document.createTextNode(members[0].name);
        var role = document.createElement('div');
        role.textContent = entry.role || '';
        if (entry.color) role.style.color = entry.color;
        text.appendChild(name);
        text.appendChild(document.createElement('br'));
        text.appendChild(role);
        person.appendChild(text);
        box.appendChild(person);

        if (members.length < 2) return;

        var images = members.map(function(member) { return member.image; });
        if (images.some(function(file) { return file !== images[0]; })) {
            person.classList.add('swap-image');
            images.forEach(function(file) { if (file) new Image().src = 'img/' + file; });
        }

        whenHidden(text, 0.745, 0.815, function() {
            current = (current + 1) % members.length;
            name.nodeValue = members[current].name;
            if (person.classList.contains('swap-image') && members[current].image) {
                image.src = 'img/' + members[current].image;
            }
        });
    });
})();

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
