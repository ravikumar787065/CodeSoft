// लोडिंग स्क्रीन
window.addEventListener('load', () => {
    setTimeout(() => {
        document.querySelector('.loader-wrapper').style.opacity = '0';
        setTimeout(() => {
            document.querySelector('.loader-wrapper').style.display = 'none';
        }, 500);
    }, 2000);
});

// कस्टम कर्सर
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    cursorFollower.style.left = e.clientX + 'px';
    cursorFollower.style.top = e.clientY + 'px';
});

// नेविगेशन स्क्रॉल इफेक्ट
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const backToTop = document.querySelector('.back-to-top');

    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        backToTop.classList.add('show');
    } else {
        navbar.classList.remove('scrolled');
        backToTop.classList.remove('show');
    }

    // एक्टिव नेविगेशन लिंक
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu li a');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// मोबाइल मेनू टॉगल
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const hamburger = document.querySelector('.hamburger');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// स्मूथ स्क्रॉल
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            // मोबाइल मेनू बंद करें
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// काउंटर एनिमेशन
const counters = document.querySelectorAll('.counter');
const speed = 200;

const startCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;

            const increment = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target;
            }
        };

        updateCount();
    });
};

// काउंटर को तब शुरू करें जब वह दिखाई दे
const counterSection = document.querySelector('.counter-section');
let counterStarted = false;

window.addEventListener('scroll', () => {
    const counterSectionTop = counterSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (counterSectionTop < windowHeight && !counterStarted) {
        startCounters();
        counterStarted = true;
    }
});

// AOS इनिशियलाइज़ेशन
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

// पैरालैक्स इफेक्ट
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    document.querySelector('.hero-content').style.transform = `translateY(${scrolled * 0.5}px)`;
    document.querySelector('.video-container').style.transform = `translateY(${scrolled * 0.2}px)`;
});

// फॉर्म सबमिशन एनिमेशन
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('.submit-btn');
        submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';

        setTimeout(() => {
            submitBtn.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';

            setTimeout(() => {
                submitBtn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
                contactForm.reset();
            }, 2000);
        }, 2000);
    });
}

// न्यूज़लेटर फॉर्म
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = newsletterForm.querySelector('button');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';

        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check"></i>';

            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
                newsletterForm.reset();
            }, 2000);
        }, 2000);
    });
}

// माउस इंटरैक्शन इफेक्ट्स
document.querySelectorAll('.feature-card, .pricing-card, .project-card, .btn').forEach(item => {
    item.addEventListener('mouseenter', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1.5)';
        cursorFollower.style.background = 'rgba(0, 255, 255, 0.2)';
    });

    item.addEventListener('mouseleave', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.transform = 'translate(-50%, -50%) scale(1)';
        cursorFollower.style.background = 'rgba(0, 255, 255, 0.1)';
    });
});

// प्रीवेंट डिफॉल्ट कर्सर
document.body.style.cursor = 'none';

// बैक टू टॉप क्लिक
document.querySelector('.back-to-top').addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// हीरो सेक्शन में टाइपिंग इफेक्ट (अगर चाहिए तो)
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.innerHTML;
    heroTitle.innerHTML = '';

    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.innerHTML += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };

    // टाइपिंग इफेक्ट सिर्फ तभी शुरू करें जब पेज लोड हो
    setTimeout(typeWriter, 2500);
}

// रीसाइज पर कैनवस रीसेट
window.addEventListener('resize', () => {
    // कुछ भी रीसेट करने की जरूरत नहीं
});

// माउस व्हील इफेक्ट
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        clearTimeout(scrollTimeout);
    }

    scrollTimeout = setTimeout(() => {
        // स्क्रॉल खत्म होने पर कुछ करना हो तो
    }, 150);
});

// वीडियो प्लेबैक कंट्रोल
const video = document.getElementById('bg-video');
if (video) {
    video.playbackRate = 0.8; // स्लो मोशन इफेक्ट
}

// ग्रेडिएंट एनिमेशन
const gradientElements = document.querySelectorAll('.gradient-text');
gradientElements.forEach(element => {
    setInterval(() => {
        element.style.background = `linear-gradient(${Math.random() * 360}deg, #00ffff, #ff00ff)`;
        element.style.webkitBackgroundClip = 'text';
        element.style.webkitTextFillColor = 'transparent';
    }, 3000);
});

// स्क्रॉल प्रोग्रेस बार
const progressBar = document.createElement('div');
progressBar.className = 'progress-bar';
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0;
    height: 3px;
    background: linear-gradient(90deg, #00ffff, #ff00ff);
    z-index: 10000;
    transition: width 0.1s ease;
`;
document.body.appendChild(progressBar);

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
});

// इमेज लोजिंग एनिमेशन
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', function() {
        this.style.animation = 'fadeIn 0.5s ease';
    });
});

// कीबोर्ड नेविगेशन
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // मोबाइल मेनू बंद करें
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// टच डिवाइस पर कस्टम कर्सर हटाएं
if ('ontouchstart' in window) {
    cursor.style.display = 'none';
    cursorFollower.style.display = 'none';
    document.body.style.cursor = 'auto';
}