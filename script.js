// Greeting based on time
function updateGreeting() {
    const now = new Date();
    const hour = now.getHours();
    let greeting = '';
    
    if (hour >= 5 && hour < 12) {
        greeting = 'Selamat Pagi';
    } else if (hour >= 12 && hour < 15) {
        greeting = 'Selamat Siang';
    } else if (hour >= 15 && hour < 18) {
        greeting = 'Selamat Sore';
    } else {
        greeting = 'Selamat Malam';
    }
    
    // Update greeting element if it exists
    const greetingElement = document.getElementById('greeting');
    if (greetingElement) {
        greetingElement.textContent = greeting;
    }
}

// Contact form submission
function handleContactForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    
    alert(`Terima kasih ${name}! Pesan Anda dengan subjek "${subject}" telah dikirim. Kami akan membalas ke email ${email} dalam 1x24 jam.`);
    
    // Reset form
    document.getElementById('contactForm').reset();
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Update greeting
    updateGreeting();
    
    // Attach contact form handler if form exists
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Update greeting every minute
    setInterval(updateGreeting, 60000);
});
