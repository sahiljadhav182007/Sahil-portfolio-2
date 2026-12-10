// Welcome message
console.log("Welcome to Sahil Jadhav's Portfolio!");

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(e) {

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }

    });

});

// Portfolio loaded
window.addEventListener('load', function() {
    console.log("Portfolio Successfully Loaded!");
});