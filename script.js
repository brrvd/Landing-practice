const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
    
    const menuLines = document.querySelectorAll('.menu-line');
    if (navMenu.classList.contains('active')) {
        menuLines[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        menuLines[1].style.opacity = '0';
        menuLines[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        menuLines[0].style.transform = 'none';
        menuLines[1].style.opacity = '1';
        menuLines[2].style.transform = 'none';
    }
});

// Закрытие меню
const navLinks = document.querySelectorAll('.nav-link, .btn-white, .btn-outline-white');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
        
        const menuLines = document.querySelectorAll('.menu-line');
        menuLines[0].style.transform = 'none';
        menuLines[1].style.opacity = '1';
        menuLines[2].style.transform = 'none';
    });
});

// Наверх
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Обработка формы регистрации
const subscribeForm = document.getElementById('subscribeForm');

subscribeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    const errorMessages = [];
    
    // Проверка обязательных полей
    const requiredFields = ['name', 'email'];
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            showError(field, 'Это поле обязательно для заполнения');
            isValid = false;
            errorMessages.push(`Поле "${fieldId}" обязательно для заполнения`);
        } else {
            clearError(field);
        }
    });
    
    // Проверка email
    const emailField = document.getElementById('email');
    if (emailField.value && !isValidEmail(emailField.value)) {
        showError(emailField, 'Введите корректный email адрес');
        isValid = false;
        errorMessages.push('Некорректный email адрес');
    }
    
    // Проверка выбора направления
    const directionCheckboxes = subscribeForm.querySelectorAll('input[name="direction"]:checked');
    if (directionCheckboxes.length === 0) {
        const directionGroup = document.querySelector('.direction-group');
        showError(directionGroup, 'Выберите хотя бы одно направление');
        isValid = false;
        errorMessages.push('Не выбрано направление');
    } else {
        const directionGroup = document.querySelector('.direction-group');
        clearError(directionGroup);
    }
    
    if (isValid) {
        // Имитация отправки формы
        const submitBtn = subscribeForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Отправка...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            showSuccessMessage();
            subscribeForm.reset();
            
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            const successMessage = document.querySelector('.success-message');
            if (successMessage) {
                successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 1500);
    } else {
        const firstErrorField = document.querySelector('.error');
        if (firstErrorField) {
            firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            if (firstErrorField.tagName === 'INPUT' || firstErrorField.tagName === 'SELECT') {
                firstErrorField.focus();
            }
        }
    }
});


function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(element, message) {

    clearError(element);
    

    element.classList.add('error');

    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.textContent = message;
    errorElement.style.color = '#F44336';
    errorElement.style.fontSize = '14px';
    errorElement.style.marginTop = '8px';
    

    element.parentNode.insertBefore(errorElement, element.nextSibling);
    

    if (element.tagName === 'INPUT' || element.tagName === 'SELECT') {
        element.style.borderColor = '#F44336';
        element.style.boxShadow = '0 0 0 3px rgba(244, 67, 54, 0.1)';
    }
}

function clearError(element) {

    element.classList.remove('error');
    

    const errorElement = element.parentNode.querySelector('.error-message');
    if (errorElement) {
        errorElement.remove();
    }
    
    if (element.tagName === 'INPUT' || element.tagName === 'SELECT') {
        element.style.borderColor = '';
        element.style.boxShadow = '';
    }
}

