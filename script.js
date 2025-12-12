/* ========================================
   ИНИЦИАЛИЗАЦИЯ ПРИ ЗАГРУЗКЕ
======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // Запускаем все модули
    initMatrixRain();
    initCursorParticles();
    initTypewriter();
    initBurgerMenu();
    initScrollAnimations();
    initCounters();
    initNavbarScroll();
    renderProjects();
    renderBlog();
    initPortfolioFilters();
    
});

/* ========================================
   МАТРИЧНЫЙ ДОЖДЬ
======================================== */

function initMatrixRain() {
    const canvas = document.getElementById('matrix-rain');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    // Размеры canvas
    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);
    
    // Символы для дождя
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ<>/{}[]();:=+-*&^%$#@!';
    const charArray = chars.split('');
    
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    
    // Позиции капель
    const drops = [];
    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100;
    }
    
    // Анимация
    function draw() {
        // Полупрозрачный фон для эффекта следа
        ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Зелёный цвет символов
        ctx.fillStyle = '#00ff41';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            // Случайный символ
            const char = charArray[Math.floor(Math.random() * charArray.length)];
            
            // Рисуем символ
            ctx.fillText(char, i * fontSize, drops[i] * fontSize);
            
            // Сброс капли
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            
            drops[i]++;
        }
    }
    
    setInterval(draw, 50);
}

/* ========================================
   ЧАСТИЦЫ ЗА КУРСОРОМ
======================================== */

function initCursorParticles() {
    const container = document.getElementById('cursor-particles');
    if (!container) return;
    
    let isEnabled = window.innerWidth > 768;
    let lastX = 0;
    let lastY = 0;
    let throttle = 0;
    
    window.addEventListener('resize', () => {
        isEnabled = window.innerWidth > 768;
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!isEnabled) return;
        
        // Throttle для производительности
        throttle++;
        if (throttle % 3 !== 0) return;
        
        // Проверяем, что курсор двигается
        const distance = Math.sqrt(Math.pow(e.clientX - lastX, 2) + Math.pow(e.clientY - lastY, 2));
        if (distance < 10) return;
        
        lastX = e.clientX;
        lastY = e.clientY;
        
        createParticle(e.clientX, e.clientY);
    });
    
    function createParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Случайное смещение
        const offsetX = (Math.random() - 0.5) * 20;
        const offsetY = (Math.random() - 0.5) * 20;
        
        particle.style.left = (x + offsetX) + 'px';
        particle.style.top = (y + offsetY) + 'px';
        particle.style.width = (Math.random() * 4 + 2) + 'px';
        particle.style.height = particle.style.width;
        
        container.appendChild(particle);
        
        // Удаляем частицу после анимации
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

/* ========================================
   ЭФФЕКТ ПЕЧАТАЮЩЕЙСЯ МАШИНКИ
======================================== */

function initTypewriter() {
    const element = document.getElementById('typewriter');
    if (!element) return;
    
    const text = "IT-решения со скоростью мысли";
    let index = 0;
    const speed = 80;
    
    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }
    
    // Запуск с задержкой
    setTimeout(type, 800);
}

/* ========================================
   БУРГЕР-МЕНЮ
======================================== */

function initBurgerMenu() {
    const burger = document.querySelector('.burger');
    const navMenu = document.querySelector('.nav-menu');
    const body = document.body;
    
    if (!burger || !navMenu) return;
    
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        navMenu.classList.toggle('active');
        body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Закрытие при клике на ссылку
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            navMenu.classList.remove('active');
            body.style.overflow = '';
        });
    });
}

/* ========================================
   АНИМАЦИИ ПРИ СКРОЛЛЕ
======================================== */

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                // Задержка для каскадного эффекта
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
            }
        });
    }, observerOptions);
    
    // Наблюдаем за элементами
    document.querySelectorAll('.fade-up').forEach((el, index) => {
        if (!el.dataset.delay) {
            el.dataset.delay = index * 100;
        }
        observer.observe(el);
    });
}

/* ========================================
   АНИМИРОВАННЫЕ СЧЁТЧИКИ
======================================== */

