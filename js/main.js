const burgerBtn = document.getElementById('burgerBtn');
const nav = document.querySelector('.nav');
const overlay = document.getElementById('overlay');

function closeMenu() {
    nav.classList.remove('active');
    if (overlay) overlay.classList.remove('active');
}

function openMenu() {
    nav.classList.add('active');
    if (overlay) overlay.classList.add('active');
}

if (burgerBtn) {
    burgerBtn.addEventListener('click', () => {
        if (nav.classList.contains('active')) closeMenu();
        else openMenu();
    });
}

if (overlay) overlay.addEventListener('click', closeMenu);

document.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', closeMenu);
});

const slides = document.querySelectorAll('.slide');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
let current = 0;
let slideInterval;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    if (slides[index]) slides[index].classList.add('active');
}

function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
}

function prevSlide() {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
}

function startAutoSlide() {
    if (slideInterval) clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 4000);
}

function stopAutoSlide() {
    if (slideInterval) clearInterval(slideInterval);
}

if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        nextSlide();
        stopAutoSlide();
        startAutoSlide();
    });
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        prevSlide();
        stopAutoSlide();
        startAutoSlide();
    });
}

if (slides.length > 0) startAutoSlide();

const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const formStatus = document.getElementById('formStatus');

function validateName() {
    if (nameInput.value.trim().length < 2) {
        nameError.textContent = 'Имя должно содержать минимум 2 символа';
        return false;
    }
    if (nameInput.value.trim().length > 50) {
        nameError.textContent = 'Имя не должно превышать 50 символов';
        return false;
    }
    nameError.textContent = '';
    return true;
}

function validateEmail() {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(emailInput.value)) {
        emailError.textContent = 'Введите корректный email (например, name@domain.ru)';
        return false;
    }
    emailError.textContent = '';
    return true;
}

if (nameInput) nameInput.addEventListener('input', validateName);
if (emailInput) emailInput.addEventListener('input', validateEmail);

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        if (isNameValid && isEmailValid) {
            const submitBtn = form.querySelector('.submit-btn');
            submitBtn.disabled = true;
            submitBtn.textContent = 'Отправка...';
            formStatus.innerHTML = '';
            setTimeout(() => {
                formStatus.innerHTML = '<div style="background: #27ae60; color: white; padding: 12px; border-radius: 12px;">✅ Спасибо! Ваше сообщение успешно отправлено.</div>';
                form.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = 'Отправить сообщение';
                setTimeout(() => { formStatus.innerHTML = ''; }, 5000);
            }, 1500);
        }
    });
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.2 });

document.querySelectorAll('.fade-on-scroll').forEach(el => observer.observe(el));

const themeCheckbox = document.getElementById('themeCheckbox');
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    if (themeCheckbox) themeCheckbox.checked = true;
} else {
    document.body.classList.remove('dark');
    if (themeCheckbox) themeCheckbox.checked = false;
}

if (themeCheckbox) {
    themeCheckbox.addEventListener('change', function() {
        if (this.checked) {
            document.body.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.body.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    });
}

if (window.innerWidth > 768) {
    const heroImg = document.querySelector('.hero img');
    if (heroImg) {
        window.addEventListener('scroll', () => {
            heroImg.style.transform = `translateY(${window.pageYOffset * 0.3}px)`;
        });
    }
}

function initMap() {
    if (typeof ymaps === 'undefined') {
        console.log('Яндекс.Карты не загрузились');
        return;
    }
    ymaps.ready(function() {
        const map = new ymaps.Map("map", {
            center: [46.367052, 48.072410],
            zoom: 15,
            controls: ['zoomControl', 'fullscreenControl']
        });
        const placemark = new ymaps.Placemark([46.367052, 48.072410], {
            balloonContent: '<strong>Улица Яблочкова</strong><br/>Астрахань, Ленинский район',
            hintContent: 'Улица Яблочкова'
        }, {
            preset: 'islands#orangeIcon',
            iconColor: '#d46b1f'
        });
        map.geoObjects.add(placemark);
        const lineCoordinates = [
            [46.358567, 48.057469],
            [46.359285, 48.061994],
            [46.361096, 48.063085],
            [46.372797, 48.081459],
            [46.377401, 48.085221]
        ];
        const line = new ymaps.Polyline(lineCoordinates, {
            balloonContent: 'Улица Яблочкова',
            hintContent: 'Протяжённость ~3 км'
        }, {
            strokeColor: '#d46b1f',
            strokeWidth: 4,
            strokeOpacity: 0.8
        });
        map.geoObjects.add(line);
    });
}

if (typeof ymaps !== 'undefined') {
    initMap();
} else {
    window.addEventListener('load', function() {
        setTimeout(function() {
            if (typeof ymaps !== 'undefined') {
                initMap();
            } else {
                console.error('Яндекс.Карты не загрузились');
                const mapDiv = document.getElementById('map');
                if (mapDiv) mapDiv.innerHTML = '<p style="padding:50px;text-align:center;">Карта временно недоступна</p>';
            }
        }, 500);
    });
}