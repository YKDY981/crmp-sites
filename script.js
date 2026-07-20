const canvas = document.getElementById('space-canvas');
const ctx = canvas.getContext('2d');

let mouseStars = [];
let backgroundStars = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    generateBackgroundStars(); // Пересоздаем далекие звезды при изменении экрана
}

// Генерация глубокого неподвижного звездного неба на фоне
function generateBackgroundStars() {
    backgroundStars = [];
    const count = Math.floor((canvas.width * canvas.height) / 3000); // Плотность звезд
    for (let i = 0; i < count; i++) {
        backgroundStars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 1.5,
            opacity: Math.random() * 0.7 + 0.1
        });
    }
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Класс для белых звездочек за курсором
class MouseStar {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 2 + 0.5; // Маленькие размеры
        // Скорость нулевая или почти отсутствующая, чтобы звезда не улетала «змейкой»
        this.speedX = (Math.random() - 0.5) * 0.2; 
        this.speedY = (Math.random() - 0.5) * 0.2;
        this.alpha = 1;
        this.fadeSpeed = Math.random() * 0.015 + 0.01; // Скорость исчезновения
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= this.fadeSpeed; // Просто тает на месте
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF'; // Строго белые
        // Легкое неоновое свечение для реалистичности звезд
        ctx.shadowBlur = 6;
        ctx.shadowColor = '#FFFFFF';
        ctx.fill();
        ctx.restore();
    }
}

// Отслеживание движения мыши
window.addEventListener('mousemove', function(event) {
    // Создаем 1-2 аккуратные белые звездочки в точке курсора
    for (let i = 0; i < 2; i++) {
        mouseStars.push(new MouseStar(event.clientX, event.clientY));
    }
});

// Главный цикл анимации
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 1. Рисуем далекие фоновые звезды
    for (let i = 0; i < backgroundStars.length; i++) {
        ctx.fillStyle = `rgba(255, 255, 255, ${backgroundStars[i].opacity})`;
        ctx.fillRect(backgroundStars[i].x, backgroundStars[i].y, backgroundStars[i].size, backgroundStars[i].size);
        
        // Легкое мерцание фонового неба
        if (Math.random() > 0.98) {
            backgroundStars[i].opacity = Math.random() * 0.7 + 0.1;
        }
    }
    
    // 2. Обновляем и рисуем звездочки от мыши
    for (let i = 0; i < mouseStars.length; i++) {
        mouseStars[i].update();
        mouseStars[i].draw();
        
        // Если звезда полностью прозрачная, удаляем ее
        if (mouseStars[i].alpha <= 0) {
            mouseStars.splice(i, 1);
            i--;
        }
    }
    
    requestAnimationFrame(animate);
}

animate();

function switchTab(tabName) {
    const homeMenu = document.getElementById('menu-home');
    const ahkMenu = document.getElementById('menu-ahk');
    const supportMenu = document.getElementById('menu-support');
    
    const homeTab = document.getElementById('main-tab');
    const ahkTab = document.getElementById('ahk-tab');
    const supportTab = document.getElementById('support-tab');

    // Отключаем активный статус у всех элементов
    [homeMenu, ahkMenu, supportMenu].forEach(m => m ? m.classList.remove('active') : null);
    [homeTab, ahkTab, supportTab].forEach(t => t ? t.classList.remove('active-content') : null);

    // Включаем выбранную вкладку
    if (tabName === 'home') {
        homeMenu.classList.add('active');
        homeTab.classList.add('active-content');
    } else if (tabName === 'ahk') {
        ahkMenu.classList.add('active');
        ahkTab.classList.add('active-content');
    } else if (tabName === 'support') {
        if (supportMenu) supportMenu.classList.add('active');
        supportTab.classList.add('active-content');
    }
}

// Функция открытия/закрытия формы по клику на Красную кнопку
function toggleOrderForm() {
    const formBlock = document.getElementById('order-form-block');
    formBlock.classList.toggle('active-form');
}

