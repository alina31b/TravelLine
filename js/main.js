// ========== ШАПКА САЙТА ==========
const headerHTML = `
<header>
    <div class="header-container">
        <div class="logo">
            <a href="index.html">
                <svg width="165" height="34" viewBox="0 0 165 34" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="17" cy="17" r="14" fill="#10b981"/>
                    <circle cx="17" cy="17" r="10" fill="none" stroke="#fbbf24" stroke-width="2" stroke-dasharray="3 3"/>
                    <polygon points="17,6 22,17 17,28 12,17" fill="#fbbf24"/>
                    <text x="37" y="23" font-family="Inter, sans-serif" font-weight="800" font-size="18" fill="#1e293b">TravelLine</text>
                </svg>
            </a>
        </div>
        <div class="mobile-menu-toggle">
            <i class="fas fa-bars"></i>
        </div>
        <nav>
            <ul class="nav-menu">
                <li><a href="index.html">Главная</a></li>
                <li class="dropdown">
                    <a href="#">Маршруты <i class="fas fa-chevron-down fa-xs"></i></a>
                    <ul class="dropdown-content">
                        <li><a href="routes.html">Все маршруты</a></li>
                        <li><a href="routes.html?region=europe">Европа</a></li>
                        <li><a href="routes.html?region=asia">Азия</a></li>
                        <li><a href="routes.html?region=america">Америка</a></li>
                    </ul>
                </li>
                <li><a href="accommodation.html">Жильё</a></li>
                <li><a href="transport.html">Транспорт</a></li>
                <li><a href="planner.html">Планировщик</a></li>
                <li><a href="reviews.html">Отзывы</a></li>
                <li><a href="blog.html">Блог</a></li>
                <li><a href="about.html">ℹ О нас</a></li>
                <li><a href="contact.html">Контакты</a></li>
            </ul>
        </nav>
        <div class="user-actions" id="user-actions"></div>
    </div>
</header>
`;

// ========== ПОДВАЛ САЙТА ==========
const footerHTML = `
<footer>
    <div class="footer-container">
        <div class="footer-col">
            <h4>TravelLine</h4>
            <p>Лаборатория идеальных путешествий. Планируйте, бронируйте, вдохновляйтесь.</p>
            <div class="social-links">
                <a href="#"><i class="fab fa-vk"></i></a>
                <a href="#"><i class="fab fa-telegram"></i></a>
                <a href="#"><i class="fab fa-youtube"></i></a>
                <a href="#"><i class="fab fa-instagram"></i></a>
            </div>
        </div>
        <div class="footer-col">
            <h4>Сервисы</h4>
            <ul>
                <li><a href="routes.html">Маршруты</a></li>
                <li><a href="accommodation.html">Жильё</a></li>
                <li><a href="transport.html">Транспорт</a></li>
                <li><a href="planner.html">Планировщик</a></li>
                <li><a href="reviews.html">Отзывы</a></li>
            </ul>
        </div>
        <div class="footer-col">
            <h4>Помощь</h4>
            <ul>
                <li><a href="contact.html">Поддержка</a></li>
                <li><a href="about.html">О компании</a></li>
                <li><a href="#" onclick="showTermsModal(); return false;">Пользовательское соглашение</a></li>
            </ul>
        </div>
        <div class="footer-col">
            <h4>Контакты</h4>
            <p><i class="fas fa-map-marker-alt"></i> Москва, ул. Тверская, 7</p>
            <p><i class="fas fa-phone"></i> 8 (800) 555-35-35</p>
            <p><i class="fas fa-envelope"></i> hello@traveline.ru</p>
        </div>
    </div>
    <div class="copyright">
        <p>© 2026 TravelLine. Курсовой проект. Сделано с ❤️ для путешественников.</p>
    </div>
</footer>
`;

// ========== МОДАЛЬНОЕ ОКНО С УСЛОВИЯМИ ==========
const termsModalHTML = `
<div id="terms-modal" class="modal">
    <div class="modal-content" style="max-width: 550px;">
        <div style="text-align: center;">
            <i class="fas fa-file-contract" style="font-size: 2.5rem; color: #10b981;"></i>
            <h2>Пользовательское соглашение</h2>
        </div>
        <div style="max-height: 400px; overflow-y: auto; margin: 1rem 0; padding: 0 0.5rem; font-size: 0.85rem; line-height: 1.5; color: #334155;">
            <h3 style="font-size: 1rem; margin: 1rem 0 0.5rem;">1. Общие положения</h3>
            <p>1.1. Настоящее Пользовательское соглашение регулирует отношения между TravelLine (далее — «Администрация») и пользователем при использовании сайта traveline.ru (далее — «Сайт»).</p>
            <p>1.2. Регистрируясь на Сайте, пользователь подтверждает свое согласие с условиями настоящего Соглашения.</p>
            <h3 style="font-size: 1rem; margin: 1rem 0 0.5rem;">2. Права и обязанности пользователя</h3>
            <p>2.1. Пользователь обязуется предоставлять достоверную информацию при регистрации.</p>
            <p>2.2. Пользователь имеет право бронировать маршруты, оставлять отзывы, добавлять в избранное.</p>
            <p>2.3. Пользователь несет ответственность за сохранность своих учетных данных.</p>
            <h3 style="font-size: 1rem; margin: 1rem 0 0.5rem;">3. Права и обязанности Администрации</h3>
            <p>3.1. Администрация оставляет за собой право изменять условия Соглашения без предварительного уведомления.</p>
            <p>3.2. Администрация не несет ответственности за действия третьих лиц.</p>
            <p>3.3. Администрация обязуется обеспечивать безопасность персональных данных пользователей.</p>
            <h3 style="font-size: 1rem; margin: 1rem 0 0.5rem;">4. Конфиденциальность и персональные данные</h3>
            <p>4.1. Администрация собирает и обрабатывает персональные данные пользователя в соответствии с Федеральным законом № 152-ФЗ «О персональных данных».</p>
            <p>4.2. Персональные данные используются исключительно для предоставления услуг Сайта.</p>
            <p>4.3. Администрация не передает персональные данные третьим лицам без согласия пользователя.</p>
            <h3 style="font-size: 1rem; margin: 1rem 0 0.5rem;">5. Ограничение ответственности</h3>
            <p>5.1. Сайт предоставляется «как есть» без каких-либо гарантий.</p>
            <p>5.2. Администрация не гарантирует, что Сайт будет работать без перерывов и ошибок.</p>
            <p>5.3. Пользователь самостоятельно несет ответственность за свои действия на Сайте.</p>
            <h3 style="font-size: 1rem; margin: 1rem 0 0.5rem;">6. Заключительные положения</h3>
            <p>6.1. Настоящее Соглашение вступает в силу с момента регистрации пользователя.</p>
            <p>6.2. Все споры решаются в соответствии с законодательством РФ.</p>
            <p>6.3. По всем вопросам обращайтесь по адресу: legal@traveline.ru</p>
            <p style="margin-top: 1rem; font-size: 0.8rem; color: #64748b;">Последнее обновление: 15.04.2026</p>
        </div>
        <div class="form-options" style="margin: 1rem 0;">
            <label style="display: flex; align-items: center; gap: 8px; cursor: pointer;">
                <input type="checkbox" id="accept-terms-checkbox" style="width: 18px; height: 18px;">
                <span>Я ознакомлен(а) и согласен(на) с условиями <a href="#" onclick="showTermsModal(); return false;" style="color: #10b981;">Пользовательского соглашения</a></span>
            </label>
        </div>
        <div style="display: flex; gap: 1rem;">
            <button id="accept-terms-btn" class="btn-primary" style="flex: 1;" disabled>Принять и продолжить</button>
            <button id="decline-terms-btn" class="btn-outline" style="flex: 1;">Отказаться</button>
        </div>
    </div>
</div>
`;

