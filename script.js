const bgLayer = document.getElementById('space-background');
const starCount = Math.floor((window.innerWidth * window.innerHeight) / 9000);

for (let i = 0; i < starCount; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 3 + 1;
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animation = `pulseSubtle ${Math.random() * 4 + 2}s ease-in-out infinite`;
    bgLayer.appendChild(star);
}

document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Transmission Received! Your message has traveled through sub-space successfully.');
    this.reset();
});

function changeBg(color) {
    document.getElementById('projects').style.backgroundColor = color;
}

const overlay = document.getElementById('modalOverlay');

function openModal(id) {
    overlay.classList.remove('hidden');
    overlay.classList.add('flex');
    document.getElementById(id).classList.remove('hidden');
}

function closeModal() {
    overlay.classList.add('hidden');
    overlay.classList.remove('flex');
    ['modal1', 'modal2', 'modal3'].forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });
}

overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
        closeModal();
    }
});

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
    mobileMenu.classList.toggle("flex");
}); 