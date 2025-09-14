        document.addEventListener('DOMContentLoaded', () => {
        // Configurações para o observador de interseção
        const observerOptions = {
            root: null, // Usa o viewport como a área de observação
            rootMargin: '0px',
            threshold: 0.2 // O callback será acionado quando 20% do elemento estiver visível
        };

        // Cria uma nova instância de IntersectionObserver
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                // Se o elemento estiver visível
                if (entry.isIntersecting) {
                    // Adiciona a classe para ativar a animação
                    entry.target.classList.add('is-visible');
                    // Deixa de observar o elemento para que a animação não se repita
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Seleciona todos os elementos com a classe 'animate-on-scroll'
        const cards = document.querySelectorAll('.animate-on-scroll');
        
        // Inicia a observação de cada cartão
        cards.forEach(card => {
            observer.observe(card);
        });
        });

        document.addEventListener('DOMContentLoaded', () => {
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.3 // Aciona a animação quando 30% do elemento estiver visível
            };

            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const highlightItems = entry.target.querySelectorAll('.highlight-item');
                        highlightItems.forEach(item => {
                            item.classList.add('is-visible');
                        });
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            const highlightsSection = document.querySelector('.highlights');
            if (highlightsSection) {
                observer.observe(highlightsSection);
            }
        });
        
        // Esconder o menu mobile ao clicar em um link
        document.querySelectorAll('.mobile-nav a').forEach(link => {
            link.addEventListener('click', () => {
                document.querySelector('.hamburger').classList.remove('open');
                document.querySelector('.mobile-nav').classList.remove('open');
            });
        });

        // Carrossel do Hero
        let heroImages = document.querySelectorAll('.hero-bg');
        let currentImage = 0;
        
        function changeHeroImage() {
            heroImages[currentImage].classList.remove('active');
            currentImage = (currentImage + 1) % heroImages.length;
            heroImages[currentImage].classList.add('active');
        }
        setInterval(changeHeroImage, 5000); // Muda a cada 5 segundos
        
        // Filtro de Projetos
        document.querySelectorAll('.filter-buttons .btn').forEach(button => {
            button.addEventListener('click', (e) => {
                // Remove a classe 'active' de todos os botões e adiciona ao clicado
                document.querySelectorAll('.filter-buttons .btn').forEach(btn => btn.classList.remove('active'));
                e.target.classList.add('active');
                
                const filter = e.target.dataset.filter;
                document.querySelectorAll('.project-item').forEach(item => {
                    if (filter === 'all' || item.dataset.category === filter) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
        
document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("contact-form");
  const whatsappNumber = "5534996885000"; // seu número

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Pegar dados do formulário
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const telefone = form.telefone.value.trim();
    const produto = form.service.value;
    const mensagem = form.message.value.trim();

    // Validação simples
    if (!nome || !email || !telefone || !produto || !mensagem) {
      alert("Por favor, preencha todos os campos antes de enviar.");
      return;
    }

    // Monta mensagem para WhatsApp
    const whatsappMessage = `
Olá! Meu nome é ${nome}.
E-mail: ${email}
Telefone: ${telefone}
Produto: ${produto}
Mensagem: ${mensagem}
    `.trim();

    // Codifica a mensagem para URL
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // Cria a URL do WhatsApp
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Abre o WhatsApp em nova aba
    window.open(whatsappURL, "_blank");

    // Limpa o formulário (opcional)
    form.reset();
  });

});

  function scrollToProduct(productId) {
    const product = document.getElementById(productId);
    if (product) {
      product.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }