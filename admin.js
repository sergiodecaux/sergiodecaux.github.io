/* ========================================
   КОНФИГУРАЦИЯ
======================================== */

const CONFIG = {
    // Пароль по умолчанию (смени его в настройках!)
    defaultPassword: 'admin123',
    
    // Ключи для localStorage
    storageKeys: {
        password: 'admin_password',
        isLoggedIn: 'admin_logged_in',
        projects: 'site_projects',
        posts: 'site_posts'
    }
};

/* ========================================
   ИНИЦИАЛИЗАЦИЯ
======================================== */

document.addEventListener('DOMContentLoaded', function() {
    initAuth();
    initNavigation();
    initModals();
    initForms();
    initSettings();
    loadData();
});

/* ========================================
   АВТОРИЗАЦИЯ
======================================== */

function initAuth() {
    const loginScreen = document.getElementById('login-screen');
    const adminPanel = document.getElementById('admin-panel');
    const loginForm = document.getElementById('login-form');
    const logoutBtn = document.getElementById('logout-btn');
    
    // Проверяем, залогинен ли пользователь
    if (isLoggedIn()) {
        showAdminPanel();
    }
    
    // Форма входа
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const password = document.getElementById('password').value;
        const savedPassword = localStorage.getItem(CONFIG.storageKeys.password) || CONFIG.defaultPassword;
        
        if (password === savedPassword) {
            localStorage.setItem(CONFIG.storageKeys.isLoggedIn, 'true');
            showAdminPanel();
            showToast('Добро пожаловать!', 'success');
        } else {
            document.getElementById('login-error').textContent = '// Неверный пароль';
            document.getElementById('password').value = '';
            shakeElement(document.querySelector('.login-box'));
        }
    });
    
    // Выход
    logoutBtn.addEventListener('click', function() {
        localStorage.removeItem(CONFIG.storageKeys.isLoggedIn);
        location.reload();
    });
    
    function showAdminPanel() {
        loginScreen.classList.add('hidden');
        adminPanel.classList.remove('hidden');
    }
    
    function isLoggedIn() {
        return localStorage.getItem(CONFIG.storageKeys.isLoggedIn) === 'true';
    }
}

// Эффект тряски при ошибке
function shakeElement(element) {
    element.style.animation = 'none';
    element.offsetHeight; // Trigger reflow
    element.style.animation = 'shake 0.5s ease';
}

