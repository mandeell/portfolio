// Initialize Lucide icons
lucide.createIcons();

// Theme Management
class ThemeManager {
    constructor() {
        this.theme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        this.applyTheme();
        this.bindEvents();
    }

    applyTheme() {
        if (this.theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }

    toggle() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', this.theme);
        this.applyTheme();
        lucide.createIcons(); // Refresh icons after theme change
    }

    bindEvents() {
        const toggleButtons = document.querySelectorAll('#theme-toggle, #theme-toggle-mobile');
        toggleButtons.forEach(button => {
            button.addEventListener('click', () => this.toggle());
        });
    }
}

// Mobile Menu Management
class MobileMenu {
    constructor() {
        this.menuBtn = document.getElementById('mobile-menu-btn');
        this.menu = document.getElementById('mobile-menu');
        this.init();
    }

    init() {
        this.bindEvents();
    }

    toggle() {
        this.menu.classList.toggle('hidden');
    }

    close() {
        this.menu.classList.add('hidden');
    }

    bindEvents() {
        this.menuBtn.addEventListener('click', () => this.toggle());
        
        // Close menu when clicking on links
        const menuLinks = this.menu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => this.close());
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.menuBtn.contains(e.target) && !this.menu.contains(e.target)) {
                this.close();
            }
        });
    }
}

// Typing Animation
class TypingAnimation {
    constructor(element, texts, speed = 100) {
        this.element = element;
        this.texts = texts;
        this.speed = speed;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        this.init();
    }

    init() {
        this.type();
    }

    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }

        let typeSpeed = this.speed;

        if (this.isDeleting) {
            typeSpeed /= 2;
        }

        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = 2000; // Pause at end
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500; // Pause before next text
        }

        setTimeout(() => this.type(), typeSpeed);
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.observer = null;
        this.init();
    }

    init() {
        this.createObserver();
        this.observeElements();
        this.animateSkillBars();
    }

    createObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    
                    // Trigger skill bar animations
                    if (entry.target.classList.contains('skill-category')) {
                        this.animateSkillBarsInSection(entry.target);
                    }
                    
                    // Trigger stagger animations
                    if (entry.target.classList.contains('stagger-container')) {
                        this.animateStaggerItems(entry.target);
                    }
                }
            });
        }, options);
    }

    observeElements() {
        const elements = document.querySelectorAll('.animate-on-scroll, .skill-category, .stagger-container');
        elements.forEach(el => {
            el.classList.add('animate-on-scroll');
            this.observer.observe(el);
        });
    }

    animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.setProperty('--skill-width', width);
            bar.style.width = '0%';
        });
    }

    animateSkillBarsInSection(section) {
        const skillBars = section.querySelectorAll('.skill-progress');
        skillBars.forEach((bar, index) => {
            setTimeout(() => {
                const targetWidth = bar.style.width || bar.getAttribute('style')?.match(/width:\s*(\d+%)/)?.[1] || '0%';
                bar.style.width = targetWidth;
            }, index * 200);
        });
    }

    animateStaggerItems(container) {
        const items = container.querySelectorAll('.stagger-item');
        items.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('animate');
            }, index * 100);
        });
    }
}

// Smooth Scrolling
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// Navbar Scroll Effect
class NavbarScroll {
    constructor() {
        this.navbar = document.querySelector('nav');
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > 100) {
                this.navbar.classList.add('shadow-lg');
                this.navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                
                if (document.documentElement.classList.contains('dark')) {
                    this.navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.95)';
                }
            } else {
                this.navbar.classList.remove('shadow-lg');
                this.navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.8)';
                
                if (document.documentElement.classList.contains('dark')) {
                    this.navbar.style.backgroundColor = 'rgba(15, 23, 42, 0.8)';
                }
            }
            
            // Hide/show navbar on scroll
            if (currentScrollY > lastScrollY && currentScrollY > 200) {
                this.navbar.style.transform = 'translateY(-100%)';
            } else {
                this.navbar.style.transform = 'translateY(0)';
            }
            
            lastScrollY = currentScrollY;
        });
    }
}

// Contact Form Handler
class ContactForm {
    constructor() {
        this.form = document.querySelector('#contact form');
        this.init();
    }

    init() {
        if (this.form) {
            this.bindEvents();
        }
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }

    async handleSubmit() {
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        // Show loading state
        const submitBtn = this.form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<div class="spinner mr-2"></div>Sending...';
        submitBtn.disabled = true;
        
        try {
            // Simulate API call (replace with actual endpoint)
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Show success message
            this.showMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
            this.form.reset();
        } catch (error) {
            // Show error message
            this.showMessage('Failed to send message. Please try again.', 'error');
        } finally {
            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    showMessage(message, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `p-4 rounded-lg mb-4 ${type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`;
        messageDiv.textContent = message;
        
        this.form.insertBefore(messageDiv, this.form.firstChild);
        
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }
}

// CV Download Handler
class CVDownload {
    constructor() {
        this.downloadBtn = document.getElementById('download-cv');
        this.init();
    }

    init() {
        if (this.downloadBtn) {
            this.bindEvents();
        }
    }

    bindEvents() {
        this.downloadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.downloadCV();
        });
    }

