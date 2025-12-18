<template>
  <div class="developer-page">
    <Header />

    <!-- Hero Section -->
    <section
      class="dev-hero"
      style="
        background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
          url('https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80');
      "
    >
      <div class="container">
        <div class="dev-hero-content">
          <img
            src="/images/logos/cd-projekt-red.jpg"
            alt="CD Projekt Red"
            class="dev-hero-logo"
            @error="handleImageError"
          />
          <div class="dev-hero-text">
            <h1>CD Projekt Red</h1>
            <p>
              Creatores de The Witcher y Cyberpunk 2077. Estudios polacos
              reconocidos por sus RPG narrativos.
            </p>
            <div class="dev-stats">
              <div class="stat">
                <div class="stat-value">22+</div>
                <div class="stat-label">Años</div>
              </div>
              <div class="stat">
                <div class="stat-value">5+</div>
                <div class="stat-label">Juegos</div>
              </div>
              <div class="stat">
                <div class="stat-value">1,000+</div>
                <div class="stat-label">Empleados</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Información de la Desarrolladora -->
    <section class="dev-info">
      <div class="container">
        <div class="dev-info-grid">
          <!-- Historia -->
          <div class="dev-info-card">
            <h3><i class="fas fa-history"></i> Historia</h3>
            <p>
              CD Projekt Red es un estudio de desarrollo de videojuegos polaco
              con sede en Varsovia. La empresa fue fundada en 2002 por Marcin
              Iwiński y Michał Kiciński.
            </p>
            <p>
              El estudio es conocido por la serie The Witcher y Cyberpunk 2077.
              CD Projekt Red es una subsidiaria de CD Projekt, distribuidor de
              videojuegos en Polonia.
            </p>
          </div>

          <!-- Logros -->
          <div class="dev-info-card">
            <h3><i class="fas fa-trophy"></i> Logros Destacados</h3>
            <ul>
              <li>🏆 The Witcher 3: Game of the Year en múltiples premios</li>
              <li>🏆 Más de 50 millones de copias de The Witcher vendidas</li>
              <li>🏆 Reconocimiento por su postura pro-consumidor</li>
              <li>🏆 Innovación en RPGs de mundo abierto</li>
            </ul>
          </div>

          <!-- Franquicias Principales -->
          <div class="dev-info-card">
            <h3><i class="fas fa-gamepad"></i> Franquicias Principales</h3>
            <div class="franchises-grid">
              <div class="franchise-card">
                <i class="fas fa-wolf"></i>
                <span>The Witcher</span>
              </div>
              <div class="franchise-card">
                <i class="fas fa-robot"></i>
                <span>Cyberpunk</span>
              </div>
            </div>
          </div>

          <!-- Información Corporativa -->
          <div class="dev-info-card">
            <h3><i class="fas fa-building"></i> Información Corporativa</h3>
            <ul>
              <li><strong>Fundación:</strong> Mayo de 2002</li>
              <li><strong>Sede:</strong> Varsovia, Polonia</li>
              <li><strong>CEO:</strong> Adam Kiciński</li>
              <li><strong>Empleados:</strong> 1,000+</li>
              <li><strong>Estudios:</strong> Varsovia, Cracovia, Wrocław</li>
            </ul>
          </div>

          <!-- Juegos Destacados -->
          <div class="dev-info-card">
            <h3><i class="fas fa-star"></i> Juegos Destacados</h3>
            <div class="games-grid">
              <div
                class="game-card-small"
                v-for="game in featuredGames"
                :key="game.id"
              >
                <img :src="game.image" :alt="game.title" />
                <div class="game-info-small">
                  <h4>{{ game.title }}</h4>
                  <p>{{ game.year }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <Footer />
  </div>
</template>

<script>
import Header from "../Header.vue";
import Footer from "../Footer.vue";

export default {
  name: "CDProjektPage",
  components: {
    Header,
    Footer,
  },
  data() {
    return {
      featuredGames: [
        {
          id: 1,
          title: "The Witcher 3: Wild Hunt",
          year: 2015,
          image:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        },
        {
          id: 2,
          title: "Cyberpunk 2077",
          year: 2020,
          image:
            "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        },
        {
          id: 3,
          title: "The Witcher 2: Assassins of Kings",
          year: 2011,
          image:
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        },
        {
          id: 4,
          title: "The Witcher",
          year: 2007,
          image:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        },
      ],
    };
  },
  methods: {
    handleImageError(event) {
      event.target.style.display = "none";
      event.target.parentElement.innerHTML +=
        '<div class="dev-logo-fallback"><i class="fas fa-building"></i></div>';
    },
  },
};
</script>

<style scoped>
/* Estilos específicos para CD Projekt Red */
.dev-hero-text h1 {
  color: #d62c2c; /* Rojo CD Projekt */
}

.stat-value {
  color: #d62c2c;
}

.dev-info-card:hover {
  border-color: #d62c2c;
}

.franchise-card i {
  color: #d62c2c;
}

.game-card-small:hover {
  border-color: #d62c2c;
}
</style>
