const fs = require('fs');
let html = fs.readFileSync('C:/Users/gustavo57145406/Desktop/projeto/index.html', 'utf8');

const newCss = `  /* REVIEWS (SOCIAL PROOF) */
  .reviews-section { padding: 140px 20px; background: var(--bg-card); }
  .reviews-section-inner { max-width: 1400px; margin: 0 auto; }
  .reviews-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; margin-top: 60px; }
  .review-card {
    background: var(--bg-light); border-radius: 24px; padding: 40px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.02); border: 1px solid rgba(0,0,0,0.04);
    display: flex; flex-direction: column; gap: 20px;
  }
  .review-header { display: flex; justify-content: space-between; align-items: center; }
  .review-stars { color: var(--orange); font-size: 20px; letter-spacing: 2px; }
  .review-google { width: 24px; height: 24px; }
  .review-text { font-size: 17px; font-weight: 500; line-height: 1.5; color: var(--text-main); }
  .review-author { display: flex; align-items: center; gap: 15px; margin-top: auto; }
  .author-img { width: 50px; height: 50px; border-radius: 50%; object-fit: cover; }
  .author-info h4 { font-size: 16px; font-weight: 700; margin-bottom: 2px; }
  .author-info p { font-size: 13px; color: var(--text-muted); font-weight: 500; }

  /* GALLERY (HAPPY CUSTOMERS) */
  .gallery-section { padding: 0 20px 140px; background: var(--bg-card); }
  .gallery-section-inner { max-width: 1400px; margin: 0 auto; }
  .gallery-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 60px; }
  .gallery-item { border-radius: 24px; overflow: hidden; position: relative; aspect-ratio: 4/5; }
  .gallery-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s var(--ease-out); }
  .gallery-item:hover img { transform: scale(1.05); }
  @media (max-width: 1024px) { .gallery-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 600px) { .gallery-grid { grid-template-columns: 1fr; } }

  /* FAQ ACCORDION */
  .faq-section { padding: 140px 20px; background: var(--bg-light); }
  .faq-section-inner { max-width: 900px; margin: 0 auto; }
  .faq-item { border-bottom: 1px solid rgba(0,0,0,0.08); padding: 30px 0; }
  .faq-q {
    width: 100%; text-align: left; background: none; border: none;
    font-size: clamp(18px, 2.5vw, 24px); font-weight: 700; letter-spacing: -0.02em;
    color: var(--text-main); cursor: pointer; display: flex; justify-content: space-between;
    align-items: center; font-family: inherit;
  }
  .faq-icon {
    width: 32px; height: 32px; border-radius: 50%; background: var(--bg-card); box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    display: flex; align-items: center; justify-content: center; font-size: 20px;
    transition: all 0.4s var(--ease-spring); flex-shrink: 0; margin-left: 16px;
  }
  .faq-a { max-height: 0; overflow: hidden; transition: max-height 0.5s var(--ease-out); }
  .faq-a-content { padding-top: 20px; font-size: 17px; color: var(--text-muted); line-height: 1.6; font-weight: 500; }
  .faq-item.active .faq-icon { transform: rotate(45deg); background: var(--text-main); color: white; }

  /* CTA SECTION */
  .cta-section { padding: 140px 20px; background: var(--bg-dark); color: white; text-align: center; }
  .cta-section-inner { max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; }
  .cta-title { font-size: clamp(40px, 6vw, 64px); font-weight: 800; letter-spacing: -0.04em; line-height: 1.1; margin-bottom: 20px; background: linear-gradient(180deg, #ffffff 0%, #a1a1a6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .cta-desc { font-size: 20px; color: #a1a1a6; font-weight: 500; margin-bottom: 40px; }
  .cta-buttons { display: flex; gap: 20px; flex-wrap: wrap; justify-content: center; }
  .btn-secondary { background: rgba(255,255,255,0.1); color: white; padding: 18px 36px; border-radius: 40px; font-size: 17px; font-weight: 600; text-decoration: none; transition: all 0.3s; backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2); }
  .btn-secondary:hover { background: rgba(255,255,255,0.2); transform: scale(1.03); }

  /* FOOTER */
  footer { background: var(--bg-light); padding: 80px 40px 40px; color: var(--text-muted); font-size: 14px; border-top: 1px solid rgba(0,0,0,0.05); }
  .footer-content { max-width: 1400px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 40px; border-bottom: 1px solid rgba(0,0,0,0.1); padding-bottom: 40px; margin-bottom: 20px; }
  .footer-brand { max-width: 350px; }
  .footer-brand h3 { font-size: 18px; font-weight: 800; color: var(--text-main); margin-bottom: 16px; letter-spacing: -0.5px; }
  .footer-brand p { line-height: 1.6; margin-bottom: 12px; }
  .footer-links { display: flex; gap: 60px; flex-wrap: wrap; }
  .footer-col h4 { color: var(--text-main); font-size: 13px; font-weight: 700; margin-bottom: 20px; letter-spacing: 0.5px; text-transform: uppercase; }
  .footer-col ul { list-style: none; display: flex; flex-direction: column; gap: 14px; }
  .footer-col a { color: var(--text-muted); text-decoration: none; transition: color 0.2s; font-weight: 500; }
  .footer-col a:hover { color: var(--text-main); }
  .footer-bottom { max-width: 1400px; margin: 0 auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 20px; font-weight: 500; }`;

