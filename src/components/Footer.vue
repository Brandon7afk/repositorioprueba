<template>
  <footer>
    <div class="container">
      <div class="footer-content">
        <div class="footer-column">
          <h3>InfoJuegos</h3>
          <p>
            Tu fuente confiable de información sobre videojuegos, precios,
            desarrolladoras y noticias del mundo gamer.
          </p>
        </div>
        <div class="footer-column">
          <h3>Enlaces Rápidos</h3>
          <ul class="footer-links">
            <li v-for="link in quickLinks" :key="link.text">
              <a :href="link.href">
                <i :class="link.icon"></i> {{ link.text }}
              </a>
            </li>
          </ul>
        </div>
        <div class="footer-column">
          <h3>Información</h3>
          <ul class="footer-links">
            <li v-for="info in infoLinks" :key="info.text">
              <a :href="info.href">
                <i :class="info.icon"></i> {{ info.text }}
              </a>
            </li>
          </ul>
        </div>
        <div class="footer-column">
          <h3>Contacto</h3>
          <ul class="footer-links">
            <li><i class="fas fa-envelope"></i> info@infojuegos.com</li>
            <li><i class="fas fa-phone"></i> +591 63077997</li>
            <li>
              <i class="fas fa-map-marker-alt"></i> Calle Gaming 123, La Paz
            </li>
          </ul>
        </div>
      </div>
      <div class="copyright">
        <p>&copy; 2024 InfoJuegos. Todos los derechos reservados.</p>
      </div>
      <div class="social-links">
        <a
          v-for="social in socialLinks"
          :key="social.name"
          :href="social.url"
          class="social-icon"
          :title="social.name"
        >
          <i :class="social.icon"></i>
        </a>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "Footer",
  data() {
    return {
      quickLinks: [
        { text: "Inicio", href: "#inicio", icon: "fas fa-home" },
        { text: "Explorar", href: "#explorar", icon: "fas fa-compass" },
        {
          text: "Comparador",
          href: "#comparador",
          icon: "fas fa-balance-scale",
        },
        {
          text: "Desarrolladoras",
          href: "#desarrolladoras",
          icon: "fas fa-building",
        },
        { text: "Noticias", href: "#noticias", icon: "fas fa-newspaper" },
      ],
      infoLinks: [
        { text: "Acerca de", href: "#", icon: "fas fa-info-circle" },
        {
          text: "Política de Privacidad",
          href: "#",
          icon: "fas fa-shield-alt",
        },
        { text: "Términos de Uso", href: "#", icon: "fas fa-file-contract" },
        { text: "Contacto", href: "#", icon: "fas fa-envelope" },
      ],
      socialLinks: [
        { name: "Facebook", url: "#", icon: "fab fa-facebook-f" },
        { name: "Pinterest", url: "#", icon: "fab fa-pinterest-p" },
        { name: "YouTube", url: "#", icon: "fab fa-youtube" },
        { name: "X", url: "#", icon: "fab fa-x" },
        { name: "WhatsApp", url: "#", icon: "fab fa-whatsapp" },
        { name: "Telegram", url: "#", icon: "fab fa-telegram" },
        { name: "TikTok", url: "#", icon: "fab fa-tiktok" },
      ],
    };
  },
};
</script>

<style scoped>
footer {
  background-color: var(--secondary-color);
  padding: 60px 0 30px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  margin-bottom: 40px;
}

.footer-column h3 {
  margin-bottom: 20px;
  font-size: 1.125rem;
  color: var(--highlight-color);
}

.footer-links {
  list-style: none;
}

.footer-links li {
  margin-bottom: 12px;
}

.footer-links a {
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: 8px;
  transition: var(--transition);
  text-decoration: none;
}

.footer-links a:hover {
  color: var(--highlight-color);
  transform: translateX(5px);
}

.social-links {
  display: flex;
  gap: 15px;
  margin-top: 20px;
  justify-content: center;
}

.social-icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background-color: var(--accent-color);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
  text-decoration: none;
  color: var(--text-color);
}

.social-icon:hover {
  background-color: var(--highlight-color);
  transform: translateY(-3px);
}

.copyright {
  text-align: center;
  padding-top: 30px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-secondary);
  font-size: 0.875rem;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr;
    gap: 30px;
  }
}
</style>
