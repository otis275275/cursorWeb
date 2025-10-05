// Team members data
const teamMembers = [
    {
        id: 1,
        name: "Sarah Johnson",
        role: "Team Lead & Full Stack Developer",
        photo: "images/Anh_3x4.jpg",
        bio: "Passionate about creating scalable web applications and leading high-performing teams.",
        skills: ["JavaScript", "React", "Node.js", "Leadership", "AWS"],
        email: "sarah@teamhub.com",
        linkedin: "https://linkedin.com/in/sarahjohnson",
        github: "https://github.com/sarahjohnson",
        experience: "8 years",
        location: "San Francisco, CA",
        education: "MS Computer Science, Stanford University",
        projects: [
            "E-commerce Platform - Led development of scalable platform serving 1M+ users",
            "Team Management System - Built internal tool improving productivity by 40%",
            "Mobile App Backend - Architected API serving 500K+ mobile users"
        ],
        achievements: [
            "AWS Certified Solutions Architect",
            "Speaker at React Conference 2023",
            "Mentor for Women in Tech program"
        ]
    },
    {
        id: 2,
        name: "Michael Chen",
        role: "Senior Frontend Developer",
        photo: "images/Anh_3x4.jpg",
        bio: "UI/UX enthusiast with a keen eye for detail and passion for creating beautiful user experiences.",
        skills: ["React", "Vue.js", "TypeScript", "CSS", "Figma"],
        email: "michael@teamhub.com",
        linkedin: "https://linkedin.com/in/michaelchen",
        github: "https://github.com/michaelchen",
        experience: "6 years",
        location: "New York, NY",
        education: "BS Computer Science, MIT",
        projects: [
            "Design System - Created comprehensive component library used across 15+ projects",
            "Dashboard Analytics - Built real-time analytics dashboard with 99.9% uptime",
            "Mobile-First Website - Developed responsive site with 50% mobile conversion rate"
        ],
        achievements: [
            "Google Developer Expert in Web Technologies",
            "Dribbble Top Designer 2023",
            "Open source contributor with 10K+ GitHub stars"
        ]
    },
    {
        id: 3,
        name: "Emily Rodriguez",
        role: "Backend Developer & DevOps",
        photo: "images/Anh_3x4.jpg",
        bio: "Infrastructure expert focused on building robust, scalable backend systems and CI/CD pipelines.",
        skills: ["Python", "Docker", "Kubernetes", "PostgreSQL", "Jenkins"],
        email: "emily@teamhub.com",
        linkedin: "https://linkedin.com/in/emilyrodriguez",
        github: "https://github.com/emilyrodriguez",
        experience: "5 years",
        location: "Austin, TX",
        education: "MS Software Engineering, University of Texas",
        projects: [
            "Microservices Architecture - Designed system handling 10M+ requests daily",
            "CI/CD Pipeline - Implemented automated deployment reducing release time by 80%",
            "Database Optimization - Improved query performance by 300% through optimization"
        ],
        achievements: [
            "Kubernetes Certified Administrator",
            "Tech Talk Speaker at DevOps Days",
            "Contributor to major open source projects"
        ]
    }
];

// DOM elements
const teamGrid = document.getElementById('teamGrid');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    renderTeamMembers();
    initializeNavigation();
    initializeAnimations();
});

// Render team members grid
function renderTeamMembers() {
    teamGrid.innerHTML = teamMembers.map(member => `
        <div class="team-member" onclick="navigateToMemberDetail(${member.id})">
            <img src="${member.photo}" alt="${member.name}" class="member-photo" onerror="this.src='images/Anh_3x4.jpg'">
            <h3 class="member-name">${member.name}</h3>
            <p class="member-role">${member.role}</p>
            <p class="member-bio">${member.bio}</p>
            <div class="member-skills">
                ${member.skills.slice(0, 3).map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                ${member.skills.length > 3 ? `<span class="skill-tag">+${member.skills.length - 3} more</span>` : ''}
            </div>
        </div>
    `).join('');
}

// Navigate to member detail page
function navigateToMemberDetail(memberId) {
    // Store member data in localStorage for the detail page
    const member = teamMembers.find(m => m.id === memberId);
    localStorage.setItem('selectedMember', JSON.stringify(member));
    
    // Navigate to detail page
    window.location.href = `member-detail.html?id=${memberId}`;
}

// Initialize smooth scrolling navigation
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Initialize scroll animations with performance optimization
function initializeAnimations() {
    // Only initialize animations if user prefers motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe team members for scroll animation
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach((member, index) => {
        member.style.opacity = '0';
        member.style.transform = 'translateY(30px)';
        member.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(member);
    });
    
    // Observe other sections
    const sections = document.querySelectorAll('.section-title, .about-content, .stats');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// Header scroll effect with throttling
let ticking = false;
function updateHeader() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 30px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
    ticking = false;
}

window.addEventListener('scroll', function() {
    if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
    }
});

// Mobile menu toggle (for future enhancement)
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
}

// Search functionality (for future enhancement)
function searchTeamMembers(query) {
    const filteredMembers = teamMembers.filter(member => 
        member.name.toLowerCase().includes(query.toLowerCase()) ||
        member.role.toLowerCase().includes(query.toLowerCase()) ||
        member.skills.some(skill => skill.toLowerCase().includes(query.toLowerCase()))
    );
    
    // Re-render with filtered results
    teamGrid.innerHTML = filteredMembers.map(member => `
        <div class="team-member" onclick="navigateToMemberDetail(${member.id})">
            <img src="${member.photo}" alt="${member.name}" class="member-photo" onerror="this.src='images/Anh_3x4.jpg'">
            <h3 class="member-name">${member.name}</h3>
            <p class="member-role">${member.role}</p>
            <p class="member-bio">${member.bio}</p>
            <div class="member-skills">
                ${member.skills.slice(0, 3).map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                ${member.skills.length > 3 ? `<span class="skill-tag">+${member.skills.length - 3} more</span>` : ''}
            </div>
        </div>
    `).join('');
}
