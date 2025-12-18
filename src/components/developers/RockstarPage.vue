<template>
  <div class="developer-page">
    <Header />

    <!-- Hero Section -->
    <section
      class="dev-hero"
      style="
        background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
          url('https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80');
      "
    >
      <div class="container">
        <div class="dev-hero-content">
          <img
            src="/images/logos/rockstar.png"
            alt="Rockstar Games"
            class="dev-hero-logo"
            @error="handleImageError"
          />
          <div class="dev-hero-text">
            <h1>Rockstar Games</h1>
            <p>
              Desarrolladores de Grand Theft Auto, Red Dead Redemption y otras
              franquicias exitosas.
            </p>
            <div class="dev-stats">
              <div class="stat">
                <div class="stat-value">26+</div>
                <div class="stat-label">Años</div>
              </div>
              <div class="stat">
                <div class="stat-value">30+</div>
                <div class="stat-label">Juegos</div>
              </div>
              <div class="stat">
                <div class="stat-value">2,000+</div>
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
              Rockstar Games, Inc. es una empresa desarrolladora y publicadora
              de videojuegos estadounidense con sede en Nueva York. La empresa
              fue fundada en diciembre de 1998.
            </p>
            <p>
              Rockstar Games es conocido por la serie Grand Theft Auto, Red
              Dead, Max Payne, Midnight Club y Bully. La empresa es una
              subsidiaria de Take-Two Interactive.
            </p>
          </div>

          <!-- Logros -->
          <div class="dev-info-card">
            <h3><i class="fas fa-trophy"></i> Logros Destacados</h3>
            <ul>
              <li>
                🏆 Grand Theft Auto V - Uno de los juegos más vendidos (más de
                170 millones)
              </li>
              <li>🏆 Red Dead Redemption 2 - Aclamado por la crítica</li>
              <li>🏆 Múltiples premios Juego del Año</li>
              <li>🏆 Innovación en mundos abiertos y narrativa</li>
            </ul>
          </div>

          <!-- Franquicias Principales -->
          <div class="dev-info-card">
            <h3><i class="fas fa-gamepad"></i> Franquicias Principales</h3>
            <div class="franchises-grid">
              <div class="franchise-card">
                <i class="fas fa-car"></i>
                <span>Grand Theft Auto</span>
              </div>
              <div class="franchise-card">
                <i class="fas fa-hat-cowboy"></i>
                <span>Red Dead</span>
              </div>
              <div class="franchise-card">
                <i class="fas fa-gun"></i>
                <span>Max Payne</span>
              </div>
              <div class="franchise-card">
                <i class="fas fa-motorcycle"></i>
                <span>Midnight Club</span>
              </div>
            </div>
          </div>

          <!-- Información Corporativa -->
          <div class="dev-info-card">
            <h3><i class="fas fa-building"></i> Información Corporativa</h3>
            <ul>
              <li><strong>Fundación:</strong> Diciembre de 1998</li>
              <li><strong>Sede:</strong> Nueva York, EE.UU.</li>
              <li><strong>CEO:</strong> Sam Houser</li>
              <li><strong>Empleados:</strong> 2,000+</li>
              <li>
                <strong>Estudios:</strong> Rockstar North, Rockstar San Diego,
                etc.
              </li>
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
  name: "RockstarPage",
  components: {
    Header,
    Footer,
  },
  data() {
    return {
      featuredGames: [
        {
          id: 1,
          title: "Grand Theft Auto V",
          year: 2013,
          image:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        },
        {
          id: 2,
          title: "Red Dead Redemption 2",
          year: 2018,
          image:
            "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        },
        {
          id: 3,
          title: "Grand Theft Auto: San Andreas",
          year: 2004,
          image:
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        },
        {
          id: 4,
          title: "Red Dead Redemption",
          year: 2010,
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
/* Estilos específicos para Rockstar */
.dev-hero-text h1 {
  color: #ff0000; /* Rojo Rockstar */
}

.stat-value {
  color: #ff0000;
}

.dev-info-card:hover {
  border-color: #ff0000;
}

.franchise-card i {
  color: #ff0000;
}

.game-card-small:hover {
  border-color: #ff0000;
}
</style>
