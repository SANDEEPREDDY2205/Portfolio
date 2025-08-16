document.addEventListener('DOMContentLoaded', () => {

    if (document.querySelector('.typed')) {
        new Typed('.typed', {
            strings: ["a Student.", "a Learner.", "a Problem Solver.", "an Aspiring Software Developer."],
            typeSpeed: 70,
            backSpeed: 40,
            loop: true
        });
    }

    const themeIcon = document.getElementById('theme-icon');
    const body = document.body;

if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-theme');
    body.classList.remove('dark-theme');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
} else {
    body.classList.add('dark-theme');
    body.classList.remove('light-theme');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
}

    themeIcon.addEventListener('click', () => {
        body.classList.toggle('dark-theme');
        body.classList.toggle('light-theme');

        if (body.classList.contains('dark-theme')) {
            themeIcon.classList.remove('fa-sun');
            themeIcon.classList.add('fa-moon');
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
            localStorage.setItem('theme', 'light');
        }
    });

    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

   const elementsToAnimate = document.querySelectorAll('section, .project-card, .achievement-card, .certification-card, .timeline-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    elementsToAnimate.forEach(el => {
        el.classList.add('animate-on-scroll');
        if (el.tagName === 'SECTION') {
             el.style.transform = 'translateY(50px)';
        } else {
             el.style.transform = 'translateY(30px)';
        }
        observer.observe(el);
    });

});