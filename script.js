// Mobile sidebar toggle
const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('active');
    hamburger.classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
}
hamburger.addEventListener('click', () => {
    if (sidebar.classList.contains('open')) closeSidebar();
    else openSidebar();
});
overlay.addEventListener('click', closeSidebar);

// Lightbox (only on gallery page)
const lightbox = document.getElementById('lightbox');
if (lightbox) {
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const galleryImages = [
        { src: 'https://placehold.co/600x450/FF7F00/white?text=Classroom+full+of+joy', alt: 'Bright classroom' },
        { src: 'https://placehold.co/600x450/333/white?text=Outdoor+Playground', alt: 'Playground fun' },
        { src: 'https://placehold.co/600x450/FF7F00/white?text=Reading+Corner', alt: 'Library time' },
        { src: 'https://placehold.co/600x450/333/white?text=Student+Artwork', alt: 'Creative art' },
        { src: 'https://placehold.co/600x450/FF7F00/white?text=Science+Experiment', alt: 'Young scientists' },
        { src: 'https://placehold.co/600x450/333/white?text=Sports+Day', alt: 'Sports day' }
    ];

    const galleryContainer = document.getElementById('galleryContainer');
    if (galleryContainer) {
        galleryImages.forEach(img => {
            const div = document.createElement('div');
            div.className = 'gallery-item';
            div.innerHTML = `<img src="${img.src}" alt="${img.alt}" loading="lazy">`;
            div.addEventListener('click', () => {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                lightbox.classList.add('open');
            });
            galleryContainer.appendChild(div);
        });
    }
    lightboxClose.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.classList.remove('open'); });
}

// Contact form validation (only on contact page)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const msg = document.getElementById('message');

        if (!name.value.trim()) { document.getElementById('nameError').style.display = 'block'; valid = false; }
        else document.getElementById('nameError').style.display = 'none';

        if (!/^\S+@\S+\.\S+$/.test(email.value)) { document.getElementById('emailError').style.display = 'block'; valid = false; }
        else document.getElementById('emailError').style.display = 'none';

        if (!msg.value.trim()) { document.getElementById('msgError').style.display = 'block'; valid = false; }
        else document.getElementById('msgError').style.display = 'none';

        if (valid) {
            contactForm.style.display = 'none';
            document.getElementById('formSuccess').style.display = 'block';
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'block';
                document.getElementById('formSuccess').style.display = 'none';
            }, 5000);
        }
    });
}
