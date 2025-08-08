document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
});
// ...existing code...
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Theme toggle functionality
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
    });
});

// ...existing code...
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Theme toggle functionality
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
    });

    // Typewriter effect
    const typewriter = document.getElementById('typewriter');
    const messages = [
        "We'd love to hear from you!",
        "Reach out for any questions.",
        "Collaborations are welcome.",
        "Let's create something amazing together.",
        "Contact us for more info."
    ];
    let msgIndex = 0;
    let charIndex = 0;
    let typing = true;




    function type() {
        if (typing) {
            if (charIndex < messages[msgIndex].length) {
                typewriter.textContent += messages[msgIndex][charIndex];
                charIndex++;
                typewriter.style.width = charIndex + "ch";
                setTimeout(type, 60);
            } else {
                typing = false;
                setTimeout(erase, 1800);
            }
        }
    }

    function erase() {
        if (!typing) {
            if (charIndex > 0) {
                typewriter.textContent = messages[msgIndex].substring(0, charIndex - 1);
                charIndex--;
                typewriter.style.width = charIndex + "ch";
                setTimeout(erase, 30);
            } else {
                typing = true;
                msgIndex = (msgIndex + 1) % messages.length;
                setTimeout(type, 500);
            }
        }
    }

    type();
});
   

    type();

// ...existing code...
// ...existing code...

document.addEventListener('DOMContentLoaded', function() {
    // ...existing code...

    // EmailJS integration for footer form
    const form = document.getElementById('footer-email-form');
    const status = document.getElementById('email-status');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            emailjs.sendForm('service_1urxaui', 'template_kdjcs1r', this)
                .then(function() {
                    status.textContent = "Message sent successfully!";
                    form.reset();
                }, function(error) {
                    status.textContent = "Failed to send message. Please try again.";
                });
        });
    }
});