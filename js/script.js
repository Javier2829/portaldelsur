// JavaScript para funcionalidades del restaurante

// Smooth scroll para los enlaces del navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Ajuste para el navbar fijo
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Cambiar navbar al hacer scroll
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    const currentTheme = document.documentElement.getAttribute('data-theme');

    if (window.scrollY > 50) {
        if (currentTheme === 'dark') {
            navbar.style.backgroundColor = 'rgba(26, 26, 26, 0.95)';
        } else {
            navbar.style.backgroundColor = 'rgba(33, 37, 41, 0.95)';
        }
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        if (currentTheme === 'dark') {
            navbar.style.backgroundColor = '#1a1a1a';
        } else {
            navbar.style.backgroundColor = '#212529';
        }
        navbar.style.backdropFilter = 'none';
    }
});

// Inicializar EmailJS (necesitarás configurar tu cuenta en emailjs.com)
// Reemplaza 'YOUR_PUBLIC_KEY' con tu clave pública de EmailJS
// Reemplaza 'YOUR_SERVICE_ID' con tu ID de servicio
// Reemplaza 'YOUR_TEMPLATE_ID' con tu ID de plantilla
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY';
const EMAILJS_SERVICE_ID = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAIL_DESTINO = 'wild2829@gmail.com';
const WHATSAPP_NUMERO = '56976959981';

// Inicializar EmailJS cuando esté disponible
if (typeof emailjs !== 'undefined') {
    emailjs.init(EMAILJS_PUBLIC_KEY);
}

// Manejo del formulario de reserva
document.getElementById('reservaForm').addEventListener('submit', function (e) {
    e.preventDefault();

    // Obtener valores del formulario
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;
    const personas = document.getElementById('personas').value;
    const mensaje = document.getElementById('mensaje').value || 'Sin mensaje adicional';

    // Validar fecha (no puede ser en el pasado)
    const fechaReserva = new Date(fecha);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (fechaReserva < hoy) {
        alert('Por favor, seleccione una fecha válida (no puede ser en el pasado).');
        return;
    }

    // Formatear fecha para mostrar
    const fechaFormateada = new Date(fecha).toLocaleDateString('es-CL', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Preparar mensaje para WhatsApp
    const mensajeWhatsApp = `*Nueva Reserva - Portal del Sur Restaurante*

*Nombre:* ${nombre}
*Email:* ${email}
*Teléfono:* ${telefono}
*Fecha:* ${fechaFormateada}
*Hora:* ${hora}
*Personas:* ${personas}
*Mensaje:* ${mensaje}`;

    // Codificar mensaje para URL
    const mensajeWhatsAppEncoded = encodeURIComponent(mensajeWhatsApp);

    // Actualizar el campo _next para redirigir después del envío
    const nextUrl = window.location.href.split('#')[0] + '#contacto';
    document.querySelector('input[name="_next"]').value = nextUrl;

    // Crear FormData del formulario
    const formData = new FormData(this);

    // Enviar el formulario usando fetch (envío asíncrono sin recargar la página)
    fetch('https://formsubmit.co/ajax/wild2829@gmail.com', {
        method: 'POST',
        body: formData
    })
        .then(response => response.json())
        .then(data => {
            console.log('Correo enviado exitosamente:', data);

            // Abrir WhatsApp con el mensaje
            const whatsappUrl = `https://wa.me/${WHATSAPP_NUMERO}?text=${mensajeWhatsAppEncoded}`;
            window.open(whatsappUrl, '_blank');

            // Mostrar mensaje de éxito
            alert(`¡Gracias ${nombre}! Tu reserva ha sido enviada por correo. Se ha abierto WhatsApp para confirmar.`);

            // Limpiar formulario
            document.getElementById('reservaForm').reset();
        })
        .catch(error => {
            console.error('Error al enviar correo:', error);
            // Si falla, intentar enviar de forma tradicional
            alert('Hubo un error al enviar el correo. Intentando método alternativo...');
            this.submit();
        });
});

// Animación al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observar elementos para animación
document.addEventListener('DOMContentLoaded', function () {
    const elementsToAnimate = document.querySelectorAll('.card, #sobre-nosotros img, #galeria img');
    elementsToAnimate.forEach(el => observer.observe(el));
});

// Validación en tiempo real del formulario
document.getElementById('fecha').addEventListener('input', function () {
    const fecha = new Date(this.value);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    if (fecha < hoy) {
        this.setCustomValidity('La fecha no puede ser en el pasado');
    } else {
        this.setCustomValidity('');
    }
});

// Efecto parallax suave en el hero
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero-section');
    if (hero && scrolled < hero.offsetHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Actualizar año en el footer
document.addEventListener('DOMContentLoaded', function () {
    const year = new Date().getFullYear();
    const footerText = document.querySelector('footer p');
    if (footerText) {
        footerText.textContent = footerText.textContent.replace('2024', year);
    }

    // Inicializar tema
    initTheme();
});

// Sistema de temas (Modo Claro/Oscuro)
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;

    // Verificar si hay una preferencia guardada
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    // Agregar evento al botón de toggle
    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }
}

function updateThemeIcon(theme) {
    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
        if (theme === 'dark') {
            themeIcon.classList.remove('bi-moon-fill');
            themeIcon.classList.add('bi-sun-fill');
        } else {
            themeIcon.classList.remove('bi-sun-fill');
            themeIcon.classList.add('bi-moon-fill');
        }
    }
}

