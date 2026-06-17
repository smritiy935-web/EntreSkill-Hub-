document.addEventListener('DOMContentLoaded', () => {

  // Skill Profiling & Dynamic Business Ideas
  const allIdeas = [
    { title: 'Tiffin Service', skill: 'Cooking', desc: 'Start a local home-cooked meal delivery service for working professionals.', cost: '$200', difficulty: 'Low', tags: ['Food', 'Low Cost'], img: 'https://images.unsplash.com/photo-1780504863041-931cbb1d9694?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8VGlmZmluJTIwU2VydmljZXxlbnwwfHwwfHx8MA%3D%3D' },
    { title: 'Custom Bakery', skill: 'Cooking', desc: 'Bake custom cakes and pastries for birthdays, weddings, and events.', cost: '$400', difficulty: 'Medium', tags: ['Food', 'Creative'], img: 'https://plus.unsplash.com/premium_photo-1664303999403-7db8deeef04a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Q3VzdG9tJTIwQmFrZXJ5fGVufDB8fDB8fHww' },
    { title: 'Tailoring Business', skill: 'Tailoring', desc: 'Custom clothing, alterations, and boutique design studio.', cost: '$500', difficulty: 'Medium', tags: ['Craft', 'Medium Cost'], img: 'https://plus.unsplash.com/premium_photo-1682089748132-d9bda2c7a220?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8VGFpbG9yaW5nJTIwQnVzaW5lc3N8ZW58MHx8MHx8fDA%3D' },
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
