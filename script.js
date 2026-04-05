// Esperar a que el HTML esté cargado completamente
document.addEventListener('DOMContentLoaded', () => {

    // 1. Efecto del Header al hacer Scroll
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (header) {
            header.classList.toggle('scrolled', window.scrollY > 50);
        }
    });

    // 2. Animación de Números (Logros)
    const counters = document.querySelectorAll('.counter');
    
    const animate = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText.replace('+', '');
            const increment = target / 50; // Velocidad de la animación

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target + "+";
            }
        });
    };

    // Observer para activar la animación solo cuando se ve la sección
    const sectionLogros = document.querySelector('.logros');
    if (sectionLogros) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                // Iniciar animación aquí
                counters.forEach(c => {
                    const target = +c.getAttribute('data-target');
                    let current = 0;
                    const timer = setInterval(() => {
                        current += Math.ceil(target / 30);
                        if (current >= target) {
                            c.innerText = target + "+";
                            clearInterval(timer);
                        } else {
                            c.innerText = current;
                        }
                    }, 40);
                });
                observer.unobserve(sectionLogros);
            }
        }, { threshold: 0.5 });
        observer.observe(sectionLogros);
    }

    // 3. Manejo del Formulario
    const form = document.getElementById('citaForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value;
            const fecha = document.getElementById('fecha').value;
            const hora = document.getElementById('hora').value;
            
            alert('Cita confirmada');
            this.reset();
        });
    }
});