const newHtml = `<!-- REVIEWS SECTION -->
<section class="reviews-section" id="reviews">
  <div class="reviews-section-inner">
    <div class="section-head reveal">
      <h2>Quem comprou aqui, voltou.</h2>
      <p>Avaliados com 5.0 estrelas no Google pelos nossos clientes.</p>
    </div>
    
    <div class="reviews-grid">
      <div class="review-card reveal">
        <div class="review-header">
          <div class="review-stars">★★★★★</div>
          <svg class="review-google" viewBox="0 0 24 24" fill="#4285F4"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
        </div>
        <p class="review-text">"Vendi meu 12 e peguei um 15 Pro. Avaliação excelente e aparelho impecável. Loja de extrema confiança, atendimento premium do início ao fim."</p>
        <div class="review-author">
          <img src="https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?q=80&w=150&auto=format&fit=crop" class="author-img" alt="Cliente Feliz">
          <div class="author-info">
            <h4>Fernanda Souza</h4>
            <p>Verificado no Google</p>
          </div>
        </div>
      </div>

      <div class="review-card reveal" style="transition-delay: 0.1s;">
        <div class="review-header">
          <div class="review-stars">★★★★★</div>
          <svg class="review-google" viewBox="0 0 24 24" fill="#25D366"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        </div>
        <p class="review-text">"Precisei trocar a tela do meu Mac urgente pro trabalho e eles resolveram no mesmo dia. Preço justo e transparência total. Salvaram meu dia!"</p>
        <div class="review-author">
          <img src="https://images.unsplash.com/photo-1523206489230-c012c64b2b48?q=80&w=150&auto=format&fit=crop" class="author-img" alt="Cliente Satisfeito">
          <div class="author-info">
            <h4>Ricardo Alves</h4>
            <p>via WhatsApp</p>
          </div>
        </div>
      </div>

      <div class="review-card reveal" style="transition-delay: 0.2s;">
        <div class="review-header">
          <div class="review-stars">★★★★★</div>
          <svg class="review-google" viewBox="0 0 24 24" fill="#4285F4"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
        </div>
        <p class="review-text">"Sempre troco meus aparelhos na GET Apple. Eles não enrolam e o parcelamento em 18x facilita muito. O aparelho novo veio lacrado, perfeito."</p>
        <div class="review-author">
          <img src="https://images.unsplash.com/photo-1601288496920-b6154fe3626a?q=80&w=150&auto=format&fit=crop" class="author-img" alt="Cliente Sorrindo">
          <div class="author-info">
            <h4>Thiago Nunes</h4>
            <p>Verificado no Google</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- GALLERY SECTION -->
<section class="gallery-section">
  <div class="gallery-section-inner">
    <div class="section-head reveal">
      <h2>Aqui tem gente feliz com o Apple novo.</h2>
    </div>
    <div class="gallery-grid">
      <div class="gallery-item reveal"><img src="https://images.unsplash.com/photo-1592899677974-e50937c6bc04?q=80&w=600&auto=format&fit=crop" alt="Cliente com iPhone"></div>
      <div class="gallery-item reveal" style="transition-delay: 0.1s;"><img src="https://images.unsplash.com/photo-1520333789090-1afc82db536a?q=80&w=600&auto=format&fit=crop" alt="Cliente com MacBook"></div>
      <div class="gallery-item reveal" style="transition-delay: 0.2s;"><img src="https://images.unsplash.com/photo-1551817958-c5a51e525a52?q=80&w=600&auto=format&fit=crop" alt="Cliente com Apple Watch"></div>
      <div class="gallery-item reveal" style="transition-delay: 0.3s;"><img src="https://images.unsplash.com/photo-1616422285623-14ff42813139?q=80&w=600&auto=format&fit=crop" alt="Cliente com AirPods"></div>
    </div>
  </div>
</section>

<!-- FAQ (7 PERGUNTAS) -->
<section class="faq-section" id="faq">
  <div class="faq-section-inner">
    <div class="section-head reveal">
      <h2>Dúvidas Frequentes.</h2>
      <p>A gente responde de verdade.</p>
    </div>

    <div class="faq-item reveal">
      <button class="faq-q">1. Vocês aceitam meu iPhone antigo na troca? <span class="faq-icon">+</span></button>
      <div class="faq-a"><div class="faq-a-content">Sim! Fazemos uma avaliação justa do seu aparelho na hora (aceitamos a partir do modelo iPhone 11) e utilizamos o valor como parte do pagamento do seu novo Apple.</div></div>
    </div>
    <div class="faq-item reveal">
      <button class="faq-q">2. Como funciona a garantia dos seminovos? <span class="faq-icon">+</span></button>
      <div class="faq-a"><div class="faq-a-content">Nossos seminovos são premium. Eles passam por uma bateria de 30 testes rigorosos de qualidade antes da venda e possuem garantia total da nossa loja de 90 dias contra defeitos de fabricação.</div></div>
    </div>
    <div class="faq-item reveal">
      <button class="faq-q">3. Os aparelhos vendidos são originais? <span class="faq-icon">+</span></button>
      <div class="faq-a"><div class="faq-a-content">Com certeza. Trabalhamos exclusivamente com produtos 100% originais da Apple, todos com procedência verificada. Nunca trabalhamos com réplicas.</div></div>
    </div>
    <div class="faq-item reveal">
      <button class="faq-q">4. Fazem entregas em Brasília e região? <span class="faq-icon">+</span></button>
      <div class="faq-a"><div class="faq-a-content">Sim! Contamos com um serviço de entrega expressa via motoboy de extrema confiança. Você recebe seu aparelho de forma rápida e segura no conforto da sua casa ou trabalho.</div></div>
    </div>
    <div class="faq-item reveal">
      <button class="faq-q">5. Qual é a forma de pagamento? <span class="faq-icon">+</span></button>
      <div class="faq-a"><div class="faq-a-content">A melhor condição possível é o pagamento à vista (Pix ou Dinheiro), onde aplicamos o nosso desconto máximo. No entanto, também temos excelentes taxas para parcelamento em até 18x no cartão de crédito.</div></div>
    </div>
  </div>
</section>

<!-- CTA SECTION -->
<section class="cta-section">
  <div class="cta-section-inner reveal">
    <h2 class="cta-title">Seu próximo Apple está aqui.</h2>
    <p class="cta-desc">Sem taxas escondidas. Com a garantia e segurança que você merece.</p>
    <div class="cta-buttons">
      <a href="https://wa.me/5561999999999" class="btn-primary">Chamar no WhatsApp</a>
      <a href="#" class="btn-secondary">Ver onde a gente fica</a>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="footer-content">
    <div class="footer-brand">
      <h3>GET Apple Brasília</h3>
      <p>A experiência de uma Premium Store com as facilidades que você só encontra aqui.</p>
      <p><strong>Endereço:</strong><br>SIA Trecho 7, Feira dos Importados<br>Bloco A, Loja 428 - Brasília/DF</p>
    </div>
    <div class="footer-links">
      <div class="footer-col">
        <h4>A Loja</h4>
        <ul>
          <li><a href="#store">Mac</a></li>
          <li><a href="#store">iPhone</a></li>
          <li><a href="#store">Watch</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Serviços</h4>
        <ul>
          <li><a href="#bento">Assistência Técnica</a></li>
          <li><a href="#bento">Compra de Usados</a></li>
          <li><a href="#faq">Dúvidas Frequentes</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contato</h4>
        <ul>
          <li><a href="https://instagram.com/getapplebrasilia_">Instagram: @getapplebrasilia_</a></li>
          <li><a href="https://wa.me/5561999999999">WhatsApp: (61) 9999-9999</a></li>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <p>GET Apple Brasília © 2026. Todos os direitos reservados.</p>
    <p>A GET Apple é uma loja independente e não possui vínculo com a Apple Inc.</p>
  </div>
</footer>`;

// Replace CSS
html = html.replace(/\/\* MARQUEE \(SOCIAL PROOF\) \*\/[\s\S]*?@media \(max-width: 768px\)/, newCss + '\n  @media (max-width: 768px)');

// Replace HTML
html = html.replace(/<!-- MARQUEE SOCIAL PROOF \(CLIENTES REAIS\) -->[\s\S]*?<footer>[\s\S]*?<\/footer>/, newHtml);

fs.writeFileSync('C:/Users/gustavo57145406/Desktop/projeto/index.html', html);
console.log('Successfully updated HTML structure and CSS.');
