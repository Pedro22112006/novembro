// Menu mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const toggle = item.querySelector('.faq-toggle');
    
    if (question && answer && toggle) {
        question.addEventListener('click', () => {
            // Fecha todas as outras respostas
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    if (otherAnswer) otherAnswer.classList.remove('active');
                }
            });
            
            // Alterna a resposta atual
            item.classList.toggle('active');
            answer.classList.toggle('active');
        });
    }
});

// Animações de números nas estatísticas
function animateNumbers() {
    const stat1 = document.getElementById('stat1');
    const stat2 = document.getElementById('stat2');
    const stat3 = document.getElementById('stat3');
    
    if (!stat1 || !stat2 || !stat3) return;
    
    // Valores diferentes por idioma
    const currentLang = localStorage.getItem('preferredLanguage') || 'pt';
    let target1, target2, target3;
    
    if (currentLang === 'pt') {
        target1 = 65;
        target2 = 15;
        target3 = 90;
    } else if (currentLang === 'en') {
        target1 = 65;
        target2 = 15;
        target3 = 90;
    } else if (currentLang === 'es') {
        target1 = 65;
        target2 = 15;
        target3 = 90;
    }
    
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
        
        // Formata os números de acordo com o idioma
        if (currentLang === 'pt') {
            stat1.textContent = Math.floor(count1) + ' mil';
            stat2.textContent = Math.floor(count2) + ' mil';
        } else if (currentLang === 'en') {
            stat1.textContent = Math.floor(count1) + 'k';
            stat2.textContent = Math.floor(count2) + 'k';
        } else if (currentLang === 'es') {
            stat1.textContent = Math.floor(count1) + ' mil';
            stat2.textContent = Math.floor(count2) + ' mil';
        }
        
        stat3.textContent = Math.floor(count3) + '%';
        
        if (count1 >= target1 && count2 >= target2 && count3 >= target3) {
            clearInterval(timer);
        }
    }, interval);
}

// Inicia a animação quando a seção de estatísticas estiver visível
const statsSection = document.getElementById('estatisticas');
if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumbers();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(statsSection);
}

// Botões de call-to-action
const saibaMaisBtn = document.getElementById('saibaMaisBtn');
if (saibaMaisBtn) {
    saibaMaisBtn.addEventListener('click', () => {
        document.getElementById('sobre').scrollIntoView({ behavior: 'smooth' });
    });
}

const consultaBtn = document.getElementById('consultaBtn');
if (consultaBtn) {
    consultaBtn.addEventListener('click', () => {
        const currentLang = localStorage.getItem('preferredLanguage') || 'pt';
        let message;
        
        if (currentLang === 'pt') {
            message = 'Para encontrar um médico urologista, consulte o site da Sociedade Brasileira de Urologia ou entre em contato com seu plano de saúde.';
        } else if (currentLang === 'en') {
            message = 'To find a urologist doctor, check the Brazilian Society of Urology website or contact your health plan.';
        } else if (currentLang === 'es') {
            message = 'Para encontrar un médico urólogo, consulte el sitio web de la Sociedad Brasileña de Urología o comuníquese con su plan de salud.';
        }
        
        alert(message);
    });
}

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

// Recarrega animações quando o idioma é alterado
window.addEventListener('languageChanged', () => {
    // Recarrega as animações dos números
    if (statsSection && statsSection.getBoundingClientRect().top < window.innerHeight) {
        animateNumbers();
    }
});

// WhatsApp Functionality
function initWhatsApp() {
    const whatsappButton = document.getElementById('whatsappButton');
    const whatsappModal = createWhatsAppModal();
    
    // Adiciona o modal ao body
    document.body.appendChild(whatsappModal);
    
    // Abre o modal quando clicar no botão do WhatsApp
    if (whatsappButton) {
        whatsappButton.addEventListener('click', () => {
            whatsappModal.classList.add('active');
        });
    }
    
    // Fecha o modal quando clicar no X
    const closeButton = whatsappModal.querySelector('.whatsapp-modal-close');
    if (closeButton) {
        closeButton.addEventListener('click', () => {
            whatsappModal.classList.remove('active');
        });
    }
    
    // Fecha o modal quando clicar fora dele
    whatsappModal.addEventListener('click', (e) => {
        if (e.target === whatsappModal) {
            whatsappModal.classList.remove('active');
        }
    });
}

