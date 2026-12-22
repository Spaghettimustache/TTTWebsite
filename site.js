// phone menu, shared by the main page and the shrine
{
 const nav = document.querySelector('.nav'), burger = nav.querySelector('.burger');
 const set = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
 burger.addEventListener('click', () => set(!nav.classList.contains('open')));
 nav.querySelectorAll('.links a, .logo, .cta').forEach(a => a.addEventListener('click', () => set(false)));
 addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); burger.focus(); } });
 document.addEventListener('click', e => { if (!nav.contains(e.target)) set(false); });
}
