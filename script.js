// Menu mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const toggle = item.querySelector('.faq-toggle');
    
    question.addEventListener('click', () => {
        // Fecha todas as outras respostas
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').classList.remove('active');
            }
        });
        
        // Alterna a resposta atual
        item.classList.toggle('active');
        answer.classList.toggle('active');
    });
});

// Animações de números nas estatísticas
function animateNumbers() {
    const stat1 = document.getElementById('stat1');
    const stat2 = document.getElementById('stat2');
    const stat3 = document.getElementById('stat3');
    
    const target1 = 65;
    const target2 = 15;
    const target3 = 90;
    
    let count1 = 0;
    let count2 = 0;
    let count3 = 0;
    
    const duration = 2000; // 2 segundos
    const interval = 20; // atualiza a cada 20ms
    const steps1 = target1 / (duration / interval);
    const steps2 = target2 / (duration / interval);
    const steps3 = target3 / (duration / interval);
    
    const timer = setInterval(() => {
        count1 += steps1;
        count2 += steps2;
        count3 += steps3;
        
        if (count1 >= target1) count1 = target1;
        if (count2 >= target2) count2 = target2;
        if (count3 >= target3) count3 = target3;
        
        stat1.textContent = Math.floor(count1) + ' mil';
        stat2.textContent = Math.floor(count2) + ' mil';
        stat3.textContent = Math.floor(count3) + '%';
        
        if (count1 >= target1 && count2 >= target2 && count3 >= target3) {
            clearInterval(timer);
        }
    }, interval);
}

// Inicia a animação quando a seção de estatísticas estiver visível
const statsSection = document.getElementById('estatisticas');
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateNumbers();
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

observer.observe(statsSection);

// Botões de call-to-action
document.getElementById('saibaMaisBtn').addEventListener('click', () => {
    document.getElementById('sobre').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('consultaBtn').addEventListener('click', () => {
    alert('Para encontrar um médico urologista, consulte o site da Sociedade Brasileira de Urologia ou entre em contato com seu plano de saúde.');
});

// Efeito de scroll suave para todos os links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Adiciona classe de animação aos elementos quando entram na viewport
const animatedElements = document.querySelectorAll('.card, .symptom-item, .exam-item, .stat-item');

const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// Configura estado inicial para animação
animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s, transform 0.5s';
    elementObserver.observe(element);
});