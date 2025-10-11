// ========================================
// Professional Space Theme Portfolio
// Mahmoud Mokhtar - Mobile Developer & AI Enthusiast
// ========================================

// Projects Data
const projects = [
      {
  title: 'OEMDOC',
  role: 'Car Spare Parts App',
  description:
    'A smart and easy-to-use car spare parts application helping users find the right spare parts by car type and model, with integrated shopping, secure payments, and fast delivery. Main features include main dashboard with categories and best-selling products, smart search by name or code, car selection by make, model, and year, high-quality product details, cart management with totals, multiple payment options, fast delivery tracking, user account management, notifications, favorites, and direct support.',
  technologies: [
    'Flutter',
    'Dart',
    'Firebase',
    'REST API',
    'Local Storage',
    'Responsive UI',
    'Payment Gateway'
  ],
  image: 'images/iPhone 13 Pro.png',
  progress: 95,
},
{
  title: 'FitForge',
  role: 'Offline Fitness App',
  description:
    'A fully offline fitness application designed to help users achieve their fitness goals (bulking or cutting). It offers complete body assessment (BMI, BMR, caloric needs), daily nutrition calculation, food library, workouts categorized by muscle group, ready-made training programs, recovery and injury prevention tips, activity tracking (steps and calories burned), progress reports, and a knowledge base for sleep, supplements, and nutrition tips. Works completely offline with a modern, user-friendly interface and local data storage.',
  technologies: [
    'Flutter',
    'Dart',
    'Local Storage',
    'Responsive UI',
    'Offline Capabilities'
  ],
  image: 'images/mockup-featuring-two-iphones-x-floating-against-a-solid-color-background-28764.png',
  progress: 100,
},
  {
  title: 'Manarah',
  role: 'Islamic App',
  description:
    'A comprehensive Islamic application offering the full Quran for reading offline, audio recitations from top reciters, flexible Azkar library, integrated digital Tasbih, accurate prayer times with countdowns, customizable Adhan notifications (implemented in Kotlin), Qibla compass, daily prayer tracking with missed prayers management, and reminders for unperformed prayers. Provides a complete spiritual experience for users.',
  technologies: [
    'Flutter',
    'Dart',
    'Kotlin (Adhan Module)',
    'SQLite',
    'Audio Streaming',
    'Prayer Times API',
    'Geolocation',
    'Local Notifications',
    'Responsive UI'
  ],
  image: 'images/47c61803-4128-42a1-a509-ffb81ce65a37-removebg-preview.png',
  progress: 100,
},{
    title: 'Skin Scan Tech',
    role: 'AI Medical Diagnosis',
    description:
      'An innovative medical app that uses artificial intelligence to accurately analyze skin images and diagnose various skin conditions such as burns and skin cancer. It offers intelligent medical consultations through a chatbot, along with a system to track case progress and treatment updates.',
    technologies: [
      'Dart',
      'Flutter',
      'Firebase',
      'Cubit (Bloc)',
      'REST API',
      'WebView',
      'Local Storage',
      'Chatbot Integration',
      'Responsive UI'
    ],
    image: 'images/Frame 1000004482.png',
    progress: 95,
  },
  {
    title: 'Lumpy Skin Disease',
    role: 'Veterinary Health App',
    description:
      'A smart application designed for veterinarians and livestock owners to enable early and accurate detection of skin diseases in animals, especially Lumpy Skin Disease, which commonly affects cattle.',
    technologies: [
      'Dart',
      'Flutter',
      'Firebase',
      'Cubit (Bloc)',
      'REST API',
      'WebView',
      'Local Storage',
      'Chatbot Integration',
      'Responsive UI'
    ],
        image: 'images/Frame 1000004480.png',
    progress: 90,
  },
  {
    title: 'Cashier',
    role: 'Café Management System',
    description:
      'A desktop application designed specifically for café owners, providing comprehensive management of orders, tables, sales, and inventory. It allows accurate tracking of all operations, easy reporting, and full control over workflow.',
    technologies: [
      'Dart',
      'Flutter',
      'Getx',
      'REST API',
      'Local Storage',
      'Responsive UI'
    ],
    image: 'images/Frame 36.png',
    progress: 92,
  },
  {
    title: 'Kayan & Manager',
    role: 'Sports Business Platform',
    description:
      'This app is specifically designed for business owners in the sports sector, providing a comprehensive platform to manage products, handle sales, and promote their businesses through ads and Reels videos. '
      + 'It ensures a secure environment with verified accounts to build trust and includes powerful tools for tracking orders, monitoring earnings, and securely withdrawing funds. '
      + 'Perfect for gym owners, sports academies, field managers, and sports store owners aiming to streamline and digitize their operations.',
    technologies: [
      'Dart',
      'Flutter',
      'Cubit (Bloc)',
      'Payment Gateway',
      'RESTful API',
      'Push Notifications',
      'MVVM Architecture',
      'Responsive UI',
      'Admin Dashboard'
    ],
    image: 'images/Frame 1000004478.png',
    progress: 93,
  },
  {
    title: 'BK',
    role: 'Real Estate Super App',
    description:
      'Your all-in-one real estate hub — buy, sell, or rent with trusted brokers, explore top compounds, connect with contractors, interior designers, engineers, and workers. '
      + 'Access essential construction materials and all government real estate services — smart, seamless, and at your fingertips.',
    technologies: [
      'Dart',
      'Flutter',
      'Cubit (Bloc)',
      'REST API',
      'Google Maps API',
      'Payment Gateway',
      'Admin Dashboard',
      'Push Notifications',
      'Localization',
      'MVVM Architecture',
      'Responsive UI'
    ],
    image: 'images/Frame 35 (1).png',
    progress: 95,
  },
  {
    title: 'YIACO',
    role: 'Car Parking App',
    description:
      'An innovative car parking application designed to offer users a seamless parking experience. Customers can request a valet driver to pick up their car, park it, and return it when needed. '
      + 'The app provides two versions: one for customers and one for valet drivers — all managed through a central dashboard for full control over requests, assignments, and real-time updates. '
      + 'Each car is linked to a unique barcode for efficient tracking, and secure messaging allows communication between customer and valet. Robust authentication and encryption ensure a safe and reliable user experience.',
    technologies: [
      'Dart',
      'Flutter',
      'Cubit (Bloc)',
      'REST API',
      'Admin Dashboard',
      'Payment Gateway',
      'Google Maps API',
      'Push Notifications',
      'MVVM Architecture',
      'Barcode Scanner',
      'Responsive UI'
    ],
    image: 'images/Frame 1000004479.png',
    progress: 94,
  },
  {
    title: 'Tamanena',
    role: 'Islamic App',
    description:
      'A unique Islamic app that offers the full Quran with text and audio recitations. It accurately displays prayer times based on user location with timely reminders. The app also includes Hadith collections, daily prayers (Azkar), a digital Tasbih, Q&A, and the 99 Names of Allah — providing users with a complete spiritual experience.',
    technologies: [
      'Flutter',
      'Dart',
      'Quran API',
      'Audio Streaming',
      'Prayer Times API',
      'Location Services',
      'Local Notifications',
      'Responsive UI'
    ],
    image: 'images/Frame 1000004495 1.png',
    progress: 100,
  },
  {
    title: 'MoviesApp',
    role: 'Task for Client App',
    description:
      'An entertainment app that allows users to explore and watch the latest movies and TV shows with ease. It features a smooth user interface, powerful search, categories, and a favorites list.',
    technologies: [
      'Dart',
      'Flutter',
      'Cubit (Bloc)',
      'REST API',
      'Responsive UI'
    ],
    image: 'images/Frame 1000004481.png',
    progress: 90,
  },
  {
    title: 'WorkZone',
    role: 'Smart Attendance App',
    description:
      'A smart attendance management app designed for employees. It allows users to check in only when they are physically present within the company’s geolocation and restricts check-out to specific working hours. The app ensures accurate and secure tracking of attendance based on real-time location.',
    technologies: [
      'Dart',
      'Flutter',
      'Bloc (Cubit)',
      'Google Maps API',
      'Geolocation',
      'Attendance System',
    'Responsive UI'
    ],
    image: 'images/Frame 1000004492 1.png',
    progress: 96,
  },
{
  title: 'Tawq Al-Najah',
  role: 'Large Multi-Vendor E-Commerce',
  description:
    'A large-scale e-commerce platform designed for multiple vendors, shops, and charitable organizations. It supports product listings, inventory management, secure online payments, and allows vendors to manually update order status directly in the app. The platform provides a seamless shopping experience for users while giving vendors and organizations advanced management tools.',
  technologies: [
    'Dart',
    'Flutter',
    'Bloc (Cubit)',
    'Payment Gateway Integration',
    'Multi-Vendor Management',
    'Inventory & Order System',
    'Charity Integration',
    'Responsive UI'
  ],
  image: 'images/4d1cf468-d627-401b-8dce-558d47d90027-removebg-preview.png',
  progress: 92,
}
];

