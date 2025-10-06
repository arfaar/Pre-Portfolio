document.addEventListener('DOMContentLoaded', function() {
    const profileWrapper = document.querySelector('.profile-wrapper');
    const particleCount = 30; 

    // Create particles
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div'); 
        particle.classList.add('particle');

        const size = Math.random() * 8 + 2; 
        const posX = Math.random() * 100; 
        const posY = Math.random() * 100; 
        const duration = Math.random() * 6 + 4; 
        const delay = Math.random() * 5;
        const opacity = Math.random() * 0.5 + 0.1; 

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`; 
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`; // Fixed: added 's' to delay
        particle.style.opacity = opacity; 
        particle.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 70%)`; 
        particle.style.animation = `float-${i} ${Math.random() * 10 + 5}s infinite ease-in-out`; // Assign a unique name for the animation

        profileWrapper.appendChild(particle);   
    }

    // Create a dynamic keyframe animation for each particle
    for (let i = 0; i < particleCount; i++) {
        const keyframeName = `float-${i}`; // Unique keyframe name for each particle

        const keyframes = `
            @keyframes ${keyframeName} {
                0% { transform: translate(0, 0); }
                50% { transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px); }
                100% { transform: translate(0, 0); }
            }
        `;

        // Add keyframe to the document head
        const styleSheet = document.createElement('style');
        styleSheet.textContent = keyframes; 
        document.head.appendChild(styleSheet); 
    }
});

        const prevButton = document.getElementById('prev-btn');
        const nextButton = document.getElementById('next-btn');
        const experienceList = document.querySelector('.experience-list');
        let currentIndex = 0;
        const totalItems = document.querySelectorAll('.experience-item').length;

        function updateSlider() {
        const offset = -currentIndex * 340; // 340px is the width of each item plus margins
        experienceList.style.transform = `translateX(${offset}px)`;
}

        prevButton.addEventListener('click', () => {
        if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
    }
});

 
    
