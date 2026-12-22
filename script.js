// Portfolio intro loader: short, animated progress sequence.
(function runPreloader() {
    const overlay = document.getElementById('preloader');
    const bar = document.getElementById('loaderBar');
    const percent = document.getElementById('loaderPercent');
    const status = document.getElementById('loaderStatus');
    if (!overlay) return;
    const messages = [
        [0, 'Initializing Portfolio System...'],
        [32, 'Loading projects and experience...'],
        [68, 'Preparing interactive components...'],
        [92, 'Almost ready...']
    ];
    const started = performance.now();
    const duration = 1850;
    function tick(now) {
        const progress = Math.min((now - started) / duration, 1);
        const value = Math.round(progress * 100);
        if (bar) bar.style.width = value + '%';
        if (percent) percent.textContent = value + '%';
        const current = messages.filter(item => value >= item[0]).pop();
        if (current && status) status.textContent = current[1];
        if (progress < 1) requestAnimationFrame(tick);
        else setTimeout(() => overlay.classList.add('done'), 220);
    }
    requestAnimationFrame(tick);
    window.addEventListener('load', () => {
        // If assets load slowly, keep the progress animation moving but never trap visitors.
        setTimeout(() => overlay.classList.add('done'), 4200);
    }, { once: true });
    setTimeout(() => overlay.classList.add('done'), 5000);
})();

const words = ['Software Engineer', 'Java Developer', 'MERN Stack Developer', 'Backend Developer'];
const typed = document.getElementById('typed');
let wi = 0, ci = 0, del = false;
(function type() {
    const w = words[wi]; typed.textContent = w.slice(0, ci);
    if (!del && ci < w.length) ci++; else if (del && ci > 0) ci--;
    else { del = !del; if (!del) wi = (wi + 1) % words.length; return setTimeout(type, del ? 1600 : 300) }
    setTimeout(type, del ? 45 : 85)
})();

const progress = document.getElementById('progress');
const links = document.querySelectorAll('nav a.link');
const sections = [...links].map(l => document.querySelector(l.getAttribute('href')));
addEventListener('scroll', () => {
    const h = document.documentElement;
    progress.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + '%';
    let idx = -1; sections.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .4) idx = i });
    links.forEach((l, i) => l.classList.toggle('active', i === idx))
}, { passive: true });

const nav = document.getElementById('nav');
document.getElementById('menuBtn').onclick = () => nav.classList.toggle('open');
links.forEach(l => l.addEventListener('click', () => nav.classList.remove('open')));

const spot = document.getElementById('spotlight');
addEventListener('pointermove', e => { spot.style.left = e.clientX + 'px'; spot.style.top = e.clientY + 'px' });

document.querySelectorAll('.card').forEach(c => c.addEventListener('pointermove', e => {
    const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px')
}));

const fine = matchMedia('(pointer: fine)').matches;
if (fine) document.querySelectorAll('.tilt').forEach(c => {
    c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`
    });
    c.addEventListener('pointerleave', () => c.style.transform = '')
});

if (fine) document.querySelectorAll('.magnetic').forEach(b => {
    b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .2}px,${(e.clientY - r.top - r.height / 2) * .3}px)`
    });
    b.addEventListener('pointerleave', () => b.style.transform = '')
});

const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return; const el = en.target; el.classList.add('in');
    el.querySelectorAll('.bar-fill').forEach(b => b.style.width = b.dataset.w + '%');
    el.querySelectorAll('[data-count]').forEach(n => {
        const target = parseFloat(n.dataset.count); if (isNaN(target)) return;
        const dec = (n.dataset.count.split('.')[1] || '').length; const t0 = performance.now();
        (function step(t) {
            const p = Math.min((t - t0) / 1600, 1), ease = 1 - Math.pow(1 - p, 3);
            n.textContent = (target * ease).toFixed(dec) + (p === 1 && !dec && target >= 100 ? '+' : '');
            if (p < 1) requestAnimationFrame(step)
        })(t0)
    });
    io.unobserve(el)
}), { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

document.querySelectorAll('.filter').forEach(f => f.onclick = () => {
    document.querySelectorAll('.filter').forEach(x => x.classList.remove('active')); f.classList.add('active');
    document.querySelectorAll('.project').forEach(p => p.classList.toggle('hide', f.dataset.f !== 'all' && p.dataset.cat !== f.dataset.f))
});

const toast = document.getElementById('toast');
const showToast = msg => { toast.textContent = msg; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2200) };
document.querySelectorAll('.copy').forEach(b => b.onclick = () => {
    navigator.clipboard?.writeText(b.dataset.copy).then(() => showToast('Copied to clipboard ✓')).catch(() => showToast('Copy failed'))
});

// EmailJS configuration. Replace these three values with your EmailJS dashboard values.
const EMAILJS_PUBLIC_KEY = 'XAaYiO4-9rTYaTNSX';
const EMAILJS_SERVICE_ID = 'service_nxofw1l';
const EMAILJS_TEMPLATE_ID = 'template_a5bs7q3';

const contactForm = document.getElementById('contactForm');
const sendButton = contactForm.querySelector('button[type="submit"]');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();

    if (!EMAILJS_PUBLIC_KEY.startsWith('YOUR_') &&
        !EMAILJS_SERVICE_ID.startsWith('YOUR_') &&
        !EMAILJS_TEMPLATE_ID.startsWith('YOUR_')) {
        // EmailJS sends these template variables to the recipient configured in the EmailJS template.
        const templateParams = {
            from_name: v('n'),
            from_email: v('e'),
            company: v('c') || 'Not provided',
            message: v('m'),
            reply_to: v('e'),
            to_email: 'gowthampannem2007@gmail.com'
        };

        sendButton.disabled = true;
        sendButton.classList.add('sending');
        sendButton.innerHTML = 'Sending message…';
        formStatus.textContent = 'Sending your message securely…';
        formStatus.classList.remove('form-error', 'form-success');

        try {
            await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, {
                publicKey: EMAILJS_PUBLIC_KEY
            });
            contactForm.reset();
            formStatus.textContent = 'Message sent successfully. Thank you for reaching out!';
            formStatus.classList.add('form-success');
            showToast('Message sent successfully ✓');
        } catch (error) {
            console.error('EmailJS send failed:', error);
            formStatus.textContent = 'Message could not be sent. Please try again or email me directly at gowthampannem2007@gmail.com.';
            formStatus.classList.add('form-error');
        } finally {
            sendButton.disabled = false;
            sendButton.classList.remove('sending');
            sendButton.innerHTML = 'Send message <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>';
        }
    } else {
        formStatus.textContent = 'Email delivery setup is not finished yet. Add your EmailJS Public Key, Service ID and Template ID in the script before publishing.';
        formStatus.classList.add('form-error');
        showToast('Email service needs configuration');
    }
});

document.getElementById('yr').textContent = new Date().getFullYear();