// Функция автоматического обновления цены в форме
function updateFormPrice() {
    const typeSelect = document.getElementById('ahk-type').value;
    const priceSpan = document.getElementById('dynamic-price');
    
    if (typeSelect === 'gov' || typeSelect === 'admin') {
        priceSpan.innerText = '150';
    } else if (typeSelect === 'crim') {
        priceSpan.innerText = '100';
    } else {
        priceSpan.innerText = '0';
    }
}

// Функция обработки нажатия на лаймовую кнопку "Купить"
function handleFormSubmit(event) {
    event.preventDefault(); // Защита от перезагрузки страницы
    
    const type = document.getElementById('ahk-type').value;
    const goals = document.getElementById('ahk-goals').value;
    const details = document.getElementById('ahk-details').value;
    const finalPrice = document.getElementById('dynamic-price').innerText;

    // Сюда вы вставите ссылку на вашу платежную систему (WayForPay, Fondy или Mono)
    // Демонстрационный пример генерации ссылки с параметрами цены и названия
    const paymentBaseUrl = "https://wayforpay.com"; 
    
    alert(`Форма успешно собрана!\nТип: ${type}\nЦена: ${finalPrice} ₴\n\nСейчас вас перенаправит на платежный шлюз Украины для оплаты.`);
    
    // Перенаправляем пользователя на оплату
    window.location.href = `${paymentBaseUrl}?amount=${finalPrice}&comment=AHK_${type}`;
}

// Функция раскрытия и закрытия ответов FAQ (аккордеон)
function toggleFaq(button) {
    const faqItem = button.parentElement;
    const answer = faqItem.querySelector('.faq-answer');

    // Проверяем, открыт ли элемент уже
    const isOpen = faqItem.classList.contains('faq-open');

    // Закрываем все открытые вопросы, если хотите чтобы открыт был только один (опционально)
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('faq-open');
        item.querySelector('.faq-answer').style.maxHeight = null;
    });

    // Если элемент не был открыт — открываем его
    if (!isOpen) {
        faqItem.classList.add('faq-open');
        // Задаем максимальную высоту равную контенту внутри для плавной анимации
        answer.style.maxHeight = answer.scrollHeight + "px";
    }
}

// 1. ФУНКЦИЯ ПЕРЕКЛЮЧЕНИЯ ОСНОВНЫХ ВКЛАДОК САЙТА
function switchTab(tabName) {
    const menus = {
        home: document.getElementById('menu-home'),
        ahk: document.getElementById('menu-ahk'),
        hints: document.getElementById('menu-hints'),
        sites: document.getElementById('menu-sites'),
        faq: document.getElementById('menu-faq'),
        support: document.getElementById('menu-support'),
        cabinet: document.getElementById('menu-cabinet')
    };
    
    const tabs = {
        home: document.getElementById('main-tab'),
        ahk: document.getElementById('ahk-tab'),
        hints: document.getElementById('hints-tab'),
        sites: document.getElementById('sites-tab'),
        faq: document.getElementById('faq-tab'),
        support: document.getElementById('support-tab'),
        cabinet: document.getElementById('cabinet-tab')
    };

    // Скрываем всё и снимаем активные классы
    Object.values(menus).forEach(m => m ? m.classList.remove('active') : null);
    Object.values(tabs).forEach(t => t ? t.classList.remove('active-content') : null);

    // Включаем выбранную страницу
    if (menus[tabName]) menus[tabName].classList.add('active');
    if (tabs[tabName]) tabs[tabName].classList.add('active-content');

    const contentWrapper = document.querySelector('.content-wrapper');

    if (tabName === 'cabinet') {
        // Поднимаем форму вверх к меню
        if (contentWrapper) {
            contentWrapper.style.setProperty('padding-top', '40px', 'important');
            contentWrapper.style.setProperty('justify-content', 'flex-start', 'important');
        }
    } else {
        // Возвращаем стандартные отступы для других страниц
        if (contentWrapper) {
            contentWrapper.style.removeAttribute('style'); 
        }
    }
}