// Cria o modal do WhatsApp
function createWhatsAppModal() {
    const modal = document.createElement('div');
    modal.className = 'whatsapp-modal';
    
    // Números de telefone para cada opção (substitua pelos números reais)
    const phoneNumbers = {
        info: '5511999999999', // Informações
        support: '5511988888888', // Suporte
        appointment: '5511977777777' // Agendamento
    };
    
    // Mensagens padrão para cada opção
    const defaultMessages = {
        pt: {
            info: "Olá! Gostaria de obter mais informações sobre a campanha Novembro Azul.",
            support: "Olá! Preciso de orientações sobre saúde masculina e prevenção do câncer de próstata.",
            appointment: "Olá! Gostaria de agendar uma consulta com um urologista."
        },
        en: {
            info: "Hello! I would like to get more information about the Blue November campaign.",
            support: "Hello! I need guidance on men's health and prostate cancer prevention.",
            appointment: "Hello! I would like to schedule an appointment with a urologist."
        },
        es: {
            info: "¡Hola! Me gustaría obtener más información sobre la campaña Noviembre Azul.",
            support: "¡Hola! Necesito orientación sobre salud masculina y prevención del cáncer de próstata.",
            appointment: "¡Hola! Me gustaría agendar una cita con un urólogo."
        }
    };
    
    modal.innerHTML = `
        <div class="whatsapp-modal-content">
            <div class="whatsapp-modal-header">
                <div class="whatsapp-modal-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893c0-3.18-1.24-6.169-3.495-8.418" fill="currentColor"/>
                    </svg>
                </div>
                <h3 class="whatsapp-modal-title" data-i18n="whatsappModalTitle">Fale pelo WhatsApp</h3>
            </div>
            <div class="whatsapp-modal-body">
                <p class="whatsapp-modal-text" data-i18n="whatsappModalText">Escolha uma opção para iniciar a conversa:</p>
                <div class="whatsapp-options">
                    <a href="#" class="whatsapp-option" data-type="info">
                        <div class="option-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="currentColor"/>
                            </svg>
                        </div>
                        <div class="option-text">
                            <div class="option-title" data-i18n="whatsappOption1Title">Informações Gerais</div>
                            <div class="option-description" data-i18n="whatsappOption1Desc">Tire dúvidas sobre a campanha</div>
                        </div>
                    </a>
                    <a href="#" class="whatsapp-option" data-type="support">
                        <div class="option-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor"/>
                            </svg>
                        </div>
                        <div class="option-text">
                            <div class="option-title" data-i18n="whatsappOption2Title">Suporte Médico</div>
                            <div class="option-description" data-i18n="whatsappOption2Desc">Orientações sobre saúde masculina</div>
                        </div>
                    </a>
                    <a href="#" class="whatsapp-option" data-type="appointment">
                        <div class="option-icon">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" fill="currentColor"/>
                            </svg>
                        </div>
                        <div class="option-text">
                            <div class="option-title" data-i18n="whatsappOption3Title">Agendamento</div>
                            <div class="option-description" data-i18n="whatsappOption3Desc">Marcar consulta com urologista</div>
                        </div>
                    </a>
                </div>
            </div>
            <button class="whatsapp-modal-close" data-i18n="whatsappClose">Fechar</button>
        </div>
    `;
    
    // Adiciona eventos para as opções do WhatsApp
    const options = modal.querySelectorAll('.whatsapp-option');
    options.forEach(option => {
        option.addEventListener('click', (e) => {
            e.preventDefault();
            const type = option.getAttribute('data-type');
            openWhatsApp(type);
            modal.classList.remove('active');
        });
    });
    
    return modal;
}

// Abre o WhatsApp com a mensagem apropriada
function openWhatsApp(type) {
    const currentLang = localStorage.getItem('preferredLanguage') || 'pt';
    
    // Números de telefone (substitua pelos números reais da sua organização)
    const phoneNumbers = {
        pt: {
            info: '5511999999999',
            support: '5511988888888',
            appointment: '5511977777777'
        },
        en: {
            info: '5511999999999',
            support: '5511988888888',
            appointment: '5511977777777'
        },
        es: {
            info: '5511999999999',
            support: '5511988888888',
            appointment: '5511977777777'
        }
    };
    
    // Mensagens padrão
    const defaultMessages = {
        pt: {
            info: "Olá! Gostaria de obter mais informações sobre a campanha Novembro Azul.",
            support: "Olá! Preciso de orientações sobre saúde masculina e prevenção do câncer de próstata.",
            appointment: "Olá! Gostaria de agendar uma consulta com um urologista."
        },
        en: {
            info: "Hello! I would like to get more information about the Blue November campaign.",
            support: "Hello! I need guidance on men's health and prostate cancer prevention.",
            appointment: "Hello! I would like to schedule an appointment with a urologist."
        },
        es: {
            info: "¡Hola! Me gustaría obtener más información sobre la campaña Noviembre Azul.",
            support: "¡Hola! Necesito orientación sobre salud masculina y prevención del cáncer de próstata.",
            appointment: "¡Hola! Me gustaría agendar una cita con un urólogo."
        }
    };
    
    const phoneNumber = phoneNumbers[currentLang][type];
    const message = encodeURIComponent(defaultMessages[currentLang][type]);
    
    // Cria a URL do WhatsApp
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    
    // Abre em uma nova aba
    window.open(whatsappUrl, '_blank');
}

// Inicializa o WhatsApp quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    i18n.init();
    initWhatsApp(); // Adicione esta linha
});