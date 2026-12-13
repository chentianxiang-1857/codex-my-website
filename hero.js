(() => {

    const byId = id => document.getElementById(id);
    const video = document.querySelector('video'),
        sound = byId('sound'),
        pause = byId('pause'),
        photo = byId('photo'),
        film = byId('film');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = matchMedia('(max-width:968px), (max-aspect-ratio:6/5)');

    function needsPhoto() {
        if (!narrow.matches) return false;
        // Account for the same cover crop and vertical anchor as the mobile CSS.
        const w = innerWidth,
            h = innerHeight;
        const height = Math.max(h, w <= 560 ? 909 : 1040);
        const scale = Math.max(w / 900, height / 1920);
        const textBottom = 1610 * scale - .66 * (1920 * scale - height);
        const textRight = 774 * scale - .5 * (900 * scale - w);
        return w < 360 || textBottom + 16 > h || textRight + 12 > w;
    }

    let wantsAudio = true,
        portrait = false,
        seq = 0,
        manual = null,
        small = needsPhoto(),
        vertical = narrow.matches;

    function sync() {
        pause.textContent = video.paused ? '播放' : '暂停';
        sound.textContent = video.muted ? '开声音' : '关声音';
        sound.title = video.muted ? '声音已关闭' : '声音已开启';
    }
    async function play() {
        const token = ++seq;
        video.muted = !wantsAudio;
        sync();
        try {
            await video.play()
        } catch (err) {
            if (token !== seq || portrait) return;
            if (err.name === 'NotAllowedError' && !video.muted) {
                video.muted = true;
                sync();
                try {
                    await video.play()
                } catch {
                    sync()
                }
            }
        }
        sync()
    }

    function show(pic) {
        portrait = pic;
        seq++;
        hero.classList.toggle('portrait', pic);
        photo.setAttribute('aria-pressed', String(pic));
        film.setAttribute('aria-pressed', String(!pic));
        pause.hidden = sound.hidden = pic;
        if (pic) {
            video.pause();
            return
        }
        const prefix = 'images/hero/' + (vertical ? 'm-' : '');
        video.poster = prefix + 'cover.webp?v=11';
        const source = prefix + 'flow.mp4?v=11';
        if (video.getAttribute('src') !== source) video.src = source;
        play();
    }

    function select(pic) {
        manual = pic;
        show(pic)
    }
    photo.onclick = () => select(true);
    film.onclick = () => select(false);
    pause.onclick = () => {
        if (video.paused) play();
        else {
            seq++;
            video.pause()
        }
    };
    sound.onclick = () => {
        wantsAudio = video.muted;
        video.muted = !wantsAudio;
        sync();
        if (video.paused && wantsAudio) play()
    };
    video.onvolumechange = video.onplay = video.onpause = sync;

    function fit() {
        const fallback = needsPhoto();
        if (fallback === small && vertical === narrow.matches && !(fallback && !portrait)) return;
        small = fallback;
        vertical = narrow.matches;
        show(manual === true || small || reduced.matches);
    }
    addEventListener('resize', fit);
    narrow.onchange = fit;
    reduced.onchange = () => show(reduced.matches || small || manual === true);
    const hero = byId('hero');
    hero.addEventListener('keydown', e => {
        if (['ArrowRight', 'ArrowLeft'].includes(e.key) && e.target.matches('aside button')) {
            e.preventDefault();
            select(!portrait);
            (portrait ? photo : film).focus()
        }
    });
    let start;
    hero.addEventListener('touchstart', e => {
        start = e.touches.length === 1 ? e.touches[0] : null
    }, {
        passive: true
    });
    hero.addEventListener('touchend', e => {
        if (!start) return;
        const end = e.changedTouches[0],
            dx = end.clientX - start.clientX,
            dy = end.clientY - start.clientY;
        if (Math.abs(dx) > 55 && Math.abs(dx) > 2 * Math.abs(dy)) select(!portrait);
        start = null
    }, {
        passive: true
    });
    video.addEventListener('error', () => {
        show(true);
        film.disabled = true;
    });
    hero.querySelector('.hero-switch').hidden = false;
    show(small || reduced.matches);

})();
