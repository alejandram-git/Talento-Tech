// Initialize Lucide Icons
lucide.createIcons();

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.9)';
    }
});

// Animation on Scroll (Basic AOS implementation)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('appear');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.querySelectorAll('[data-aos]').forEach(el => {
    observer.observe(el);
});

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form Submission Handling (with Formspree)
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const btn = contactForm.querySelector('.btn-submit');
        const originalText = btn.textContent;
        
        // Show loading state
        btn.disabled = true;
        btn.textContent = 'Enviando...';
        btn.style.opacity = '0.7';

        const formData = new FormData(contactForm);
        
        try {
            const response = await fetch(contactForm.action, {
                method: contactForm.method,
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                btn.textContent = '¡Inscripción Exitosa!';
                btn.style.background = '#10b981';
                alert('¡Gracias! Tu inscripción ha sido enviada correctamente. Talento Tech Oriente se pondrá en contacto contigo.');
                contactForm.reset();
            } else {
                const data = await response.json();
                throw new Error(data.error || 'Error al enviar el formulario');
            }
        } catch (error) {
            btn.textContent = 'Error al enviar';
            btn.style.background = '#ef4444';
            alert('Hubo un problema: ' + error.message);
        } finally {
            // Revert button after 4 seconds
            setTimeout(() => {
                btn.disabled = false;
                btn.textContent = originalText;
                btn.style.background = '';
                btn.style.opacity = '';
            }, 4000);
        }
    });
}

// Hover effects for area cards - extra flair
document.querySelectorAll('.area-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        const icon = card.querySelector('.area-icon');
        icon.style.transform = 'scale(1.1) rotate(5deg)';
        icon.style.transition = 'transform 0.3s ease';
    });
    
    card.addEventListener('mouseleave', () => {
        const icon = card.querySelector('.area-icon');
        icon.style.transform = 'scale(1) rotate(0deg)';
    });
});
