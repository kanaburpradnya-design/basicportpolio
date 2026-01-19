// ==========================================
// MAIN JAVASCRIPT
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initNavbar();
    initHeroSection();
    loadProjects();
    loadExperience();
    loadSkills();
    loadContact();
    initFooter();
    initScrollAnimations();
});

// ==========================================
// LOADER
// ==========================================

function initLoader() {
    const loader = document.getElementById('loader');

    // Hide loader after a short delay
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1500);
}

// ==========================================
// NAVBAR
// ==========================================

function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navLinksContainer = document.querySelector('.nav-links');

    // Update navbar name
    document.getElementById('navName').textContent = PORTFOLIO_DATA.personal.name;

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active link on scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Mobile menu toggle
    mobileMenuToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });

    // Close mobile menu on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
        });
    });
}

// ==========================================
// HERO SECTION
// ==========================================

function initHeroSection() {
    const { personal } = PORTFOLIO_DATA;

    // Update static content
    document.getElementById('heroName').textContent = personal.name;
    document.getElementById('heroRole').textContent = personal.role;
    document.getElementById('heroDescription').textContent = personal.description;

    // Update resume button
    const resumeBtn = document.getElementById('resumeBtn');
    resumeBtn.href = personal.resumeFile;
}

// ==========================================
// PROJECTS SECTION
// ==========================================

function loadProjects() {
    const projectsGrid = document.getElementById('projectsGrid');

    PORTFOLIO_DATA.projects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.style.animationDelay = `${index * 0.1}s`;

        projectCard.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="project-image" onerror="this.src='https://via.placeholder.com/400x220/8b5cf6/ffffff?text=${encodeURIComponent(project.title)}'">
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                </div>
                <a href="${project.link}" target="_blank" class="project-link">
                    View Project →
                </a>
            </div>
        `;

        projectsGrid.appendChild(projectCard);
    });
}

// ==========================================
// EXPERIENCE SECTION
// ==========================================

function loadExperience() {
    const timeline = document.getElementById('timeline');

    PORTFOLIO_DATA.experience.forEach((item, index) => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.style.animationDelay = `${index * 0.1}s`;

        timelineItem.innerHTML = `
            <div class="timeline-content">
                <span class="timeline-date">${item.date}</span>
                <h3 class="timeline-title">${item.title}</h3>
                <p class="timeline-company">${item.company}</p>
                <p class="timeline-description">${item.description}</p>
            </div>
        `;

        timeline.appendChild(timelineItem);
    });
}

// ==========================================
// SKILLS SECTION
// ==========================================

function loadSkills() {
    const skillsGrid = document.getElementById('skillsGrid');

    PORTFOLIO_DATA.skills.forEach((skill, index) => {
        const skillCard = document.createElement('div');
        skillCard.className = 'skill-card';
        skillCard.style.animationDelay = `${index * 0.05}s`;

        skillCard.innerHTML = `
            <div class="skill-icon">${skill.icon}</div>
            <div class="skill-name">${skill.name}</div>
        `;

        skillsGrid.appendChild(skillCard);
    });
}

// ==========================================
// CONTACT SECTION
// ==========================================

function loadContact() {
    const contactInfo = document.getElementById('contactInfo');
    const contactSocial = document.getElementById('contactSocial');
    const { personal, social } = PORTFOLIO_DATA;

    // Contact info
    contactInfo.innerHTML = `
        <div class="contact-item">
            <span class="contact-icon">📧</span>
            <a href="mailto:${personal.email}" style="color: inherit; text-decoration: none;">${personal.email}</a>
        </div>
        <div class="contact-item">
            <span class="contact-icon">📱</span>
            <span>${personal.phone}</span>
        </div>
    `;

    // Social links
    social.forEach(link => {
        const socialLink = document.createElement('a');
        socialLink.href = link.url;
        socialLink.target = '_blank';
        socialLink.className = 'social-link';
        socialLink.title = link.name;
        socialLink.innerHTML = link.icon;

        contactSocial.appendChild(socialLink);
    });
}

// ==========================================
// FOOTER
// ==========================================

function initFooter() {
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    document.getElementById('footerName').textContent = PORTFOLIO_DATA.personal.name;
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards and timeline items
    const animatedElements = document.querySelectorAll(
        '.project-card, .timeline-item, .skill-card'
    );

    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ==========================================
// SMOOTH SCROLL
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