// Добавляем анимацию shake в стили
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }
`;
document.head.appendChild(shakeStyle);

/* ========================================
   НАВИГАЦИЯ
======================================== */

function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const sectionId = this.dataset.section;
            
            // Обновляем активный пункт меню
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Показываем нужную секцию
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === `section-${sectionId}`) {
                    section.classList.add('active');
                }
            });
        });
    });
}

/* ========================================
   МОДАЛЬНЫЕ ОКНА
======================================== */

function initModals() {
    const modals = document.querySelectorAll('.modal');
    
    // Закрытие по кнопке
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', function() {
            closeAllModals();
        });
    });
    
    // Закрытие по клику на фон
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeAllModals();
            }
        });
    });
    
    // Закрытие по Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
    
    // Кнопки открытия
    document.getElementById('add-project-btn').addEventListener('click', function() {
        openProjectModal();
    });
    
    document.getElementById('add-post-btn').addEventListener('click', function() {
        openPostModal();
    });
}

function openProjectModal(project = null) {
    const modal = document.getElementById('project-modal');
    const title = document.getElementById('project-modal-title');
    const form = document.getElementById('project-form');
    
    // Сбрасываем форму
    form.reset();
    document.getElementById('project-id').value = '';
    
    if (project) {
        // Редактирование
        title.textContent = 'Редактировать проект';
        document.getElementById('project-id').value = project.id;
        document.getElementById('project-title').value = project.title;
        document.getElementById('project-description').value = project.description;
        document.getElementById('project-category').value = project.category;
        document.getElementById('project-tags').value = project.tags.join(', ');
        document.getElementById('project-link').value = project.link || '';
        document.getElementById('project-github').value = project.github || '';
    } else {
        // Новый проект
        title.textContent = 'Новый проект';
    }
    
    modal.classList.add('active');
    document.getElementById('project-title').focus();
}

function openPostModal(post = null) {
    const modal = document.getElementById('post-modal');
    const title = document.getElementById('post-modal-title');
    const form = document.getElementById('post-form');
    
    // Сбрасываем форму
    form.reset();
    document.getElementById('post-id').value = '';
    
    if (post) {
        // Редактирование
        title.textContent = 'Редактировать статью';
        document.getElementById('post-id').value = post.id;
        document.getElementById('post-title').value = post.title;
        document.getElementById('post-date').value = post.date;
        document.getElementById('post-tag').value = post.tag || '';
        document.getElementById('post-url').value = post.url || '';
    } else {
        // Новая статья
        title.textContent = 'Новая статья';
        // Устанавливаем сегодняшнюю дату
        document.getElementById('post-date').value = new Date().toISOString().split('T')[0];
    }
    
    modal.classList.add('active');
    document.getElementById('post-title').focus();
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

/* ========================================
   ФОРМЫ
======================================== */

function initForms() {
    // Форма проекта
    document.getElementById('project-form').addEventListener('submit', function(e) {
        e.preventDefault();
        saveProject();
    });
    
    // Форма статьи
    document.getElementById('post-form').addEventListener('submit', function(e) {
        e.preventDefault();
        savePost();
    });
}

function saveProject() {
    const id = document.getElementById('project-id').value;
    const tagsInput = document.getElementById('project-tags').value;
    
    const project = {
        id: id || generateId(),
        title: document.getElementById('project-title').value.trim(),
        description: document.getElementById('project-description').value.trim(),
        category: document.getElementById('project-category').value,
        tags: tagsInput ? tagsInput.split(',').map(t => t.trim()).filter(t => t) : [],
        link: document.getElementById('project-link').value.trim(),
        github: document.getElementById('project-github').value.trim()
    };
    
    let projects = getProjects();
    
    if (id) {
        // Редактирование
        const index = projects.findIndex(p => p.id === id);
        if (index !== -1) {
            projects[index] = project;
            showToast('Проект обновлён', 'success');
        }
    } else {
        // Новый проект
        projects.unshift(project);
        showToast('Проект добавлен', 'success');
    }
    
    saveProjects(projects);
    renderProjects();
    closeAllModals();
}

function savePost() {
    const id = document.getElementById('post-id').value;
    
    const post = {
        id: id || generateId(),
        title: document.getElementById('post-title').value.trim(),
        date: document.getElementById('post-date').value,
        tag: document.getElementById('post-tag').value.trim(),
        url: document.getElementById('post-url').value.trim()
    };
    
    let posts = getPosts();
    
    if (id) {
        // Редактирование
        const index = posts.findIndex(p => p.id === id);
        if (index !== -1) {
            posts[index] = post;
            showToast('Статья обновлена', 'success');
        }
    } else {
        // Новая статья
        posts.unshift(post);
        showToast('Статья добавлена', 'success');
    }
    
    savePosts(posts);
    renderPosts();
    closeAllModals();
}

/* ========================================
   РАБОТА С ДАННЫМИ
======================================== */

// Начальные данные (используются, если localStorage пуст)
const defaultProjects = [
    {
        id: '1',
        title: "Mindspace-ai Bot",
        description: "Telegram-бот психолог с AI. Помогает пользователям разобраться в своих эмоциях.",
        tags: ["Python", "Telegram API", "OpenAI"],
        category: "telegram",
        link: "https://t.me/Mindspaceaisergio_bot",
        github: "https://github.com/sergiodecaux/mindspace-ai"
    },
    {
        id: '2',
        title: "Портал для фрилансеров",
        description: "Веб-платформа для поиска проектов и исполнителей с системой рейтингов.",
        tags: ["React", "Node.js", "MongoDB"],
        category: "web",
        link: "",
        github: ""
    },
    {
        id: '3',
        title: "Бот-ассистент для магазина",
        description: "Автоматизация заказов и поддержки клиентов. Интеграция с CRM.",
        tags: ["Python", "aiogram", "Redis"],
        category: "bot",
        link: "",
        github: ""
    }
];

const defaultPosts = [
    {
        id: '1',
        title: "Как я запустил MVP за 7 дней: пошаговый разбор",
        date: "2025-01-15",
        tag: "MVP",
        url: ""
    },
    {
        id: '2',
        title: "Telegram Mini Apps: почему это будущее мобильной разработки",
        date: "2025-01-08",
        tag: "Telegram",
        url: ""
    },
    {
        id: '3',
        title: "5 ошибок при создании Telegram-ботов",
        date: "2024-12-25",
        tag: "Боты",
        url: ""
    }
];

function loadData() {
    // Инициализируем данные, если их нет
    if (!localStorage.getItem(CONFIG.storageKeys.projects)) {
        saveProjects(defaultProjects);
    }
    if (!localStorage.getItem(CONFIG.storageKeys.posts)) {
        savePosts(defaultPosts);
    }
    
    renderProjects();
    renderPosts();
}

function getProjects() {
    const data = localStorage.getItem(CONFIG.storageKeys.projects);
    return data ? JSON.parse(data) : [];
}

function saveProjects(projects) {
    localStorage.setItem(CONFIG.storageKeys.projects, JSON.stringify(projects));
    updateCounts();
}

function getPosts() {
    const data = localStorage.getItem(CONFIG.storageKeys.posts);
    return data ? JSON.parse(data) : [];
}

function savePosts(posts) {
    localStorage.setItem(CONFIG.storageKeys.posts, JSON.stringify(posts));
    updateCounts();
}

function updateCounts() {
    document.getElementById('projects-count').textContent = getProjects().length;
    document.getElementById('blog-count').textContent = getPosts().length;
}

/* ========================================
   РЕНДЕРИНГ
======================================== */

function renderProjects() {
    const container = document.getElementById('projects-list');
    const projects = getProjects();
    
    if (projects.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" width="48" height="48">
                    <path fill="currentColor" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                </svg>
                <p>Нет проектов. Добавьте первый!</p>
            </div>
        `;
        updateCounts();
        return;
    }
    
    container.innerHTML = projects.map(project => `
        <div class="item-card" data-id="${project.id}">
            <div class="item-info">
                <h3>${escapeHtml(project.title)}</h3>
                <p>${escapeHtml(project.description)}</p>
                <div class="item-meta">
                    <span class="meta-tag category">${getCategoryLabel(project.category)}</span>
                    ${project.tags.map(tag => `<span class="meta-tag">${escapeHtml(tag)}</span>`).join('')}
                </div>
            </div>
            <div class="item-actions">
                <button class="btn-icon edit-project" title="Редактировать">
                    <svg viewBox="0 0 24 24" width="18" height="18">
                        <path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                    </svg>
                </button>
                <button class="btn-icon delete delete-project" title="Удалить">
                    <svg viewBox="0 0 24 24" width="18" height="18">
                        <path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');
    
    // Обработчики событий
    container.querySelectorAll('.edit-project').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.closest('.item-card').dataset.id;
            const project = projects.find(p => p.id === id);
            if (project) openProjectModal(project);
        });
    });
    
    container.querySelectorAll('.delete-project').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.closest('.item-card').dataset.id;
            deleteProject(id);
        });
    });
    
    updateCounts();
}

function renderPosts() {
    const container = document.getElementById('blog-list');
    const posts = getPosts();
    
    if (posts.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" width="48" height="48">
                    <path fill="currentColor" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-5 14H7v-2h7v2zm3-4H7v-2h10v2zm0-4H7V7h10v2z"/>
                </svg>
                <p>Нет статей. Добавьте первую!</p>
            </div>
        `;
        updateCounts();
        return;
    }
    
    container.innerHTML = posts.map(post => `
        <div class="item-card" data-id="${post.id}">
            <div class="item-info">
                <h3>${escapeHtml(post.title)}</h3>
                <div class="item-meta">
                    <span class="meta-tag">${formatDate(post.date)}</span>
                    ${post.tag ? `<span class="meta-tag category">${escapeHtml(post.tag)}</span>` : ''}
                </div>
            </div>
            <div class="item-actions">
                <button class="btn-icon edit-post" title="Редактировать">
                    <svg viewBox="0 0 24 24" width="18" height="18">
                        <path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
                    </svg>
                </button>
                <button class="btn-icon delete delete-post" title="Удалить">
                    <svg viewBox="0 0 24 24" width="18" height="18">
                        <path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                    </svg>
                </button>
            </div>
        </div>
    `).join('');
    
    // Обработчики событий
    container.querySelectorAll('.edit-post').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.closest('.item-card').dataset.id;
            const post = posts.find(p => p.id === id);
            if (post) openPostModal(post);
        });
    });
    
    container.querySelectorAll('.delete-post').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.closest('.item-card').dataset.id;
            deletePost(id);
        });
    });
    
    updateCounts();
}

