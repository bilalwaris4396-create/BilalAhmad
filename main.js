// Intersection Observer for Reveal Animations
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Adding a class to trigger CSS animation
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)";
    revealObserver.observe(el);
});

// Form Submission Simulation
const applyForm = document.getElementById('applyForm');
if (applyForm) {
    applyForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = applyForm.querySelector('button');
        const success = document.getElementById('successMsg');

        btn.textContent = 'Processing...';
        btn.disabled = true;

        setTimeout(() => {
            btn.textContent = 'Application Sent';
            success.style.display = 'block';
            applyForm.reset();
        }, 1500);
    });
}

// Sticky Header Dynamic
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(2, 6, 23, 0.95)';
        header.style.padding = '0.8rem 0';
    } else {
        header.style.background = 'rgba(15, 23, 42, 0.8)';
        header.style.padding = '1rem 0';
    }
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
