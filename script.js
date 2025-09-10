// Optional JavaScript for smooth scrolling

document.querySelectorAll('nav a, .footer-button').forEach(link => {

    link.addEventListener('click', function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({ behavior: 'smooth' });

    });

});