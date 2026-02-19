document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CONTACT FORM LOGIC ---
    const contactForm = document.getElementById('contactForm');
    const resultDiv = document.getElementById('result');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop page reload
            
            // Show "Sending..." text
            const submitButton = contactForm.querySelector('button');
            const originalButtonText = submitButton.innerText;
            submitButton.innerText = "Sending...";
            submitButton.disabled = true;

            const formData = new FormData(contactForm);
            const object = Object.fromEntries(formData);
            const json = JSON.stringify(object);

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: json
            })
            .then(async (response) => {
                let json = await response.json();
                if (response.status == 200) {
                    resultDiv.innerHTML = "Message sent successfully!";
                    resultDiv.style.color = "#4ade80"; // Green
                    contactForm.reset();
                } else {
                    console.log(response);
                    resultDiv.innerHTML = json.message;
                    resultDiv.style.color = "#f87171"; // Red
                }
            })
            .catch(error => {
                console.log(error);
                resultDiv.innerHTML = "Something went wrong!";
                resultDiv.style.color = "#f87171"; // Red
            })
            .finally(() => {
                // Reset button text
                submitButton.innerText = originalButtonText;
                submitButton.disabled = false;
                
                // Clear success message after 5 seconds
                setTimeout(() => {
                    resultDiv.innerHTML = "";
                }, 5000);
            });
        });
    }

    // --- 2. SCROLL ANIMATION LOGIC (Keep this!) ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.2 });

    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = "0";
        section.style.transform = "translateY(30px)";
        section.style.transition = "all 0.8s ease-out";
        observer.observe(section);
    });
});