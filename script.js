// Variables
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');

// Menú Toggle para dispositivos móviles
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Cerrar menú al hacer clic fuera
document.addEventListener('click', (event) => {
    const navbar = document.querySelector('.navbar');
    if (!navbar.contains(event.target) && navMenu.classList.contains('active')) {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// Animación de scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar tarjetas de servicios y testimonios
const cards = document.querySelectorAll('.servicio-card, .testimonio-card');
cards.forEach(card => {
    card.style.opacity = '0';
    observer.observe(card);
});

// Validación y envío del formulario
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Obtener valores del formulario
    const inputs = contactForm.querySelectorAll('input, textarea');
    const formData = {};
    let isValid = true;
    
    inputs.forEach(input => {
        if (input.value.trim() === '') {
            isValid = false;
            input.style.borderColor = '#ef4444';
        } else {
            input.style.borderColor = '#e5e7eb';
            formData[input.name || input.placeholder] = input.value;
        }
    });
    
    if (isValid) {
        // Mostrar mensaje de éxito
        showSuccessMessage();
        
        // Limpiar formulario
        contactForm.reset();
        
        // En una aplicación real, aquí enviarías los datos a un servidor
        console.log('Datos del formulario:', formData);
    }
});

// Función para mostrar mensaje de éxito
function showSuccessMessage() {
    const form = contactForm;
    const originalContent = form.innerHTML;
    
    form.innerHTML = `
        <div style="
            background-color: #d1fae5;
            border: 2px solid #10b981;
            border-radius: 12px;
            padding: 2rem;
            text-align: center;
            animation: fadeInUp 0.5s ease;
        ">
            <h3 style="color: #059669; margin-bottom: 0.5rem;">¡Mensaje enviado!</h3>
            <p style="color: #047857; margin: 0;">Gracias por tu mensaje. Te contactaré pronto.</p>
        </div>
    `;
    
    // Restaurar formulario después de 3 segundos
    setTimeout(() => {
        form.innerHTML = originalContent;
        contactForm.addEventListener('submit', arguments.callee);
    }, 3000);
}

// Efecto de escritura en el título hero
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let index = 0;
    
    function typeText() {
        if (index < text.length) {
            heroTitle.textContent += text[index];
            index++;
            setTimeout(typeText, 50);
        }
    }
    
    // Solo ejecutar cuando la página está completamente cargada
    window.addEventListener('load', typeText);
}

// Contador de números animados (para estadísticas)
const stats = document.querySelectorAll('.stat h3');
const statsSection = document.querySelector('.sobre-mi');

let hasAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !hasAnimated) {
            hasAnimated = true;
            stats.forEach(stat => {
                animateCounter(stat);
            });
        }
    });
}, observerOptions);

if (statsSection) {
    statsObserver.observe(statsSection);
}

function animateCounter(element) {
    const finalValue = element.textContent;
    const numberString = finalValue.match(/\d+/)[0];
    const number = parseInt(numberString);
    const increment = Math.ceil(number / 50);
    let current = 0;
    
    const counter = setInterval(() => {
        current += increment;
        if (current >= number) {
            element.textContent = finalValue;
            clearInterval(counter);
        } else {
            element.textContent = current + (finalValue.includes('+') ? '+' : (finalValue.includes('%') ? '%' : ''));
        }
    }, 30);
}

// Agregar efecto al desplazarse
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Smooth scroll para navegación (complemento)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

console.log('Landing page cargada correctamente');
