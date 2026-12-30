(() => {
    const navbar = document.querySelector('.navbar'), redLine = document.querySelector('.redLine');
    if (navbar && redLine) window.addEventListener('scroll', () => {
        const fixed = window.scrollY >= document.querySelector('.headerImage').offsetHeight;
        navbar.classList.toggle('scrolled',fixed);
        redLine.style.display = fixed?'none':'block';
    },{passive:true});
    const menuOpen = document.getElementById('menuOpen'), menuClose = document.getElementById('menuClose'), hiddenMenu = document.querySelector('.menus');
    if (menuOpen && menuClose && hiddenMenu) {
        const close = () => { hiddenMenu.classList.remove('active'); hiddenMenu.inert=true; menuOpen.setAttribute('aria-expanded','false'); menuOpen.focus(); };
        menuOpen.addEventListener('click', () => { hiddenMenu.inert=false; hiddenMenu.classList.add('active'); menuOpen.setAttribute('aria-expanded','true'); menuClose.focus(); });
        menuClose.addEventListener('click',close);
        document.addEventListener('keydown',e => {if(e.key==='Escape' && hiddenMenu.classList.contains('active'))close();});
    }
    document.querySelectorAll('.outpack').forEach(tab => {
        const btn=tab.querySelector('.learnMore-btn'), box=tab.querySelector('.slide-txtbox');
        if(!btn||!box)return;
        btn.setAttribute('aria-expanded','false');
        btn.addEventListener('click', () => {const open=box.classList.toggle('expanded');btn.textContent=open?'Learn Less':'Learn More';btn.setAttribute('aria-expanded',String(open));});
    });
    function openLinkedInstrument() {
        let id; try{id=decodeURIComponent(location.hash.slice(1));}catch{return}
        const target=document.getElementById(id);
        if(target && target.classList.contains('instrument-card')) {
            const details=target.querySelector('details');if(details)details.open=true;
        }
    }
    openLinkedInstrument();
    window.addEventListener('hashchange',openLinkedInstrument);
})();
