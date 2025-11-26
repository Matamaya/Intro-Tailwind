// src/main.js - Funcionalidades básicas

// Toggle de tema
function initThemeToggle() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeIconSun = document.getElementById('theme-icon-sun');
  const themeIconMoon = document.getElementById('theme-icon-moon');
  
  // Verificar preferencia guardada o del sistema
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.documentElement.classList.add('dark');
    themeIconSun.classList.add('hidden');
    themeIconMoon.classList.remove('hidden');
  } else {
    document.documentElement.classList.remove('dark');
    themeIconSun.classList.remove('hidden');
    themeIconMoon.classList.add('hidden');
  }
  
  // Toggle manual
  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    
    if (document.documentElement.classList.contains('dark')) {
      localStorage.setItem('theme', 'dark');
      themeIconSun.classList.add('hidden');
      themeIconMoon.classList.remove('hidden');
    } else {
      localStorage.setItem('theme', 'light');
      themeIconSun.classList.remove('hidden');
      themeIconMoon.classList.add('hidden');
    }
  });
}

// Menú móvil
function initMobileMenu() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

// Formulario de validación
function initFormValidation() {
  const form = document.getElementById('press-form');
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;
    
    // Validar campos requeridos
    const requiredFields = form.querySelectorAll('[required]');
    requiredFields.forEach(field => {
      const errorElement = document.getElementById(`${field.id}-error`);
      
      if (!field.value.trim()) {
        field.classList.add('peer-invalid');
        errorElement.classList.remove('hidden');
        field.setAttribute('aria-invalid', 'true');
        isValid = false;
      } else {
        field.classList.remove('peer-invalid');
        errorElement.classList.add('hidden');
        field.setAttribute('aria-invalid', 'false');
      }
    });
    
    // Validar email
    const emailField = document.getElementById('email');
    const emailError = document.getElementById('email-error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailField.value && !emailRegex.test(emailField.value)) {
      emailField.classList.add('peer-invalid');
      emailError.textContent = 'Por favor ingresa un email válido';
      emailError.classList.remove('hidden');
      emailField.setAttribute('aria-invalid', 'true');
      isValid = false;
    }
    
    if (isValid) {
      // Simular envío exitoso
      alert('¡Solicitud enviada con éxito! Nos pondremos en contacto contigo pronto.');
      form.reset();
    }
  });
}

// FAQ accordion
function initFAQ() {
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const answer = question.nextElementSibling;
      const icon = question.querySelector('svg');
      
      answer.classList.toggle('hidden');
      icon.classList.toggle('rotate-180');
    });
  });
}

// Formatear fechas
function formatDates() {
  const dateElements = document.querySelectorAll('.tournament-date');
  
  dateElements.forEach(element => {
    const dateString = element.getAttribute('data-date');
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    element.textContent = date.toLocaleDateString('es-ES', options);
  });
}

// Inicializar todo cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileMenu();
  initFormValidation();
  initFAQ();
  formatDates();
});