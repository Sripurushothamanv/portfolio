document.addEventListener('DOMContentLoaded', () => {
    
    // --- Sticky Navbar ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Typing Animation ---
    const typingTextElement = document.getElementById('typing-text');
    const phrases = [
        "I build intelligent systems.",
        "I develop scalable applications.",
        "I solve real-world problems."
    ];
    let phraseIndex = 0;
    let letterIndex = 0;
    let isDeleting = false;

    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingTextElement.textContent = currentPhrase.substring(0, letterIndex - 1);
            letterIndex--;
        } else {
            typingTextElement.textContent = currentPhrase.substring(0, letterIndex + 1);
            letterIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && letterIndex === currentPhrase.length) {
            typeSpeed = 2000; // Pause at end
            isDeleting = true;
        } else if (isDeleting && letterIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500; // Pause before new word
        }

        setTimeout(type, typeSpeed);
    }
    
    setTimeout(type, 1000); // Start typing

    // --- Scroll Animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in, .slide-up').forEach(el => {
        observer.observe(el);
    });

    // --- 3D Background Canvas (Particles/Shapes) ---
    const canvas = document.getElementById('bg-canvas');
    const ctx = canvas.getContext('2d');
    let width, height;
    let particles = [];
    
    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.color = `rgba(${Math.floor(Math.random()*100 + 100)}, ${Math.floor(Math.random()*100 + 100)}, 255, ${Math.random() * 0.3 + 0.1})`;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > width) this.x = 0;
            else if (this.x < 0) this.x = width;
            
            if (this.y > height) this.y = 0;
            else if (this.y < 0) this.y = height;
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particles = [];
        const particleCount = Math.min(window.innerWidth / 10, 100);
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        
        // Draw connecting lines
        for (let i = 0; i < particles.length; i++) {
            for (let j = i; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 - distance/1200})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        
        requestAnimationFrame(animateParticles);
    }
    
    initParticles();
    animateParticles();

    // --- Chatbot Logic ---
    const chatbotToggle = document.getElementById('chatbot-toggle');
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatInput = document.getElementById('chatbot-text');
    const chatSendBtn = document.getElementById('chatbot-send');
    const chatMessages = document.getElementById('chatbot-messages');
    const suggestionChips = document.querySelectorAll('.suggestion-chip');

    let isBotTyping = false;

    // Open/Close
    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.classList.remove('hidden');
        if (chatMessages.children.length === 0) {
            addBotMessage("Hi! I am Sri's AI Assistant. Ask me anything about his work!");
        }
    });

    chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.add('hidden');
    });

    // Add UI Message
    function appendMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('chat-msg', sender);
        msgDiv.textContent = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function addBotMessage(text) {
        appendMessage(text, 'bot');
    }

    function addUserMessage(text) {
        appendMessage(text, 'user');
    }

    // Process Input
    function processChat(text) {
        if (!text.trim() || isBotTyping) return;
        
        addUserMessage(text);
        chatInput.value = '';
        isBotTyping = true;

        // Simple mock response generator
        setTimeout(() => {
            let response = "";
            const lowerText = text.toLowerCase();
            
            if (lowerText.includes('skill') || lowerText.includes('know') || lowerText.includes('tech')) {
                response = "Sri is proficient in Java, Python, and SQL. He works with Spring Boot, Git, Tableau, and has a strong foundation in Machine Learning and Data Structures.";
            } else if (lowerText.includes('project')) {
                response = "Sri has worked on several projects, notably a Safety Prediction System using Random Forest and a Retail Profit Optimization System. They leverage predictive modeling and data analytics!";
            } else if (lowerText.includes('experience') || lowerText.includes('intern')) {
                response = "He has interned as a Data Science Intern at One Yes Infotech (improving accuracy by 20%) and as a Python Developer Intern at Vulture Lines Pvt Ltd (reducing backlog by 40%).";
            } else if (lowerText.includes('contact') || lowerText.includes('hire') || lowerText.includes('email')) {
                response = "You can contact Sri via email at sri@example.com or connect with him on LinkedIn. Check out the 'Contact' section below!";
            } else if (lowerText.includes('hello') || lowerText.includes('hi')) {
                response = "Hello! What would you like to know about Sri's profile?";
            } else {
                response = "That's an interesting question! I am a simple assistant, so I'd recommend reaching out to Sri directly via the Contact section for down-to-earth details.";
            }
            
            addBotMessage(response);
            isBotTyping = false;
        }, 800); // simulated network delay
    }

    chatSendBtn.addEventListener('click', () => processChat(chatInput.value));
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') processChat(chatInput.value);
    });

    suggestionChips.forEach(chip => {
        chip.addEventListener('click', () => {
            processChat(chip.textContent);
        });
    });

    // Contact Form Prevent Default
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
            btn.style.opacity = '0.7';
            
            setTimeout(() => {
                btn.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
                btn.style.background = '#4ade80';
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.style.background = '';
                    btn.style.opacity = '1';
                }, 3000);
            }, 1500);
        });
    }

});