// ========== МОДАЛЬНЫЕ ОКНА ==========
const modalHTML = `
<div id="login-modal" class="modal">
    <div class="modal-content">
        <span class="modal-close" onclick="closeModal('login-modal')">&times;</span>
        <div style="text-align: center;">
            <i class="fas fa-sign-in-alt" style="font-size: 2.5rem; color: #10b981;"></i>
            <h2>Добро пожаловать!</h2>
        </div>
        <form id="modal-login-form">
            <div class="input-group"><i class="fas fa-envelope"></i><input type="email" id="modal-login-email" placeholder="Email" required></div>
            <div class="input-group"><i class="fas fa-lock"></i><input type="password" id="modal-login-password" placeholder="Пароль" required></div>
            <button type="submit" class="btn-primary btn-block">Войти</button>
            <div id="modal-login-message" class="message"></div>
        </form>
        <div class="auth-footer"><p>Нет аккаунта? <a onclick="switchToRegister()">Зарегистрируйтесь</a></p></div>
    </div>
</div>
<div id="register-modal" class="modal">
    <div class="modal-content">
        <span class="modal-close" onclick="closeModal('register-modal')">&times;</span>
        <div style="text-align: center;">
            <i class="fas fa-user-plus" style="font-size: 2.5rem; color: #10b981;"></i>
            <h2>Регистрация</h2>
        </div>
        <form id="modal-register-form">
            <div class="input-group"><i class="fas fa-user"></i><input type="text" id="modal-reg-name" placeholder="Ваше имя" required></div>
            <div class="input-group"><i class="fas fa-envelope"></i><input type="email" id="modal-reg-email" placeholder="Email" required></div>
            <div class="input-group"><i class="fas fa-lock"></i><input type="password" id="modal-reg-password" placeholder="Пароль" required></div>
            <div class="input-group"><i class="fas fa-lock"></i><input type="password" id="modal-reg-password-confirm" placeholder="Подтвердите пароль" required></div>
            <button type="submit" class="btn-primary btn-block">Зарегистрироваться</button>
            <div id="modal-reg-message" class="message"></div>
        </form>
        <div class="auth-footer"><p>Уже есть аккаунт? <a onclick="switchToLogin()">Войдите</a></p></div>
    </div>
</div>
`;

// ========== ФУНКЦИИ АВТОРИЗАЦИИ ==========
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

function updateAuthUI() {
    const container = document.getElementById('user-actions');
    const user = getCurrentUser();
    if (container) {
        if (user) {
            container.innerHTML = `<a href="profile.html" class="user-profile"><i class="fas fa-user-circle"></i> ${user.name || user.email.split('@')[0]}</a>
                                   <button class="btn-outline-light" onclick="logout()">Выйти</button>`;
        } else {
            container.innerHTML = `<button class="btn-outline-light" onclick="openModal('login-modal')">Войти</button>
                                   <button class="btn-primary" onclick="openModal('register-modal')">Регистрация</button>`;
        }
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    updateAuthUI();
    showToast('Вы вышли из аккаунта');
    setTimeout(() => location.reload(), 1000);
}

function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.style.background = type === 'success' ? '#10b981' : '#ef4444';
    toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) { modal.classList.add('active'); document.body.style.overflow = 'hidden'; }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) { modal.classList.remove('active'); document.body.style.overflow = ''; }
}

function switchToRegister() { closeModal('login-modal'); openModal('register-modal'); }
function switchToLogin() { closeModal('register-modal'); openModal('login-modal'); }

function showTermsModal() {
    openModal('terms-modal');
    const checkbox = document.getElementById('accept-terms-checkbox');
    const acceptBtn = document.getElementById('accept-terms-btn');
    if (checkbox) checkbox.checked = false;
    if (acceptBtn) acceptBtn.disabled = true;
}

