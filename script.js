/* 
  ==============================================================
  DEPRECATED: This file is no longer used by the application!
  Please edit the files inside the "js/" folder instead:
  - js/script.js (for navbar, dark mode, animations)
  - js/dashboard.js (for business ideas and counters)
  - js/faq.js (for faq logic)
  ==============================================================
*/
document.addEventListener('DOMContentLoaded', () => {

  // 1. Mobile Menu Toggle
  const hamburger = document.getElementById('hamburger');
  const navContainer = document.querySelector('.nav-container');

  hamburger.addEventListener('click', () => {
    navContainer.classList.toggle('active');
  });

  // 2. Sticky Navbar & Active Link
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Sticky Nav
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active Link Highlighting
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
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

  // 3. Dark Mode Toggle
  const themeToggle = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;
  const icon = themeToggle.querySelector('i');

  // Check local storage
  if(localStorage.getItem('theme') === 'dark') {
    htmlEl.setAttribute('data-theme', 'dark');
    icon.classList.replace('fa-moon', 'fa-sun');
  }

  themeToggle.addEventListener('click', () => {
    if (htmlEl.getAttribute('data-theme') === 'light') {
      htmlEl.setAttribute('data-theme', 'dark');
      icon.classList.replace('fa-moon', 'fa-sun');
      localStorage.setItem('theme', 'dark');
    } else {
      htmlEl.setAttribute('data-theme', 'light');
      icon.classList.replace('fa-sun', 'fa-moon');
      localStorage.setItem('theme', 'light');
    }
  });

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
      
      // If it's a counter, animate it
      if (entry.target.classList.contains('dashboard-mockup')) {
        animateCounters();
      }
      
      observer.unobserve(entry.target);
    });
  }, revealOptions);

  reveals.forEach(reveal => {
    revealOnScroll.observe(reveal);
  });

  // 5. FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      // Close others
      faqItems.forEach(i => {
        if (i !== item) i.classList.remove('active');
      });
      // Toggle current
      item.classList.toggle('active');
    });
  });

  // 6. Animated Counters (Dashboard Section)
  let countersAnimated = false;
  
  function animateCounters() {
    if (countersAnimated) return;
    
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const duration = 2000; // ms
      const increment = target / (duration / 16); // 60fps
      
      let current = 0;
      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.innerText = Math.ceil(current);
          requestAnimationFrame(updateCounter);
        } else {
          counter.innerText = target;
        }
      };
      updateCounter();
    });
    
    countersAnimated = true;
  }

  // 7. Modals
  const modalTriggers = document.querySelectorAll('[data-modal]');
  const closeBtns = document.querySelectorAll('.close-modal');
  const overlays = document.querySelectorAll('.modal-overlay');

  modalTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = btn.getAttribute('data-modal');
      document.getElementById(modalId).classList.add('active');
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-overlay').classList.remove('active');
    });
  });

  overlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if(e.target === overlay) {
        overlay.classList.remove('active');
      }
    });
  });

  // 8. Skill Profiling & Dynamic Business Ideas
  const allIdeas = [
    {
      title: 'Tiffin Service',
      skill: 'Cooking',
      desc: 'Start a local home-cooked meal delivery service for working professionals.',
      cost: '$200',
      difficulty: 'Low',
      tags: ['Food', 'Low Cost'],
      img: 'https://images.unsplash.com/photo-1780504863041-931cbb1d9694?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VGlmZmluJTIwU2VydmljZXxlbnwwfHwwfHx8MA%3D%3D'
    },
    {
      title: 'Custom Bakery',
      skill: 'Cooking',
      desc: 'Bake custom cakes and pastries for birthdays, weddings, and events.',
      cost: '$400',
      difficulty: 'Medium',
      tags: ['Food', 'Creative'],
      img: 'https://plus.unsplash.com/premium_photo-1664303999403-7db8deeef04a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Q3VzdG9tJTIwQmFrZXJ5fGVufDB8fDB8fHww'
    },
    {
      title: 'Tailoring Business',
      skill: 'Tailoring',
      desc: 'Custom clothing, alterations, and boutique design studio.',
      cost: '$500',
      difficulty: 'Medium',
      tags: ['Craft', 'Medium Cost'],
      img: 'https://plus.unsplash.com/premium_photo-1682089748132-d9bda2c7a220?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8VGFpbG9yaW5nJTIwQnVzaW5lc3N8ZW58MHx8MHx8fDA%3D'
    },
    {
      title: 'Digital Marketing Agency',
      skill: 'Tech',
      desc: 'Help local businesses grow their online presence and sales.',
      cost: '$100',
      difficulty: 'Medium',
      tags: ['Tech', 'High Growth'],
      img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Web Development Freelancer',
      skill: 'Tech',
      desc: 'Build custom websites and web applications for small businesses.',
      cost: '$50',
      difficulty: 'High',
      tags: ['Tech', 'High Margin'],
      img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Handmade Crafts Store',
      skill: 'Art',
      desc: 'Sell your handmade art and crafts online via Etsy or local markets.',
      cost: '$150',
      difficulty: 'Low',
      tags: ['Art', 'Creative'],
      img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Appliance Repair Service',
      skill: 'Repair',
      desc: 'Offer local repair services for household appliances and electronics.',
      cost: '$300',
      difficulty: 'Medium',
      tags: ['Service', 'Local'],
      img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80'
    }
  ];

  const skillForm = document.getElementById('skill-form');
  const ideasContainer = document.getElementById('ideas-container');

  // Initial render of all ideas
  renderIdeas(allIdeas);

  skillForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const selectedSkill = document.getElementById('skill-select').value;
    
    // Smooth scroll to ideas
    document.getElementById('ideas').scrollIntoView({ behavior: 'smooth' });

    if (selectedSkill) {
      const filtered = allIdeas.filter(idea => idea.skill === selectedSkill);
      renderIdeas(filtered.length ? filtered : allIdeas); // fallback if none match
    } else {
      renderIdeas(allIdeas);
    }
  });

  function renderIdeas(ideas) {
    ideasContainer.innerHTML = '';
    
    ideas.forEach((idea, index) => {
      const delayClass = index % 3 === 1 ? 'delay-1' : index % 3 === 2 ? 'delay-2' : '';
      
      const badgeHTML = idea.tags.map(tag => {
        const colors = ['badge-orange', 'badge-green', 'badge-purple', 'badge-blue'];
        // Provide a consistent color based on the tag string to avoid flicker on re-render,
        // but for simplicity we'll just pick based on index
        const randomColor = colors[Math.abs(tag.charCodeAt(0)) % colors.length];
        return `<span class="badge ${randomColor}">${tag}</span>`;
      }).join('');

      const card = `
        <div class="idea-card reveal active ${delayClass}">
          <div class="idea-img" style="background-image: url('${idea.img}');"></div>
          <div class="idea-content">
            <div class="idea-badges">
              ${badgeHTML}
            </div>
            <h3>${idea.title}</h3>
            <p>${idea.desc}</p>
            <div class="idea-meta">
              <div><i class="fa-solid fa-wallet"></i> Est. Cost: ${idea.cost}</div>
              <div><i class="fa-solid fa-gauge"></i> Difficulty: ${idea.difficulty}</div>
            </div>
            <a href="#roadmap" class="btn btn-outline btn-full">View Roadmap</a>
          </div>
        </div>
      `;
      ideasContainer.insertAdjacentHTML('beforeend', card);
    });
  }

});