function showSuccessMessage() {
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Элемент для сообщения
    const successMessage = document.createElement('div');
    successMessage.className = 'success-message';
    successMessage.style.cssText = `
        background: #E8F5E9;
        border: 1px solid #4CAF50;
        border-radius: 12px;
        padding: 24px;
        margin-top: 24px;
        text-align: center;
        color: #2E7D32;
    `;
    
    successMessage.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: center; gap: 12px; margin-bottom: 16px;">
            <i class="fas fa-check-circle" style="font-size: 24px;"></i>
            <h3 style="font-size: 18px; font-weight: 600; margin: 0;">Подписка на рассылку оформлена!</h3>
        </div>
        <p style="font-size: 16px; line-height: 1.6; margin: 0;">
			Вы получите уведомление, как только откроется регистрация на чемпионат!
        </p>
    `;

    subscribeForm.parentNode.insertBefore(successMessage, subscribeForm.nextSibling);
}

// Таймер
function updateCountdown() {
    const countdownElement = document.getElementById('countdown');
    if (!countdownElement) return;
    
    // 31 марта 2026
    const targetDate = new Date('2026-03-31T23:59:59');
    const now = new Date();
    const timeDiff = targetDate - now;
    
    if (timeDiff <= 0) {
        countdownElement.innerHTML = '<div style="text-align: center; padding: 20px;">Регистрация скоро откроется</div>';
        return;
    }
    
    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    
    const countdownItems = countdownElement.querySelectorAll('.countdown-item');
    if (countdownItems.length >= 3) {
        countdownItems[0].querySelector('.countdown-number').textContent = days.toString().padStart(2, '0');
        countdownItems[1].querySelector('.countdown-number').textContent = hours.toString().padStart(2, '0');
        countdownItems[2].querySelector('.countdown-number').textContent = minutes.toString().padStart(2, '0');
    }
}


updateCountdown();
setInterval(updateCountdown, 60000);

// Анимация появления элементов
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);


function setupAnimation() {

    const animateElements = document.querySelectorAll(
        '.date-item, .direction-card, .prize-card, .timeline-item, .stat-item, .prize-medal, .direction-icon, .additional-prizes .prize-card'
    );
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}


const animationStyle = document.createElement('style');
animationStyle.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    
    /* Задержки для анимации элементов */
    .date-item:nth-child(1) { transition-delay: 0.1s; }
    .date-item:nth-child(2) { transition-delay: 0.2s; }
    .stat-item:nth-child(1) { transition-delay: 0.1s; }
    .stat-item:nth-child(3) { transition-delay: 0.2s; }
    .direction-card:nth-child(1) { transition-delay: 0.1s; }
    .direction-card:nth-child(2) { transition-delay: 0.2s; }
    .timeline-item:nth-child(1) { transition-delay: 0.1s; }
    .timeline-item:nth-child(2) { transition-delay: 0.2s; }
    .timeline-item:nth-child(3) { transition-delay: 0.3s; }
    .timeline-item:nth-child(4) { transition-delay: 0.4s; }
    .prize-card:nth-child(1) { transition-delay: 0.1s; }
    .prize-card:nth-child(2) { transition-delay: 0.2s; }
    .prize-card:nth-child(3) { transition-delay: 0.3s; }
    
    /* Анимация для медалей */
    .prize-medal {
        opacity: 0;
        transform: scale(0.8) rotate(-10deg);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .prize-card:nth-child(1) .prize-medal { transition-delay: 0.1s; }
    .prize-card:nth-child(2) .prize-medal { transition-delay: 0.2s; }
    .prize-card:nth-child(3) .prize-medal { transition-delay: 0.3s; }
    
    .prize-card.animate-in .prize-medal {
        opacity: 1;
        transform: scale(1) rotate(0);
    }
    
    /* Анимация для иконок направлений */
    .direction-icon {
        opacity: 0;
        transform: scale(0.8);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .direction-card.animate-in .direction-icon {
        opacity: 1;
        transform: scale(1);
    }
`;
document.head.appendChild(animationStyle);


document.addEventListener('DOMContentLoaded', () => {
    const currentYear = new Date().getFullYear();
    const copyrightElements = document.querySelectorAll('.copyright');
    
    copyrightElements.forEach(el => {
        el.textContent = el.textContent.replace('2026', currentYear);
    });
    

    const yearElement = document.querySelector('.year');
    if (yearElement && currentYear > 2026) {
        yearElement.textContent = currentYear;
    }
    

    setupAnimation();
    

    setTimeout(() => {
        const initialAnimateElements = document.querySelectorAll(
            '.date-item, .direction-card, .prize-card, .timeline-item, .stat-item, .prize-medal, .direction-icon'
        );
        
        initialAnimateElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const isVisible = (
                rect.top <= (window.innerHeight || document.documentElement.clientHeight) && 
                rect.bottom >= 0
            );
            
            if (isVisible) {
                el.classList.add('animate-in');
            }
        });
    }, 100);
});


const style = document.createElement('style');
style.textContent = `
    .error {
        position: relative;
    }
    
    .error-message {
        color: #F44336;
        font-size: 14px;
        margin-top: 8px;
    }
    
    input.error, select.error {
        border-color: #F44336 !important;
        box-shadow: 0 0 0 3px rgba(244, 67, 54, 0.1) !important;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .success-message {
        animation: fadeInUp 0.6s ease forwards;
    }
`;
document.head.appendChild(style);