function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    if (counters.length === 0) return;
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
    
    function animateCounter(element) {
        const target = parseInt(element.dataset.count);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, 16);
    }
}

/* ========================================
   НАВБАР ПРИ СКРОЛЛЕ
======================================== */

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Добавляем класс при скролле
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/* ========================================
   ПОЛУЧЕНИЕ ДАННЫХ ИЗ LOCALSTORAGE
======================================== */

function getProjects() {
    const data = localStorage.getItem('site_projects');
    if (data) {
        return JSON.parse(data);
    }
    
    // Если данных нет — возвращаем дефолтные
    return [
        {
            id: '1',
            title: "Mindspace-ai Bot",
            description: "Telegram-бот психолог с AI. Помогает пользователям разобраться в своих эмоциях и мыслях.",
            tags: ["Python", "Telegram API", "OpenAI"],
            category: "telegram",
            link: "https://t.me/Mindspaceaisergio_bot",
            github: "https://github.com/sergiodecaux/mindspace-ai"
        },
        {
            id: '2',
            title: "Портал для фрилансеров",
            description: "Веб-платформа для поиска проектов и исполнителей с системой рейтингов и безопасных сделок.",
            tags: ["React", "Node.js", "MongoDB"],
            category: "web",
            link: "",
            github: ""
        },
        {
            id: '3',
            title: "Бот-ассистент для магазина",
            description: "Автоматизация заказов и поддержки клиентов. Интеграция с CRM и платёжными системами.",
            tags: ["Python", "aiogram", "Redis"],
            category: "bot",
            link: "",
            github: ""
        },
        {
            id: '4',
            title: "Мини-приложение доставки",
            description: "Telegram Mini App для заказа еды с корзиной, оплатой и отслеживанием курьера в реальном времени.",
            tags: ["JavaScript", "Telegram Mini App", "Firebase"],
            category: "telegram",
            link: "",
            github: ""
        },
        {
            id: '5',
            title: "Лендинг IT-агентства",
            description: "Современный адаптивный сайт с анимациями, формой заявки и интеграцией с CRM.",
            tags: ["HTML", "CSS", "JavaScript"],
            category: "web",
            link: "",
            github: ""
        },
        {
            id: '6',
            title: "Бот для записи на услуги",
            description: "Система онлайн-записи с календарём, напоминаниями и синхронизацией с Google Calendar.",
            tags: ["Node.js", "Telegraf", "MySQL"],
            category: "bot",
            link: "",
            github: ""
        }
    ];
}

function getPosts() {
    const data = localStorage.getItem('site_posts');
    if (data) {
        return JSON.parse(data);
    }
    
    // Если данных нет — возвращаем дефолтные
    return [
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
            title: "5 ошибок при создании Telegram-ботов (и как их избежать)",
            date: "2024-12-25",
            tag: "Боты",
            url: ""
        },
        {
            id: '4',
            title: "Python vs Node.js для ботов: что выбрать в 2025",
            date: "2024-12-18",
            tag: "Обзор",
            url: ""
        }
    ];
}

/* ========================================
   РЕНДЕР ПРОЕКТОВ
======================================== */