    downloadCV() {
        // Create a simple CV content (in a real app, you'd have a PDF file)
        const cvContent = this.generateCVContent();
        const blob = new Blob([cvContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Nelson_Okiki_CV.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        // Show download notification
        this.showDownloadNotification();
    }

    generateCVContent() {
        return `
NELSON OKIKI
Python Web Developer
Email: nelsonokiki@gmail.com
GitHub: https://github.com/mandeell
Twitter: @Hon_okiki

SUMMARY
Passionate Python web developer with expertise in Flask, Django, and FastAPI.
Experienced in building scalable web applications with modern architecture and clean code practices.

TECHNICAL SKILLS
- Python Frameworks: Flask, Django, FastAPI
- Databases: PostgreSQL, SQLite, MongoDB
- Frontend: HTML5, CSS3, JavaScript, Bootstrap, Tailwind CSS
- Tools: Git, Docker, AWS, Heroku
- Other: REST APIs, Authentication, Database Design

PROJECTS
1. Mandel Blog Complete
   - Complete Flask blog application with user authentication
   - Features: CRUD operations, secure routes, session management
   - Technologies: Flask, SQLAlchemy, HTML/CSS

2. Django Blog Platform
   - Modern blog platform with admin panel
   - Features: User management, responsive design
   - Technologies: Django, PostgreSQL, Bootstrap

3. Hotel Booking System
   - Comprehensive booking system with room management
   - Features: Reservation handling, payment integration
   - Technologies: Python, HTML/CSS, JavaScript

4. Flask Authentication App
   - Secure authentication system
   - Features: Login/logout, password hashing, session management
   - Technologies: Flask, Flask-Login, Security

EXPERIENCE
Python Web Developer (Freelance) - 2022 to Present
- Developing custom web applications using Flask, Django, and FastAPI
- Specialized in building RESTful APIs and authentication systems
- Focus on clean code, modern architecture, and user experience

Backend Developer (KodeCamp) - 2024
- Completed intensive Python programming bootcamp
- Worked on various projects and programming challenges
- Strengthened problem-solving and development skills

EDUCATION & CERTIFICATIONS
Python Web Development (Self-Taught) - 2021 to Present
- Mastered Flask, Django, and FastAPI through hands-on projects
- Built multiple full-stack applications with modern development practices
- Continuous learning and staying updated with latest technologies
        `.trim();
    }

    showDownloadNotification() {
        const notification = document.createElement('div');
        notification.className = 'fixed top-20 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform translate-x-full transition-transform duration-300';
        notification.innerHTML = `
            <div class="flex items-center">
                <i data-lucide="check-circle" class="w-5 h-5 mr-2"></i>
                CV downloaded successfully!
            </div>
        `;
        
        document.body.appendChild(notification);
        lucide.createIcons();
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Particle Background (Optional Enhancement)
class ParticleBackground {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.particles = [];
        this.init();
    }

    init() {
        this.createCanvas();
        this.createParticles();
        this.animate();
        this.bindEvents();
    }

    createCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '-1';
        this.canvas.style.opacity = '0.1';
        
        document.body.appendChild(this.canvas);
        this.ctx = this.canvas.getContext('2d');
        this.resize();
    }

    createParticles() {
        const particleCount = Math.floor((window.innerWidth * window.innerHeight) / 15000);
        
        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // Wrap around edges
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = '#3b82f6';
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    bindEvents() {
        window.addEventListener('resize', () => this.resize());
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize core functionality
    new ThemeManager();
    new MobileMenu();
    new SmoothScroll();
    new NavbarScroll();
    new ScrollAnimations();
    new ContactForm();
    new CVDownload();
    
    // Initialize typing animation
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        new TypingAnimation(typingElement, [
            'Flask Applications',
            'Django Websites',
            'FastAPI Services',
            'REST APIs',
            'Web Solutions'
        ]);
    }
    
    // Initialize particle background (optional - can be disabled for performance)
    // new ParticleBackground();
    
    // Add loading complete class
    document.body.classList.add('loaded');
});

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Add some interactive easter eggs
document.addEventListener('keydown', (e) => {
    // Konami code easter egg
    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    if (!window.konamiIndex) window.konamiIndex = 0;
    
    if (e.keyCode === konamiCode[window.konamiIndex]) {
        window.konamiIndex++;
        if (window.konamiIndex === konamiCode.length) {
            // Easter egg activated!
            document.body.style.animation = 'rainbow 2s infinite';
            setTimeout(() => {
                document.body.style.animation = '';
                window.konamiIndex = 0;
            }, 5000);
        }
    } else {
        window.konamiIndex = 0;
    }
});

// Add rainbow animation for easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);