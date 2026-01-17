// 1. Dynamic Titles (Transition every 4 seconds)
const titles = [
    "Web Developer",
    "Java Full Stack Developer",
    "Front End Developer",
    "Graphic Designer",
    "Video Editor",
    "Photo Editor"
];

const dynamicText = document.querySelector(".dynamic-text");
let index = 0;

function changeTitle() {
    dynamicText.style.opacity = 0; // Fade out
    setTimeout(() => {
        index = (index + 1) % titles.length;
        dynamicText.textContent = titles[index];
        dynamicText.style.opacity = 1; // Fade in
    }, 500);
}
setInterval(changeTitle, 4000);

// 2. Mobile Navigation Toggle
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// 3. Dark / Bright Mode Toggle Logic
const toggleSwitch = document.querySelector('.theme-switch input[type="checkbox"]');
const currentTheme = localStorage.getItem('theme');

// Check saved theme from local storage
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (currentTheme === 'light') {
        toggleSwitch.checked = true;
    }
}

function switchTheme(e) {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'light'); // Bright Mode
        localStorage.setItem('theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark'); // Dark Mode
        localStorage.setItem('theme', 'dark');
    }
}

toggleSwitch.addEventListener('change', switchTheme);