// ========================================
// Space Background Canvas
// ========================================
function initSpaceBackground() {
    const canvas = document.getElementById('spaceCanvas');
    const ctx = canvas.getContext('2d');
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = document.documentElement.scrollHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Create stars
    const stars = [];
    const starCount = 600;

    for (let i = 0; i < starCount; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2,
            opacity: Math.random() * 0.8 + 0.2,
            twinkleSpeed: Math.random() * 0.02 + 0.01
        });
    }

    let frame = 0;

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw nebulas
        const nebulas = [
            { x: canvas.width * 0.2, y: canvas.height * 0.3, size: 350, color: 'rgba(91, 74, 157, 0.05)' },
            { x: canvas.width * 0.7, y: canvas.height * 0.5, size: 450, color: 'rgba(201, 165, 91, 0.04)' },
            { x: canvas.width * 0.5, y: canvas.height * 0.7, size: 400, color: 'rgba(91, 74, 157, 0.04)' }
        ];

        nebulas.forEach(nebula => {
            const gradient = ctx.createRadialGradient(nebula.x, nebula.y, 0, nebula.x, nebula.y, nebula.size);
            gradient.addColorStop(0, nebula.color);
            gradient.addColorStop(1, 'transparent');
            ctx.fillStyle = gradient;
            ctx.fillRect(nebula.x - nebula.size, nebula.y - nebula.size, nebula.size * 2, nebula.size * 2);
        });

        // Draw stars
        stars.forEach(star => {
            const twinkle = Math.sin(frame * star.twinkleSpeed) * 0.3 + 0.7;
            const alpha = star.opacity * twinkle;

            ctx.fillStyle = `rgba(232, 233, 237, ${alpha})`;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fill();

            if (star.size > 1.2) {
                const gradient = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, star.size * 3);
                gradient.addColorStop(0, `rgba(201, 165, 91, ${alpha * 0.3})`);
                gradient.addColorStop(1, 'transparent');
                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        frame++;
        requestAnimationFrame(animate);
    }

    animate();
}

