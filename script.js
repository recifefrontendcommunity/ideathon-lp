document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================
     1. EFEITO DE SCROLL NA NAVBAR
     ========================================== */
  const navbar = document.getElementById('navbar');
  
  const handleScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  // Executa uma vez no início para caso a página recarregue já no meio
  handleScroll();


  /* ==========================================
     2. MENU RESPONSIVO (HAMBÚRGUER)
     ========================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

  const toggleMenu = () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Evita scroll no body quando o menu mobile está aberto
    const isOpen = navMenu.classList.contains('active');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  const closeMenu = () => {
    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
  };

  menuToggle.addEventListener('click', toggleMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });


  /* ==========================================
     3. CONTADOR REGRESSIVO
     ========================================== */
  // Data alvo: 31 de Julho de 2026 às 09:00:00 (Data de início do Ideathon)
  const targetDate = new Date('July 31, 2026 09:00:00').getTime();
  
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  const updateCountdown = () => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      clearInterval(countdownInterval);
      if (daysEl) daysEl.innerText = '00';
      if (hoursEl) hoursEl.innerText = '00';
      if (minutesEl) minutesEl.innerText = '00';
      if (secondsEl) secondsEl.innerText = '00';
      return;
    }

    // Cálculos de tempo
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Atualização do DOM com zero à esquerda
    if (daysEl) daysEl.innerText = days < 10 ? `0${days}` : days;
    if (hoursEl) hoursEl.innerText = hours < 10 ? `0${hours}` : hours;
    if (minutesEl) minutesEl.innerText = minutes < 10 ? `0${minutes}` : minutes;
    if (secondsEl) secondsEl.innerText = seconds < 10 ? `0${seconds}` : seconds;
  };

  // Atualiza imediatamente e depois a cada segundo
  updateCountdown();
  const countdownInterval = setInterval(updateCountdown, 1000);


  /* ==========================================
     4. FAQ ACCORDION (COM TRANSIÇÕES FLUIDAS)
     ========================================== */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionButton = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');

    questionButton.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Fecha todos os outros itens ativos para manter o efeito sanfona
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-answer').style.maxHeight = '0px';
        }
      });

      // Alterna o estado do item clicado
      if (!isActive) {
        item.classList.add('active');
        // Define a altura máxima baseada no scrollHeight real do conteúdo para transição suave
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        item.classList.remove('active');
        answer.style.maxHeight = '0px';
      }
    });
  });


  /* ==========================================
     5. ANIMAÇÕES NO SCROLL (INTERSECTION OBSERVER)
     ========================================== */
  const animatedElements = document.querySelectorAll('.fade-in-up');

  const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Para de observar depois de revelar para manter a performance e visual estático
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1, // Elemento aparece quando 10% dele estiver visível
    rootMargin: '0px 0px -50px 0px' // Margem na parte inferior para iniciar a animação ligeiramente antes
  });

  animatedElements.forEach(el => {
    animationObserver.observe(el);
  });




});