function initModalHandlers() {
    const loginForm = document.getElementById('modal-login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('modal-login-email').value;
            const password = document.getElementById('modal-login-password').value;
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const user = users.find(u => u.email === email && u.password === password);
            if (user) {
                localStorage.setItem('currentUser', JSON.stringify(user));
                showToast('Добро пожаловать!');
                closeModal('login-modal');
                setTimeout(() => location.reload(), 1000);
            } else {
                document.getElementById('modal-login-message').innerHTML = 'Неверный email или пароль';
            }
        });
    }
    
    const regForm = document.getElementById('modal-register-form');
    if (regForm) {
        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('modal-reg-name').value;
            const email = document.getElementById('modal-reg-email').value;
            const password = document.getElementById('modal-reg-password').value;
            const confirm = document.getElementById('modal-reg-password-confirm').value;
            
            if (password !== confirm) {
                document.getElementById('modal-reg-message').innerHTML = 'Пароли не совпадают';
                return;
            }
            
            let users = JSON.parse(localStorage.getItem('users')) || [];
            if (users.find(u => u.email === email)) {
                document.getElementById('modal-reg-message').innerHTML = 'Email уже зарегистрирован';
                return;
            }
            
            window.pendingUser = { name, email, password, registered: new Date().toISOString() };
            closeModal('register-modal');
            openModal('terms-modal');
        });
    }
    
    const checkbox = document.getElementById('accept-terms-checkbox');
    const acceptBtn = document.getElementById('accept-terms-btn');
    const declineBtn = document.getElementById('decline-terms-btn');
    
    if (checkbox && acceptBtn) {
        checkbox.addEventListener('change', () => {
            acceptBtn.disabled = !checkbox.checked;
        });
    }
    
    if (acceptBtn) {
        acceptBtn.addEventListener('click', () => {
            if (window.pendingUser) {
                let users = JSON.parse(localStorage.getItem('users')) || [];
                users.push(window.pendingUser);
                localStorage.setItem('users', JSON.stringify(users));
                localStorage.setItem('currentUser', JSON.stringify(window.pendingUser));
                localStorage.setItem('termsAccepted', 'true');
                window.pendingUser = null;
                showToast('Регистрация успешна! Добро пожаловать!');
                closeModal('terms-modal');
                setTimeout(() => location.reload(), 1000);
            }
        });
    }
    
    if (declineBtn) {
        declineBtn.addEventListener('click', () => {
            closeModal('terms-modal');
            window.pendingUser = null;
            showToast('Для использования сайта необходимо принять условия', 'error');
            openModal('register-modal');
        });
    }
    
    window.onclick = function(event) {
        if (event.target.classList && event.target.classList.contains('modal')) {
            event.target.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========
document.addEventListener('DOMContentLoaded', () => {
    const headerPlaceholder = document.getElementById('header-placeholder');
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (headerPlaceholder) headerPlaceholder.innerHTML = headerHTML;
    if (footerPlaceholder) footerPlaceholder.innerHTML = footerHTML;
    if (!document.getElementById('login-modal')) {
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
    if (!document.getElementById('terms-modal')) {
        document.body.insertAdjacentHTML('beforeend', termsModalHTML);
    }
    updateAuthUI();
    initModalHandlers();
    const toggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('nav');
    if (toggle && nav) toggle.addEventListener('click', () => nav.classList.toggle('active'));
    
    // Функция для отзывов на главной (если есть контейнер)
    const homeReviewsContainer = document.getElementById('home-reviews');
    if (homeReviewsContainer && typeof reviewsData !== 'undefined') {
        homeReviewsContainer.innerHTML = reviewsData.slice(0, 3).map(r => `
            <div class="review-card">
                <div class="review-header" style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1rem;">
                    <img src="${r.avatar}" style="width: 50px; height: 50px; border-radius: 50%; object-fit: cover;" onerror="this.src='https://randomuser.me/api/portraits/women/1.jpg'">
                    <div>
                        <h4 style="margin: 0;">${r.user}</h4>
                        <div class="rating-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div>
                    </div>
                </div>
                <p>"${r.text.substring(0, 120)}${r.text.length > 120 ? '...' : ''}"</p>
                <small style="color: #94a3b8;"><i class="far fa-calendar-alt"></i> ${r.date}</small>
            </div>
        `).join('');
    }
});