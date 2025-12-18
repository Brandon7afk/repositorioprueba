<template>
  <div class="developer-page">
    <Header />

    <!-- Hero Section -->
    <section
      class="dev-hero"
      style="
        background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
          url('https://images.unsplash.com/photo-1635863138275-d9b33299680a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80');
      "
    >
      <div class="container">
        <div class="dev-hero-content">
          <img
            src="/images/logos/fromsoftware.png"
            alt="FromSoftware"
            class="dev-hero-logo"
            @error="handleImageError"
          />
          <div class="dev-hero-text">
            <h1>FromSoftware</h1>
            <p>
              Conocidos por sus juegos desafiantes como Dark Souls, Bloodborne y
              Elden Ring.
            </p>
            <div class="dev-stats">
              <div class="stat">
                <div class="stat-value">38+</div>
                <div class="stat-label">Años</div>
              </div>
              <div class="stat">
                <div class="stat-value">20+</div>
                <div class="stat-label">Juegos</div>
              </div>
              <div class="stat">
                <div class="stat-value">300+</div>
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
              FromSoftware, Inc. es una empresa japonesa desarrolladora de
              videojuegos, fundada en noviembre de 1986. La compañía es conocida
              por crear varias series de videojuegos de culto.
            </p>
            <p>
              FromSoftware ganó reconocimiento internacional con el lanzamiento
              de Demon's Souls en 2009, seguido por la serie Dark Souls,
              Bloodborne y Sekiro: Shadows Die Twice.
            </p>
          </div>

          <!-- Logros -->
          <div class="dev-info-card">
            <h3><i class="fas fa-trophy"></i> Logros Destacados</h3>
            <ul>
              <li>🏆 Elden Ring - Juego del Año 2022</li>
              <li>🏆 Sekiro: Shadows Die Twice - Juego del Año 2019</li>
              <li>🏆 Creación del género "Souls-like"</li>
              <li>🏆 Reconocimiento por su diseño de juego desafiante</li>
            </ul>
          </div>

          <!-- Franquicias Principales -->
          <div class="dev-info-card">
            <h3><i class="fas fa-gamepad"></i> Franquicias Principales</h3>
            <div class="franchises-grid">
              <div class="franchise-card">
                <i class="fas fa-fire"></i>
                <span>Dark Souls</span>
              </div>
              <div class="franchise-card">
                <i class="fas fa-moon"></i>
                <span>Bloodborne</span>
              </div>
              <div class="franchise-card">
                <i class="fas fa-dragon"></i>
                <span>Elden Ring</span>
              </div>
              <div class="franchise-card">
                <i class="fas fa-shield-alt"></i>
                <span>Armored Core</span>
              </div>
            </div>
          </div>

          <!-- Información Corporativa -->
          <div class="dev-info-card">
            <h3><i class="fas fa-building"></i> Información Corporativa</h3>
            <ul>
              <li><strong>Fundación:</strong> Noviembre de 1986</li>
              <li><strong>Sede:</strong> Tokio, Japón</li>
              <li><strong>Presidente:</strong> Hidetaka Miyazaki</li>
              <li><strong>Empleados:</strong> 300+</li>
              <li><strong>Género:</strong> Acción-RPG, Mech sim</li>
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
  name: "FromSoftwarePage",
  components: {
    Header,
    Footer,
  },
  data() {
    return {
      featuredGames: [
        {
          id: 1,
          title: "Elden Ring",
          year: 2022,
          image:
            "https://images.unsplash.com/photo-1635863138275-d9b33299680a?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        },
        {
          id: 2,
          title: "Dark Souls III",
          year: 2016,
          image:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        },
        {
          id: 3,
          title: "Bloodborne",
          year: 2015,
          image:
            "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
        },
        {
          id: 4,
          title: "Sekiro: Shadows Die Twice",
          year: 2019,
          image:
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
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
/* Estilos específicos para FromSoftware */
.dev-hero-text h1 {
  color: #8b0000; /* Rojo oscuro */
}

.stat-value {
  color: #8b0000;
}

.dev-info-card:hover {
  border-color: #8b0000;
}

.franchise-card i {
  color: #8b0000;
}

.game-card-small:hover {
  border-color: #8b0000;
}
</style>
