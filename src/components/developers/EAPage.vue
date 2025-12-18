<template>
  <div class="developer-page">
    <Header />

    <!-- Hero Section -->
    <section
      class="dev-hero"
      style="
        background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
          url('https://images.unsplash.com/photo-1593305841991-05c297ba4575?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80');
      "
    >
      <div class="container">
        <div class="dev-hero-content">
          <img
            src="/images/logos/electronic-arts.png"
            alt="Electronic Arts"
            class="dev-hero-logo"
            @error="handleImageError"
          />
          <div class="dev-hero-text">
            <h1>Electronic Arts</h1>
            <p>
              Publicadores de FIFA, Battlefield y The Sims. Una de las mayores
              empresas de videojuegos.
            </p>
            <div class="dev-stats">
              <div class="stat">
                <div class="stat-value">42+</div>
                <div class="stat-label">Años</div>
              </div>
              <div class="stat">
                <div class="stat-value">300+</div>
                <div class="stat-label">Juegos</div>
              </div>
              <div class="stat">
                <div class="stat-value">12,900+</div>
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
              Electronic Arts Inc. (EA) es una empresa estadounidense
              desarrolladora y distribuidora de videojuegos, fundada el 27 de
              mayo de 1982 por Trip Hawkins.
            </p>
            <p>
              EA es uno de los mayores publishers de videojuegos del mundo. La
              empresa es conocida por franquicias como FIFA, Madden NFL, The
              Sims, Battlefield y Need for Speed.
            </p>
          </div>

          <!-- Logros -->
          <div class="dev-info-card">
            <h3><i class="fas fa-trophy"></i> Logros Destacados</h3>
            <ul>
              <li>🏆 Uno de los mayores publishers de videojuegos del mundo</li>
              <li>
                🏆 Franquicia FIFA con más de 325 millones de copias vendidas
              </li>
              <li>
                🏆 The Sims - una de las series de videojuegos más vendidas
              </li>
              <li>🏆 Múltiples estudios de desarrollo alrededor del mundo</li>
            </ul>
          </div>

          <!-- Franquicias Principales -->
          <div class="dev-info-card">
            <h3><i class="fas fa-gamepad"></i> Franquicias Principales</h3>
            <div class="franchises-grid">
              <div class="franchise-card">
                <i class="fas fa-futbol"></i>
                <span>FIFA</span>
              </div>
              <div class="franchise-card">
                <i class="fas fa-football"></i>
                <span>Madden NFL</span>
              </div>
              <div class="franchise-card">
                <i class="fas fa-home"></i>
                <span>The Sims</span>
              </div>
              <div class="franchise-card">
                <i class="fas fa-tank"></i>
                <span>Battlefield</span>
              </div>
            </div>
          </div>

          <!-- Información Corporativa -->
          <div class="dev-info-card">
            <h3><i class="fas fa-building"></i> Información Corporativa</h3>
            <ul>
              <li><strong>Fundación:</strong> 27 de mayo de 1982</li>
              <li><strong>Sede:</strong> Redwood City, California, EE.UU.</li>
              <li><strong>CEO:</strong> Andrew Wilson</li>
              <li><strong>Empleados:</strong> 12,900+</li>
              <li><strong>Estudios:</strong> EA Sports, BioWare, DICE, etc.</li>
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
  name: "EAPage",
  components: {
    Header,
    Footer,
  },
  data() {
    return {
      featuredGames: [
        {
          id: 1,
          title: "FIFA 23",
          year: 2022,
          image:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        },
        {
          id: 2,
          title: "The Sims 4",
          year: 2014,
          image:
            "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        },
        {
          id: 3,
          title: "Battlefield 2042",
          year: 2021,
          image:
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        },
        {
          id: 4,
          title: "Need for Speed Heat",
          year: 2019,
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
/* Estilos específicos para Electronic Arts */
.dev-hero-text h1 {
  color: #f9a602; /* Naranja EA */
}

.stat-value {
  color: #f9a602;
}

.dev-info-card:hover {
  border-color: #f9a602;
}

.franchise-card i {
  color: #f9a602;
}

.game-card-small:hover {
  border-color: #f9a602;
}
</style>
