// Previous functions remain + new roadmap functionality

const roadmapData = [
    {
        day: "Day 1-7",
        title: "Foundation & Mindset",
        desc: "Build strong fundamentals and develop the right learning habits.",
        skills: ["HTML & CSS Basics", "Git & GitHub", "VS Code Mastery", "Growth Mindset", "Daily Learning Routine"]
    },
    {
        day: "Day 8-14",
        title: "Programming Fundamentals",
        desc: "Learn Python from zero with practical examples.",
        skills: ["Python Syntax", "Variables & Data Types", "Loops & Conditionals", "Functions", "Mini Projects"]
    },
    {
        day: "Day 15-21",
        title: "Automation & Scripting",
        desc: "Automate repetitive tasks and boost your productivity.",
        skills: ["File Handling", "Web Scraping Basics", "Task Automation", "APIs Introduction", "Building Tools"]
    },
    {
        day: "Day 22-30",
        title: "Security & Deployment",
        desc: "Learn how to secure your code and deploy projects safely.",
        skills: ["Web Security Basics", "Password Management", "HTTPS & SSL", "Basic Penetration Testing", "Project Deployment"]
    }
];

function renderRoadmap() {
    const container = document.getElementById('roadmapGrid');
    container.innerHTML = '';

    roadmapData.forEach((step, index) => {
        const div = document.createElement('div');
        div.className = `roadmap-step bg-white border-2 border-gray-200 rounded-3xl p-8 cursor-pointer hover:border-[#001F3F]`;
        div.innerHTML = `
            <div class="text-[#FFF9C4] font-mono text-sm mb-4">${step.day}</div>
            <h3 class="text-xl font-semibold text-[#001F3F] mb-3">${step.title}</h3>
            <p class="text-gray-600 text-sm line-clamp-3">${step.desc}</p>
            <div class="mt-6 text-xs text-[#001F3F] font-medium flex items-center gap-x-2">
                <span class="w-2 h-2 bg-[#FFF9C4] rounded-full"></span>
                Click to preview
            </div>
        `;
        div.onclick = () => showRoadmapModal(index);
        container.appendChild(div);
    });
}

function showRoadmapModal(index) {
    const step = roadmapData[index];
    document.getElementById('modalDay').textContent = step.day;
    document.getElementById('modalTitle').textContent = step.title;
    document.getElementById('modalDesc').textContent = step.desc;
    
    const skillsList = document.getElementById('modalSkills');
    skillsList.innerHTML = '';
    step.skills.forEach(skill => {
        const li = document.createElement('li');
        li.className = "flex items-start gap-x-3";
        li.innerHTML = `<span class="text-[#FFF9C4] mt-1">→</span> ${skill}`;
        skillsList.appendChild(li);
    });
    
    document.getElementById('roadmapModal').classList.remove('hidden');
    document.getElementById('roadmapModal').classList.add('flex');
}

function closeModal() {
    const modal = document.getElementById('roadmapModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Smooth scroll
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: "smooth" });
    }
}

// Form handling
function handleFormSubmit() {
    const form = document.getElementById('waitlistForm');
    const thankYou = document.getElementById('thankYouMessage');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        setTimeout(() => {
            form.classList.add('hidden');
            thankYou.classList.remove('hidden');
        }, 400);
    });
}

// Initialize everything
function init() {
    renderRoadmap();
    handleFormSubmit();
    
    // Close modal when clicking outside
    document.getElementById('roadmapModal').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });
    
    console.log('%c🚀 Creative Mindset Landing Page with Interactive Roadmap ready!', 'color:#FFF9C4; font-weight:600');
}

window.onload = init;