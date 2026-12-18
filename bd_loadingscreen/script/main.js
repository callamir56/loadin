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

var ICONS = {
    crown: '<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
    briefcase: '<path d="M12 12h.01"/><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M22 13a18.15 18.15 0 0 1-20 0"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
    code: '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
    palette: '<path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z"/><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/>',
    shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
    headset: '<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/>',
    gavel: '<path d="m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381"/><path d="m16 16 6-6"/><path d="m21.5 10.5-8-8"/><path d="m8 8 6-6"/><path d="m8.5 7.5 8 8"/>',
    wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"/>',
    video: '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    star: '<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"/>',
    gem: '<path d="M10.5 3 8 9l4 13 4-13-2.5-6"/><path d="M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z"/><path d="M2 9h20"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
};

(function staffTeam() {
    var box = document.querySelector('.scroll-box');
    var staff = (window.Config && Array.isArray(Config.staff)) ? Config.staff : [];
    if (!box) return;
    var rows = 0;

    function avatarKey(member) {
        return member.icon ? 'icon:' + member.icon : 'image:' + member.image;
    }

    function fillAvatar(avatar, member) {
        avatar.textContent = '';
        if (!member.icon && member.image) {
            avatar.className = 'avatar';
            var picture = document.createElement('img');
            picture.src = 'img/' + member.image;
            avatar.appendChild(picture);
            return;
        }
        avatar.className = 'avatar avatar-icon';
        avatar.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"' +
            ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            (ICONS.hasOwnProperty(member.icon) ? ICONS[member.icon] : ICONS.user) + '</svg>';
    }

    staff.forEach(function(entry) {
        if (!entry) return;
        var members = (Array.isArray(entry.names) ? entry.names : [entry.names]).map(function(member) {
            var custom = member && typeof member === 'object';
            var own = custom && (member.icon || member.image);
            return {
                name: custom ? member.name : member,
                icon: own ? member.icon : entry.icon,
                image: own ? member.image : entry.image
            };
        }).filter(function(member) { return member.name; });
        if (!members.length) return;

        var delay = (rows++ * 0.45) + 's';
        var current = 0;

        var person = document.createElement('div');
        person.className = 'person';

        var avatar = document.createElement('div');
        fillAvatar(avatar, members[0]);
        avatar.style.animationDelay = delay;
        if (entry.color) avatar.style.color = entry.color;
        person.appendChild(avatar);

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

        var swapAvatar = members.some(function(member) { return avatarKey(member) !== avatarKey(members[0]); });
        if (swapAvatar) {
            person.classList.add('swap-image');
            members.forEach(function(member) {
                if (!member.icon && member.image) new Image().src = 'img/' + member.image;
            });
        }

        whenHidden(text, 0.745, 0.815, function() {
            current = (current + 1) % members.length;
            name.nodeValue = members[current].name;
            if (swapAvatar) fillAvatar(avatar, members[current]);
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
