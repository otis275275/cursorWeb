// Member detail page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    loadMemberDetails();
    initializeAnimations();
});

// Load member details from localStorage or URL parameter
function loadMemberDetails() {
    // Try to get member data from localStorage first
    let memberData = localStorage.getItem('selectedMember');
    
    if (memberData) {
        const member = JSON.parse(memberData);
        populateMemberDetails(member);
    } else {
        // Fallback: get member ID from URL parameter
        const urlParams = new URLSearchParams(window.location.search);
        const memberId = urlParams.get('id');
        
        if (memberId) {
            // In a real application, you would fetch this data from an API
            // For now, we'll use the same data structure as in script.js
            const member = getDefaultMemberData(parseInt(memberId));
            if (member) {
                populateMemberDetails(member);
            } else {
                showMemberNotFound();
            }
        } else {
            showMemberNotFound();
        }
    }
}

// Populate member details in the DOM
function populateMemberDetails(member) {
    // Update page title
    document.title = `${member.name} - TeamHub`;
    
    // Basic info
    document.getElementById('memberName').textContent = member.name;
    document.getElementById('memberRole').textContent = member.role;
    document.getElementById('memberBio').textContent = member.bio;
    
    // Photo
    const photoElement = document.getElementById('memberPhoto');
    photoElement.src = member.photo;
    photoElement.alt = member.name;
    photoElement.onerror = function() {
        this.src = 'images/Anh_3x4.jpg';
    };
    
    // Contact links
    const emailElement = document.getElementById('memberEmail');
    emailElement.href = `mailto:${member.email}`;
    
    if (member.linkedin) {
        const linkedInElement = document.getElementById('memberLinkedIn');
        linkedInElement.href = member.linkedin;
        linkedInElement.style.display = 'flex';
    } else {
        document.getElementById('memberLinkedIn').style.display = 'none';
    }
    
    if (member.github) {
        const githubElement = document.getElementById('memberGitHub');
        githubElement.href = member.github;
        githubElement.style.display = 'flex';
    } else {
        document.getElementById('memberGitHub').style.display = 'none';
    }
    
    // Basic information
    document.getElementById('memberExperience').textContent = member.experience;
    document.getElementById('memberLocation').textContent = member.location;
    document.getElementById('memberEducation').textContent = member.education;
    
    // Skills
    const skillsContainer = document.getElementById('memberSkills');
    skillsContainer.innerHTML = member.skills.map(skill => 
        `<span class="skill-item">${skill}</span>`
    ).join('');
    
    // Projects
    const projectsContainer = document.getElementById('memberProjects');
    projectsContainer.innerHTML = member.projects.map(project => 
        `<div class="project-item">${project}</div>`
    ).join('');
    
    // Achievements
    const achievementsContainer = document.getElementById('memberAchievements');
    achievementsContainer.innerHTML = member.achievements.map(achievement => 
        `<div class="achievement-item">${achievement}</div>`
    ).join('');
    
    // Contact section
    document.getElementById('contactEmail').href = `mailto:${member.email}`;
    if (member.linkedin) {
        document.getElementById('contactLinkedIn').href = member.linkedin;
    }
}

// Show member not found message
function showMemberNotFound() {
    document.querySelector('.member-detail-main').innerHTML = `
        <div class="container" style="text-align: center; padding: 5rem 0;">
            <h1>Member Not Found</h1>
            <p>Sorry, we couldn't find the team member you're looking for.</p>
            <a href="index.html" class="cta-button" style="margin-top: 2rem;">Back to Team</a>
        </div>
    `;
}

// Go back to previous page
function goBack() {
    if (document.referrer && document.referrer.includes(window.location.hostname)) {
        window.history.back();
    } else {
        window.location.href = 'index.html';
    }
}

// Initialize animations
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Animate detail cards
    const detailCards = document.querySelectorAll('.detail-card');
    detailCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Animate skills
    setTimeout(() => {
        const skillItems = document.querySelectorAll('.skill-item');
        skillItems.forEach((skill, index) => {
            skill.style.opacity = '0';
            skill.style.transform = 'scale(0.8)';
            skill.style.transition = `opacity 0.4s ease ${index * 0.05}s, transform 0.4s ease ${index * 0.05}s`;
            
            setTimeout(() => {
                skill.style.opacity = '1';
                skill.style.transform = 'scale(1)';
            }, index * 50);
        });
    }, 500);
}

// Default member data (fallback when localStorage is not available)
function getDefaultMemberData(memberId) {
    const defaultMembers = [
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
    
    return defaultMembers.find(member => member.id === memberId);
}
