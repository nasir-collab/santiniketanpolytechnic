document.addEventListener("DOMContentLoaded", () => {
  // 1. Scroll Reveals Setup
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("revealed");
      observer.unobserve(entry.target);
    });
  }, revealOptions);

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
    revealOnScroll.observe(el);
  });

  // 2. Stats Counter Animation
  const countOptions = { threshold: 0.5 };
  const countObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll('.stat-num');
        counters.forEach(counter => {
          const updateCount = () => {
            const target = +counter.getAttribute('data-val');
            const count = +counter.innerText;
            const inc = Math.max(1, Math.ceil(target / 40));

            if (count < target) {
              counter.innerText = count + inc;
              setTimeout(updateCount, 30);
            } else {
              counter.innerText = target;
            }
          };
          updateCount();
        });
        observer.unobserve(entry.target);
      }
    });
  }, countOptions);

  const statsSection = document.querySelector('.hero-stats');
  if (statsSection) countObserver.observe(statsSection);

  const statsGrid = document.querySelector('.stats-grid');
  if (statsGrid) countObserver.observe(statsGrid); // For the "Why Us" section counters

  // 3. Navbar Scroll Effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(5, 11, 20, 0.98)';
      navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.6)';
      navbar.style.borderBottom = '1px solid rgba(212, 175, 55, 0.2)';
    } else {
      navbar.style.background = 'rgba(5, 11, 20, 0.85)';
      navbar.style.boxShadow = 'none';
      navbar.style.borderBottom = '1px solid rgba(212, 175, 55, 0.1)';
    }
  });

  // 4. Mobile Menu Toggle
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelector('.nav-links');
  
  mobileMenu.addEventListener('click', () => {
    if (navLinks.style.display === 'flex') {
      navLinks.style.display = 'none';
    } else {
      navLinks.style.display = 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '80px';
      navLinks.style.left = '0';
      navLinks.style.right = '0';
      navLinks.style.background = 'rgba(5, 11, 20, 0.98)';
      navLinks.style.padding = '20px';
      navLinks.style.borderBottom = '1px solid rgba(212, 175, 55, 0.2)';
    }
  });

  // 5. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if(question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other items
        faqItems.forEach(otherItem => {
          otherItem.classList.remove('active');
        });

        // Toggle current item
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });
});