// 2. ПРЯМАЯ И НАДЕЖНАЯ АВТОРИЗАЦИЯ ПО КЛИКУ НА КНОПКУ
function handleCabinetLogin() {
    const usernameInput = document.getElementById('auth-username');
    const passwordInput = document.getElementById('auth-password');
    const contactsInput = document.getElementById('auth-contacts');

    // Проверяем, заполнил ли пользователь обязательные поля
    if (!usernameInput.value || !passwordInput.value || !contactsInput.value) {
        alert("Пожалуйста, заполните все поля формы перед входом!");
        return;
    }

    // Заменяем нижний прочерк на пробел для красивого отображения имени
    const formattedName = usernameInput.value.replace('_', ' ');
    document.getElementById('user-profile-title').innerText = formattedName;

    // Прячем форму входа и открываем фиолетовый GUI дешборд
    document.getElementById('cabinet-auth-form').style.setProperty('display', 'none', 'important');
    document.getElementById('cabinet-profile-view').style.setProperty('display', 'flex', 'important');
}

// 3. ФУНКЦИЯ ВЫХОДА ИЗ АККАУНТА
function handleCabinetLogout() {
    document.getElementById('user-register-form').reset();
    document.getElementById('cabinet-profile-view').style.setProperty('display', 'none', 'important');
    document.getElementById('cabinet-auth-form').style.setProperty('display', 'block', 'important');
    switchTab('home');
}

// ЛОГИКА АВТОРИЗАЦИИ В ЛИЧНОМ КАБИНЕТЕ
function handleCabinetLogin(event) {
    event.preventDefault(); // Отмена перезагрузки

    // Получаем введенный никнейм
    const username = document.getElementById('auth-username').value;
    
    // Подставляем никнейм в левую боковую панель дешборда
    document.getElementById('user-profile-title').innerText = username.replace('_', ' ');

    // Скрываем форму авторизации и показываем дешборд
    document.getElementById('cabinet-auth-form').style.display = 'none';
    document.getElementById('cabinet-profile-view').style.display = 'flex';
}

// Кнопка Выйти из аккаунта внутри ЛК
function handleCabinetLogout() {
    // Очищаем форму и возвращаем её отображение
    document.getElementById('user-register-form').reset();
    document.getElementById('cabinet-profile-view').style.display = 'none';
    document.getElementById('cabinet-auth-form').style.display = 'block';
    // Возвращаем пользователя на главную
    switchTab('home');
}

// Переключение подвкладок внутри правой части личного кабинета
function switchCabinetSubTab(subTabName, buttonElement) {
    // Скрываем все внутренние подразделы
    document.querySelectorAll('.cab-sub-content').forEach(content => {
        content.classList.remove('active-sub-content');
    });
    // Снимаем активный класс со всех кнопок бокового меню
    document.querySelectorAll('.cab-menu-item').forEach(btn => {
        btn.classList.remove('active');
    });

    // Включаем нужный подраздел
    document.getElementById(`cab-sub-${subTabName}`).classList.add('active-sub-content');
    buttonElement.classList.add('active');
}

// ИНТЕРАКТИВНАЯ ЗАГРУЗКА АВАТАРКИ ПО КЛИКУ НА ПЛЮС
function triggerAvatarUpload() {
    document.getElementById('avatar-file-input').click();
}

function previewUserAvatar(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        
        reader.onload = function(e) {
            const avatarDisplay = document.getElementById('avatar-display');
            
            // Удаляем старую картинку, если она была загружена ранее
            const oldImg = avatarDisplay.querySelector('.user-avatar-img');
            if (oldImg) oldImg.remove();
            
            // Создаем новый элемент изображения
            const img = document.createElement('img');
            img.src = e.target.result;
            img.className = 'user-avatar-img';
            
            // Вставляем картинку в круглую рамку
            avatarDisplay.appendChild(img);
        }
        
        reader.readAsDataURL(input.files[0]);
    }
}
