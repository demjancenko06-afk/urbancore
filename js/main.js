// main.js - Глобальна логіка, мобільне меню, хедер при скролі

document.addEventListener('DOMContentLoaded', function() {
    // ========== MOBILE MENU ==========
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav');
    const body = document.body;
    
    if (burger && nav) {
        burger.addEventListener('click', function(e) {
            e.stopPropagation();
            burger.classList.toggle('active');
            nav.classList.toggle('active');
            body.classList.toggle('menu-open');
        });
        
        // Закриття меню при кліку на посилання
        const navLinks = nav.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burger.classList.remove('active');
                nav.classList.remove('active');
                body.classList.remove('menu-open');
            });
        });
        
        // Закриття меню при кліку поза ним
        document.addEventListener('click', function(e) {
            if (nav.classList.contains('active') && 
                !nav.contains(e.target) && 
                !burger.contains(e.target)) {
                burger.classList.remove('active');
                nav.classList.remove('active');
                body.classList.remove('menu-open');
            }
        });
    }
    
    // ========== HEADER SCROLL HIDE/SHOW ==========
    const header = document.querySelector('.header');
    let lastScroll = 0;
    let scrollTimeout;
    
    if (header) {
        window.addEventListener('scroll', () => {
            clearTimeout(scrollTimeout);
            
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100 && currentScroll > lastScroll) {
                header.classList.add('header--hidden');
            } else {
                header.classList.remove('header--hidden');
            }
            
            lastScroll = currentScroll;
            
            scrollTimeout = setTimeout(() => {
                if (window.pageYOffset < 100) {
                    header.classList.remove('header--hidden');
                }
            }, 100);
        });
    }
    
    // ========== LOAD PROJECTS FROM JSON ==========
    async function loadProjects() {
        try {
            const response = await fetch('data/projects.json');
            if (!response.ok) throw new Error('Network error');
            const projects = await response.json();
            renderProjects(projects);
        } catch (error) {
            console.error('Помилка завантаження проєктів:', error);
            showErrorMessage('Не вдалося завантажити проєкти');
        }
    }
    
    function renderProjects(projects) {
        const container = document.getElementById('projects-list');
        if (!container) return;
        
        container.innerHTML = projects.map(project => `
            <div class="project-card" data-category="${project.category}" data-aos="fade-up">
                <div class="project-card__image">
                    <img src="${project.image}" alt="${project.title}">
                    <span class="project-card__category">${getCategoryLabel(project.category)}</span>
                </div>
                <div class="project-card__content">
                    <h3 class="project-card__title">${project.title}</h3>
                    <p class="project-card__location">${project.location || ''}</p>
                    <p class="project-card__desc">${project.description}${project.area ? ` • ${project.area}` : ''}</p>
                    <a href="#" class="project-card__link">Детальніше →</a>
                </div>
            </div>
        `).join('');
    }
    
    function getCategoryLabel(category) {
        const labels = {
            'commercial': 'Комерційний',
            'industrial': 'Промисловий',
            'residential': 'Житловий',
            'infrastructure': 'Інфраструктурний'
        };
        return labels[category] || category;
    }
    
    // ========== LOAD SERVICES FROM JSON ==========
    async function loadServices() {
        try {
            const response = await fetch('data/services.json');
            if (!response.ok) throw new Error('Network error');
            const services = await response.json();
            renderServices(services);
        } catch (error) {
            console.error('Помилка завантаження послуг:', error);
        }
    }
    
    function renderServices(services) {
        const container = document.getElementById('services-grid');
        if (!container) return;
        
        container.innerHTML = services.map(service => `
            <div class="service-card" data-aos="fade-up">
                <div class="service-card__content">
                    <h3>${service.title}</h3>
                    <p>${service.description}</p>
                </div>
            </div>
        `).join('');
    }
    
    // ========== PROJECT FILTERS ==========
    function setupFilters() {
        const filters = document.querySelectorAll('.filter-btn');
        if (!filters.length) return;
        
        filters.forEach(btn => {
            btn.addEventListener('click', () => {
                filters.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.dataset.filter;
                const projects = document.querySelectorAll('.project-card');
                
                projects.forEach(project => {
                    if (filter === 'all' || project.dataset.category === filter) {
                        project.style.display = 'block';
                    } else {
                        project.style.display = 'none';
                    }
                });
            });
        });
    }
    
    function showErrorMessage(message) {
        const container = document.getElementById('projects-list');
        if (container) {
            container.innerHTML = `<div class="error-message">${message}</div>`;
        }
    }
    
    // ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
    function setupSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    const headerOffset = 80;
                    const elementPosition = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // ========== INITIALIZATION ==========
    if (document.getElementById('projects-list')) {
        loadProjects();
        setupFilters();
    }
    
    if (document.getElementById('services-grid')) {
        loadServices();
    }
    
    setupSmoothScroll();
    
    // Handle hash links on page load
    if (window.location.hash) {
        setTimeout(() => {
            const target = document.querySelector(window.location.hash);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        }, 100);
    }
});