const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', async function(event) {
    event.preventDefault(); // Prevents the page from redirecting
    
    const formData = new FormData(this);
    
    try {
      const response = await fetch(this.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