function renderProjects(filter = 'all') {
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;
    
    const projects = getProjects();
    
    // Фильтрация
    const filteredProjects = filter === 'all' 
        ? projects 
        : projects.filter(p => p.category === filter);
    
    // Проверка на пустой результат
    if (filteredProjects.length === 0) {
        grid.innerHTML = `
            <div class="no-projects" style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-secondary); border: 1px dashed var(--border-color);">
                Проекты в этой категории скоро появятся...
            </div>
        `;
        return;
    }
    
    // Генерация HTML
    grid.innerHTML = filteredProjects.map((project, index) => {
        const tagsHTML = project.tags
            .map(tag => `<span class="tag">${escapeHtml(tag)}</span>`)
            .join('');
        
        let linksHTML = '';
        
        if (project.link) {
            linksHTML += `
                <a href="${project.link}" target="_blank" class="project-link">
                    Смотреть <span class="arrow">→</span>
                </a>
            `;
        }
        
        if (project.github) {
            linksHTML += `
                <a href="${project.github}" target="_blank" class="project-link">
                    GitHub <span class="arrow">→</span>
                </a>
            `;
        }
        
        // Если нет ссылок
        if (!linksHTML) {
            linksHTML = `<span class="project-link" style="opacity: 0.5;">Скоро...</span>`;
        }
        
        return `
            <div class="project-card fade-up" data-delay="${index * 100}" data-category="${project.category}">
                <span class="project-number">// 0${index + 1}</span>
                <h3 class="project-title">${escapeHtml(project.title)}</h3>
                <p class="project-description">${escapeHtml(project.description)}</p>
                <div class="project-tags">${tagsHTML}</div>
                <div class="project-links">${linksHTML}</div>
            </div>
        `;
    }).join('');
    
    // Реинициализация анимаций для новых элементов
    initScrollAnimations();
}

/* ========================================
   РЕНДЕР БЛОГА
======================================== */

function renderBlog() {
    const container = document.querySelector('.blog-list');
    if (!container) return;
    
    const posts = getPosts();
    
    if (posts.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: var(--text-secondary); border: 1px dashed var(--border-color);">
                Статьи скоро появятся...
            </div>
        `;
        return;
    }
    
    container.innerHTML = posts.map(post => {
        const date = new Date(post.date).toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
        
        const url = post.url || '#';
        
        return `
            <a href="${url}" class="blog-item fade-up" ${post.url ? 'target="_blank"' : ''}>
                <div class="blog-meta">
                    <span class="blog-date">${date}</span>
                    ${post.tag ? `<span class="blog-tag">${escapeHtml(post.tag)}</span>` : ''}
                </div>
                <h3 class="blog-title">${escapeHtml(post.title)}</h3>
                <span class="blog-arrow">
                    <svg viewBox="0 0 24 24" width="20" height="20">
                        <path fill="none" stroke="currentColor" stroke-width="2" d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                </span>
            </a>
        `;
    }).join('');
    
    // Реинициализация анимаций
    initScrollAnimations();
}

/* ========================================
   ФИЛЬТРЫ ПОРТФОЛИО
======================================== */

function initPortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    if (filterButtons.length === 0) return;
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Убираем active у всех
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Добавляем active текущей
            this.classList.add('active');
            
            // Рендерим с фильтром
            const filter = this.dataset.filter;
            renderProjects(filter);
        });
    });
}

/* ========================================
   ПЛАВНЫЙ СКРОЛЛ ДЛЯ ЯКОРЕЙ
======================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        
        const target = document.querySelector(href);
        if (target) {
            const offset = 80; // Высота навбара
            const position = target.offsetTop - offset;
            
            window.scrollTo({
                top: position,
                behavior: 'smooth'
            });
        }
    });
});

/* ========================================
   ЭФФЕКТ ПАРАЛЛАКСА ДЛЯ HERO
======================================== */

window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    const scrolled = window.pageYOffset;
    const heroContent = hero.querySelector('.hero-content');
    
    if (heroContent && scrolled < window.innerHeight) {
        heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.8;
    }
});

/* ========================================
   УТИЛИТЫ
======================================== */

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/* ========================================
   КОНСОЛЬНОЕ СООБЩЕНИЕ 😎
======================================== */

console.log(`
%c
   ██████╗ ███████╗██╗   ██╗
   ██╔══██╗██╔════╝██║   ██║
   ██║  ██║█████╗  ██║   ██║
   ██║  ██║██╔══╝  ╚██╗ ██╔╝
   ██████╔╝███████╗ ╚████╔╝ 
   ╚═════╝ ╚══════╝  ╚═══╝  
   
%c👋 Привет, любопытный разработчик!
%cЭтот сайт создан с помощью AI.
%cИнтересно? Напиши мне в Telegram!
`, 
'color: #00ff41; font-family: monospace;',
'color: #fff; font-size: 14px;',
'color: #888; font-size: 12px;',
'color: #00ff41; font-size: 12px;'
);