function deleteProject(id) {
    if (!confirm('Удалить этот проект?')) return;
    
    let projects = getProjects();
    projects = projects.filter(p => p.id !== id);
    saveProjects(projects);
    renderProjects();
    showToast('Проект удалён', 'success');
}

function deletePost(id) {
    if (!confirm('Удалить эту статью?')) return;
    
    let posts = getPosts();
    posts = posts.filter(p => p.id !== id);
    savePosts(posts);
    renderPosts();
    showToast('Статья удалена', 'success');
}

/* ========================================
   НАСТРОЙКИ
======================================== */

function initSettings() {
    // Смена пароля
    document.getElementById('change-password-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const newPassword = document.getElementById('new-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        
        if (newPassword.length < 4) {
            showToast('Пароль должен быть минимум 4 символа', 'error');
            return;
        }
        
        if (newPassword !== confirmPassword) {
            showToast('Пароли не совпадают', 'error');
            return;
        }
        
        localStorage.setItem(CONFIG.storageKeys.password, newPassword);
        this.reset();
        showToast('Пароль изменён', 'success');
    });
    
    // Экспорт
    document.getElementById('export-btn').addEventListener('click', function() {
        const data = {
            projects: getProjects(),
            posts: getPosts(),
            exportDate: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `site-backup-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
        showToast('Данные экспортированы', 'success');
    });
    
    // Импорт
    document.getElementById('import-input').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = function(event) {
            try {
                const data = JSON.parse(event.target.result);
                
                if (data.projects) {
                    saveProjects(data.projects);
                }
                if (data.posts) {
                    savePosts(data.posts);
                }
                
                renderProjects();
                renderPosts();
                showToast('Данные импортированы', 'success');
            } catch (error) {
                showToast('Ошибка чтения файла', 'error');
            }
        };
        reader.readAsText(file);
        
        // Сбрасываем input
        this.value = '';
    });
    
    // Сброс данных
    document.getElementById('reset-btn').addEventListener('click', function() {
        if (!confirm('Вы уверены? Все данные будут удалены!')) return;
        if (!confirm('Точно удалить ВСЕ данные?')) return;
        
        localStorage.removeItem(CONFIG.storageKeys.projects);
        localStorage.removeItem(CONFIG.storageKeys.posts);
        
        saveProjects([]);
        savePosts([]);
        renderProjects();
        renderPosts();
        
        showToast('Все данные удалены', 'warning');
    });
}

/* ========================================
   УТИЛИТЫ
======================================== */

function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function getCategoryLabel(category) {
    const labels = {
        'web': 'Веб',
        'telegram': 'Telegram',
        'bot': 'Бот'
    };
    return labels[category] || category;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    container.appendChild(toast);
    
    // Удаляем через 3 секунды
    setTimeout(() => {
        toast.remove();
    }, 3000);
}