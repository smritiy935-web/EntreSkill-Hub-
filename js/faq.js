document.addEventListener('DOMContentLoaded', () => {
  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');

  if (faqItems.length > 0) {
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
  }
});