// ========================================
// AI Background Canvas
// ========================================
function initAIBackground() {
    const canvas = document.getElementById('aiCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Create neural network nodes
    const nodes = [];
    const nodeCount = 60;
    const maxDistance = 150;

    for (let i = 0; i < nodeCount; i++) {
        nodes.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw grid
        const gridSize = 40;
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.08)';
        ctx.lineWidth = 0.5;

        for (let x = 0; x < canvas.width; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }

        for (let y = 0; y < canvas.height; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }

        // Update node positions
        nodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;

            if (node.x < 0 || node.x > canvas.width) node.vx *= -1;
            if (node.y < 0 || node.y > canvas.height) node.vy *= -1;

            node.x = Math.max(0, Math.min(canvas.width, node.x));
            node.y = Math.max(0, Math.min(canvas.height, node.y));
        });

        // Draw connections
        nodes.forEach((node, i) => {
            nodes.forEach((otherNode, j) => {
                if (i === j) return;

                const dx = node.x - otherNode.x;
                const dy = node.y - otherNode.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDistance) {
                    const opacity = (1 - distance / maxDistance) * 0.3;
                    ctx.strokeStyle = `rgba(59, 130, 246, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(node.x, node.y);
                    ctx.lineTo(otherNode.x, otherNode.y);
                    ctx.stroke();
                }
            });
        });

        // Draw nodes
        nodes.forEach(node => {
            const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, 6);
            gradient.addColorStop(0, 'rgba(201, 165, 91, 0.4)');
            gradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.2)');
            gradient.addColorStop(1, 'transparent');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(node.x, node.y, 6, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = 'rgba(232, 233, 237, 0.8)';
            ctx.beginPath();
            ctx.arc(node.x, node.y, 2, 0, Math.PI * 2);
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }

    animate();
}

// ========================================
// Render Projects
// ========================================
function renderProjects() {
    const grid = document.querySelector('.projects-grid');
    if (!grid) return;

    grid.innerHTML = projects.map((project, index) => `
        <div class="project-card fade-in-on-scroll" onclick="openProjectModal(${index})">
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
                <div class="project-overlay"></div>
                <div class="project-icon">
                    <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                    </svg>
                </div>
            </div>
            <div class="project-content">
                <h3>${project.title}</h3>
                <p class="project-role">${project.role}</p>
                <p class="project-description">${project.description}</p>
                <div class="project-tags">
                    ${project.technologies.slice(0, 3).map(tech => `
                        <span class="project-tag">${tech}</span>
                    `).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// ========================================
// Project Modal
// ========================================
function openProjectModal(index) {
    const project = projects[index];
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <div class="modal-image">
            <img src="${project.image}" alt="${project.title}">
        </div>
        <h2 class="modal-title">${project.title}</h2>
        <p class="modal-role">${project.role}</p>
        <p class="modal-description">${project.description}</p>
        
        <h4 class="modal-tech-title">Technologies Used</h4>
        <div class="modal-tech-tags">
            ${project.technologies.map(tech => `
                <span class="project-tag">${tech}</span>
            `).join('')}
        </div>
        
        <div class="modal-progress-label">
            <span>Development Progress</span>
            <span style="color: var(--stellar-gold); font-weight: 600;">${project.progress}%</span>
        </div>
        <div class="modal-progress-bar">
            <div class="modal-progress-fill" style="width: ${project.progress}%"></div>
        </div>
    `;

    modal.classList.add('active');
}

function closeModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('active');
}

// Close modal when clicking outside
document.getElementById('projectModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});


// ========================================
// Scroll Animations
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animate skill bars
                if (entry.target.classList.contains('skill-item')) {
                    const progress = entry.target.querySelector('.skill-progress');
                    const value = progress.getAttribute('data-progress');
                    setTimeout(() => {
                        progress.style.width = value + '%';
                    }, 200);
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in-on-scroll, .skill-item').forEach(el => {
        observer.observe(el);
    });
}

// ========================================
// Scroll to Top Button
// ========================================
function initScrollTopButton() {
    const btn = document.getElementById('scrollTopBtn');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            btn.classList.add('visible');
        } else {
            btn.classList.remove('visible');
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ========================================
// Smooth Scroll to Projects
// ========================================
function scrollToProjects() {
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ========================================
// Contact Functions
// ========================================
function downloadCV() {
  const cvUrl = './images/Mahmoud Mokhtar - Flutter Developer.pdf'; 
  const link = document.createElement('a');
  link.href = cvUrl;
  link.download = 'Mahmoud_Mokhtar_CV.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function openWhatsApp() {
    const phoneNumber = '201017900067';
    const message = 'Hello Mahmoud, I would like to discuss a project with you.';
        const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
}


// ========================================
// Initialize Everything
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    initSpaceBackground();
    initAIBackground();
    renderProjects();
    initScrollAnimations();
    initScrollTopButton();
    
    console.log('🚀 Portfolio initialized successfully!');
    console.log('💡 Don\'t forget to:');
    console.log('   1. Replace WhatsApp number in openWhatsApp() function');
    console.log('   2. Add your actual CV file and update downloadCV() function');
    console.log('   3. Update email and phone numbers in the HTML');
    console.log('   4. Replace project images with your actual project screenshots');
});
