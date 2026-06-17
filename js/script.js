document.addEventListener('DOMContentLoaded', () => {

  // 1. Mobile Menu Toggle
  const hamburger = document.getElementById('hamburger');
  const navContainer = document.querySelector('.nav-container');

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navContainer.classList.toggle('active');
    });
  }

  // 2. Sticky Navbar & Active Link
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Sticky Nav
    if (window.scrollY > 50) {
      if(navbar) navbar.classList.add('scrolled');
    } else {
      if(navbar) navbar.classList.remove('scrolled');
    }

    // Active Link Highlighting
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') && link.getAttribute('href').includes(`#${current}`) && current) {
        link.classList.add('active');
      }
    });
  });

  // 3. Dark Mode Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;
  
  if (themeToggle) {
    const icon = themeToggle.querySelector('i');

    // Check local storage
    if(localStorage.getItem('theme') === 'dark') {
      htmlEl.setAttribute('data-theme', 'dark');
      if(icon) icon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggle.addEventListener('click', () => {
      if (htmlEl.getAttribute('data-theme') === 'light') {
        htmlEl.setAttribute('data-theme', 'dark');
        if(icon) icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
      } else {
        htmlEl.setAttribute('data-theme', 'light');
        if(icon) icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
      }
    });
  }

  // 4. Scroll Reveal Animations (Intersection Observer)
  const reveals = document.querySelectorAll('.reveal');
  
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('active');
      
      // If it's a counter, animate it (dashboard logic handles this normally but we can call if exists)
      if (entry.target.classList.contains('dashboard-mockup') && typeof animateCounters === 'function') {
        animateCounters();
      }
      
      observer.unobserve(entry.target);
    });
  }, revealOptions);

  reveals.forEach(reveal => {
    revealOnScroll.observe(reveal);
  });

});
