(() => {
    const frame = document.querySelector('.frame');
    if (!frame) return;
    const slides = [...frame.querySelectorAll('.slides')];
    const dots = frame.querySelector('.buttonSlide');
    const toggle = frame.querySelector('.slide-toggle');
    const prev = frame.querySelector('.slide-prev');
    const next = frame.querySelector('.slide-next');
    if (!slides.length || !dots || !toggle || !prev || !next) return;
    const imageArea = frame.querySelector('.imgSlider');
    let index = 0, playing = true, pausedByHover = false, timer = null;
    const buttons = slides.map((slide,i) => {
        slide.setAttribute('aria-label', (i+1) + ' of ' + slides.length);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btnSlide';
        button.setAttribute('aria-label','Show slide ' + (i+1));
        button.addEventListener('click', () => { stop(); show(i); });
        dots.appendChild(button);
        return button;
    });
    function show(i) {
        index = (i + slides.length) % slides.length;
        slides.forEach((slide,j) => {
            const active = j === index;
            slide.classList.toggle('is-active',active);
            slide.inert = !active;
            if (active) slide.removeAttribute('aria-hidden');
            else slide.setAttribute('aria-hidden','true');
            slide.querySelectorAll('a').forEach(link => { if(active) link.removeAttribute('tabindex'); else link.tabIndex=-1; });
            buttons[j].setAttribute('aria-current',active?'true':'false');
        });
    }
    function sync() {
        clearInterval(timer);
        timer = null;
        toggle.dataset.playing = String(playing);
        toggle.title = playing ? 'Pause slideshow' : 'Play slideshow';
        toggle.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
        if (playing && !pausedByHover && !document.hidden) timer = setInterval(() => show(index+1),6500);
    }
    function stop() { playing=false; sync(); }
    prev.addEventListener('click', () => { stop(); show(index-1); });
    next.addEventListener('click', () => { stop(); show(index+1); });
    toggle.addEventListener('click', () => { playing=!playing; sync(); });
    imageArea?.addEventListener('pointerenter', e => { if(e.pointerType === 'mouse') { pausedByHover=true; sync(); } });
    imageArea?.addEventListener('pointerleave', e => { if(e.pointerType === 'mouse') { pausedByHover=false; sync(); } });
    frame.addEventListener('focusin', e => { if (e.target !== toggle) stop(); });
    frame.addEventListener('keydown', e => {
        if (e.key==='ArrowLeft' || e.key==='ArrowRight') { e.preventDefault(); stop(); show(index+(e.key==='ArrowRight'?1:-1)); }
    });
    document.addEventListener('visibilitychange',sync);
    show(0); sync();
})();
