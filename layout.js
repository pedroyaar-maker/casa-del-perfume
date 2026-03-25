
function header(currentPage = "") {
  return `
    <header class="site-header">
      <div class="container nav-wrap">
        <a href="index.html" class="brand">
          <div class="brand-mark">CF</div>
          <div class="brand-copy">
            <span class="brand-title">Casa</span>
            <span class="brand-sub">de fragancias</span>
          </div>
        </a>

        <button class="menu-btn" id="menuBtn" aria-label="Abrir menú">☰</button>

        <nav class="nav" id="nav">
          <a href="index.html" class="${currentPage === "inicio" ? "active" : ""}">Inicio</a>
          <a href="mujer.html" class="${currentPage === "mujer" ? "active" : ""}">Mujer</a>
          <a href="hombre.html" class="${currentPage === "hombre" ? "active" : ""}">Hombre</a>
          <a href="contacto.html" class="${currentPage === "contacto" ? "active" : ""}">Contacto</a>
        </nav>
      </div>
    </header>
  `;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="container footer-inner">
        <div>
          <p class="footer-brand">Casa de Fragancias</p>
          <p class="footer-text">Fragancias para mujer y hombre con atención personalizada.</p>
        </div>
        <a class="footer-wa" href="https://wa.me/${SITE_PHONE}?text=${encodeURIComponent('Hola, vi el catálogo de Casa de Fragancias y quiero más información.')}" target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </div>
    </footer>
  `;
}

function attachMenu() {
  const btn = document.getElementById("menuBtn");
  const nav = document.getElementById("nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => nav.classList.toggle("show"));
}
