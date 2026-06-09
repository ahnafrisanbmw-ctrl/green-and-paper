// ===== Green & Pepper - Interactive Script =====
document.addEventListener('DOMContentLoaded', () => {

  // Remove no-js class (also done in HTML head as fallback)
  document.documentElement.classList.remove('no-js');

  // ===== Preloader =====
  const preloader = document.getElementById('preloader');
  
  function hidePreloader() {
    if (preloader) preloader.classList.add('hidden');
  }
  
  window.addEventListener('load', () => setTimeout(hidePreloader, 600));
  setTimeout(hidePreloader, 2500); // Fallback


  // ===== Navbar Scroll Effect =====
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    const scrollY = window.scrollY;
    
    if (scrollY > 80) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }

    // Active nav link
    const offset = 150;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY + offset >= top && scrollY + offset < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();


  // ===== Mobile Navigation =====
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navOverlay = document.getElementById('navOverlay');

  function closeMobileNav() {
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', () => {
    const isActive = navMenu.classList.contains('active');
    if (isActive) {
      closeMobileNav();
    } else {
      navToggle.classList.add('active');
      navMenu.classList.add('active');
      navOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  });

  navOverlay.addEventListener('click', closeMobileNav);
  navLinks.forEach(link => link.addEventListener('click', closeMobileNav));


  // ===== Smooth Scroll =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });


  // ===== Back to Top =====
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  // ===== Menu Tab Filtering =====
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuCards = document.querySelectorAll('.menu-card');

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.dataset.category;
      let visibleIndex = 0;

      menuCards.forEach(card => {
        const show = category === 'all' || card.dataset.category === category;
        
        if (show) {
          card.style.display = '';
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          
          const delay = visibleIndex * 60;
          visibleIndex++;
          
          setTimeout(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, delay);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });


  // ===== Scroll Reveal Animation =====
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px -20px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for browsers without IntersectionObserver
    revealElements.forEach(el => el.classList.add('revealed'));
  }


  // ===== Counter Animation =====
  const statNumber = document.querySelector('.about-stat-number');
  if (statNumber) {
    let counted = false;
    
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !counted) {
          counted = true;
          let current = 0;
          const target = 16000;
          const duration = 2000;
          const increment = target / (duration / 16);
          
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            statNumber.textContent = Math.floor(current / 1000) + 'K+';
          }, 16);
        }
      });
    }, { threshold: 0.5 });

    counterObserver.observe(statNumber);
  }


  // ===== Testimonials Auto-Scroll =====
  const track = document.querySelector('.testimonials-track');
  if (track) {
    let pos = 0;
    let dir = 1;
    let autoScroll = true;

    function scrollTestimonials() {
      if (!autoScroll) return;
      pos += dir * 0.5;
      const max = track.scrollWidth - track.clientWidth;
      if (pos >= max) dir = -1;
      if (pos <= 0) dir = 1;
      track.scrollLeft = pos;
    }

    setInterval(scrollTestimonials, 30);

    track.addEventListener('mouseenter', () => { autoScroll = false; });
    track.addEventListener('mouseleave', () => { autoScroll = true; pos = track.scrollLeft; });
    track.addEventListener('touchstart', () => { autoScroll = false; }, { passive: true });
    track.addEventListener('touchend', () => {
      setTimeout(() => { autoScroll = true; pos = track.scrollLeft; }, 2000);
    });
  }


  // ===== Parallax on Hero Shapes =====
  const heroShapes = document.querySelectorAll('.hero .hero-shape');
  
  document.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 768) return; // Disable on mobile
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    heroShapes.forEach((shape, i) => {
      const speed = (i + 1) * 8;
      shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
  });

});
