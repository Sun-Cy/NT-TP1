// Navigation functionality
        function showSection(sectionName) {
            // Hide all sections
            const sections = document.querySelectorAll('.section');
            sections.forEach(section => section.classList.remove('active'));
            
            // Hide hero section
            document.getElementById('home').style.display = 'none';
            
            if (sectionName === 'home') {
                document.getElementById('home').style.display = 'flex';
            } else {
                // Show selected section
                document.getElementById(sectionName).classList.add('active');
                document.getElementById(sectionName).style.display = 'block';
                
                // Add animation
                setTimeout(() => {
                    document.getElementById(sectionName).classList.add('fade-in');
                }, 100);
            }
            
            // Close mobile menu
            document.getElementById('navMenu').classList.remove('active');
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.style.color = '#333';
            });
        }

        // Mobile menu toggle
        function toggleMobileMenu() {
            document.getElementById('navMenu').classList.toggle('active');
        }

        // Form validation
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nom = document.getElementById('nom');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            let isValid = true;
            
            // Reset previous errors
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('error');
            });
            
            // Validate name
            if (!nom.value.trim()) {
                nom.parentElement.classList.add('error');
                isValid = false;
            }
            
            // Validate email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim() || !emailRegex.test(email.value)) {
                email.parentElement.classList.add('error');
                isValid = false;
            }
            
            // Validate message
            if (!message.value.trim()) {
                message.parentElement.classList.add('error');
                isValid = false;
            }
            
            if (isValid) {
                alert('Message envoyé avec succès ! Nous vous recontacterons bientôt.');
                this.reset();
            }
        });

        // Smooth navbar background on scroll
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
            } else {
                navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            const navMenu = document.getElementById('navMenu');
            const toggleBtn = document.querySelector('.mobile-menu-toggle');
            
            if (!navMenu.contains(e.target) && !toggleBtn.contains(e.target)) {
                navMenu.classList.remove('active');
            }
        });

        // Initialize page
        document.addEventListener('DOMContentLoaded', function() {
            showSection('home');
        });
   