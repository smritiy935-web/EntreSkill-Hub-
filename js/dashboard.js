document.addEventListener('DOMContentLoaded', () => {

  // Animated Counters
  let countersAnimated = false;
  
  window.animateCounters = function() {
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

  // If dashboard is immediately visible
  const dashMockup = document.querySelector('.dashboard-mockup');
  if (dashMockup && dashMockup.classList.contains('active')) {
    animateCounters();
  }

  // Skill Profiling & Dynamic Business Ideas
  const allIdeas = [
    { title: 'Tiffin Service', skill: 'Cooking', desc: 'Start a local home-cooked meal delivery service for working professionals.', cost: '$200', difficulty: 'Low', tags: ['Food', 'Low Cost'], img: 'https://images.unsplash.com/photo-1556910103-1c02745a8019?auto=format&fit=crop&w=400&q=80' },
    { title: 'Custom Bakery', skill: 'Cooking', desc: 'Bake custom cakes and pastries for birthdays, weddings, and events.', cost: '$400', difficulty: 'Medium', tags: ['Food', 'Creative'], img: 'https://images.unsplash.com/photo-1557925923-33b251bec854?auto=format&fit=crop&w=400&q=80' },
    { title: 'Tailoring Business', skill: 'Tailoring', desc: 'Custom clothing, alterations, and boutique design studio.', cost: '$500', difficulty: 'Medium', tags: ['Craft', 'Medium Cost'], img: 'https://images.unsplash.com/photo-1584288019487-6e65a7f23fcb?auto=format&fit=crop&w=400&q=80' },
    { title: 'Digital Marketing Agency', skill: 'Tech', desc: 'Help local businesses grow their online presence and sales.', cost: '$100', difficulty: 'Medium', tags: ['Tech', 'High Growth'], img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=400&q=80' },
    { title: 'Web Development Freelancer', skill: 'Tech', desc: 'Build custom websites and web applications for small businesses.', cost: '$50', difficulty: 'High', tags: ['Tech', 'High Margin'], img: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80' },
    { title: 'Handmade Crafts Store', skill: 'Art', desc: 'Sell your handmade art and crafts online via Etsy or local markets.', cost: '$150', difficulty: 'Low', tags: ['Art', 'Creative'], img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=400&q=80' },
    { title: 'Appliance Repair Service', skill: 'Repair', desc: 'Offer local repair services for household appliances and electronics.', cost: '$300', difficulty: 'Medium', tags: ['Service', 'Local'], img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=400&q=80' }
  ];

  const skillForm = document.getElementById('skill-form');
  const ideasContainer = document.getElementById('ideas-container');

  if (skillForm && ideasContainer) {
    window.renderIdeas = function(ideas) {
      ideasContainer.innerHTML = '';
      ideas.forEach((idea, index) => {
        const delayClass = index % 3 === 1 ? 'delay-1' : index % 3 === 2 ? 'delay-2' : '';
        const badgeHTML = idea.tags.map(tag => {
          const colors = ['badge-orange', 'badge-green', 'badge-purple', 'badge-blue'];
          const randomColor = colors[Math.abs(tag.charCodeAt(0)) % colors.length];
          return `<span class="badge ${randomColor}">${tag}</span>`;
        }).join('');

        const card = `
          <div class="idea-card reveal active ${delayClass}">
            <div class="idea-img" style="background-image: url('${idea.img}');"></div>
            <div class="idea-content">
              <div class="idea-badges">${badgeHTML}</div>
              <h3>${idea.title}</h3>
              <p>${idea.desc}</p>
              <div class="idea-meta">
                <div><i class="fa-solid fa-wallet"></i> Est. Cost: ${idea.cost}</div>
                <div><i class="fa-solid fa-gauge"></i> Difficulty: ${idea.difficulty}</div>
              </div>
              <a href="../index.html#roadmap" class="btn btn-outline btn-full">View Roadmap</a>
            </div>
          </div>
        `;
        ideasContainer.insertAdjacentHTML('beforeend', card);
      });
    }

    renderIdeas(allIdeas);

    skillForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const selectedSkill = document.getElementById('skill-select').value;
      if (selectedSkill) {
        const filtered = allIdeas.filter(idea => idea.skill === selectedSkill);
        renderIdeas(filtered.length ? filtered : allIdeas);
      } else {
        renderIdeas(allIdeas);
      }
    });
  }
});
