// Initialize Lucide icons
lucide.createIcons();

// Mobile menu toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

mobileMenuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      // Close mobile menu if open
      mobileMenu.classList.add("hidden");
    }
  });
});

// Add scroll effect to navigation
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 100) {
    nav.classList.add("shadow-sm");
  } else {
    nav.classList.remove("shadow-sm");
  }
});

// Enhanced intersection observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Add animate class for scroll-triggered animations
      if (entry.target.classList.contains('animate-on-scroll')) {
        entry.target.classList.add('animate');
      }
      if (entry.target.classList.contains('card-animate')) {
        entry.target.classList.add('animate');
      }
      // Legacy animation support
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll(".animate-on-scroll, .card-animate, .card, section").forEach((el) => {
  // Don't override existing styles for elements with animation classes
  if (!el.classList.contains('animate-on-scroll') && !el.classList.contains('card-animate')) {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  }
  observer.observe(el);
});

// Badge animation trigger
const badgeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const badges = entry.target.querySelectorAll('.badge-animate');
      badges.forEach((badge, index) => {
        setTimeout(() => {
          badge.style.animationPlayState = 'running';
        }, index * 100);
      });
    }
  });
}, observerOptions);

// Observe sections containing badges
document.querySelectorAll('#skills, #projects').forEach((section) => {
  badgeObserver.observe(section);
});

// Initially pause badge animations
document.querySelectorAll('.badge-animate').forEach((badge) => {
  badge.style.animationPlayState = 'paused';
});


// Dark mode functionality
const darkModeToggle = document.querySelectorAll('#dark-mode-toggle, #dark-mode-toggle-mobile');
const html = document.documentElement;

// Check for saved dark mode preference
if (localStorage.getItem('darkMode') === 'enabled') {
    html.classList.add('dark');
}
darkModeToggle.forEach(toggle => { 
    toggle.addEventListener('click', () => {
        html.classList.toggle("dark");

        // Re-create icons after toggle to ensure proper display
        lucide.createIcons();

        // Save preference
        if (html.classList.contains("dark")) {
            localStorage.setItem("darkMode", "enabled");
        } else {
            localStorage.setItem("darkMode", "disabled");
        }
    
    });
});