<template>
  <div class="developer-page">
    <div class="dev-hero" :style="heroStyle">
      <div class="container">
        <div class="dev-hero-content">
          <img
            :src="developer.logo"
            :alt="developer.name"
            class="dev-hero-logo"
          />
          <div>
            <h1>{{ developer.name }}</h1>
            <p>{{ developer.description }}</p>
            <div class="dev-stats">
              <div class="stat">
                <div class="stat-value">{{ developer.years }}+</div>
                <div class="stat-label">Años</div>
              </div>
              <div class="stat">
                <div class="stat-value">{{ developer.games }}+</div>
                <div class="stat-label">Juegos</div>
              </div>
              <div class="stat">
                <div class="stat-value">{{ developer.employees }}+</div>
                <div class="stat-label">Empleados</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container">
      <div class="dev-info-grid">
        <!-- Información de la empresa -->
        <div class="dev-info-card">
          <h3><i class="fas fa-info-circle"></i> Información de la Empresa</h3>
          <p><strong>Fundación:</strong> {{ developer.foundation }}</p>
          <p><strong>País:</strong> {{ developer.country }}</p>
          <p><strong>Sede:</strong> {{ developer.headquarters }}</p>
          <p>
            <strong>Sitio web:</strong>
            <a :href="developer.website" target="_blank">{{
              developer.website
            }}</a>
          </p>
        </div>

        <!-- Liderazgo -->
        <div class="dev-info-card">
          <h3><i class="fas fa-users"></i> Liderazgo</h3>
          <div class="leadership-grid">
            <div
              class="leader-card"
              v-for="leader in developer.leadership"
              :key="leader.name"
            >
              <div class="leader-avatar">
                <i class="fas fa-user"></i>
              </div>
              <h4>{{ leader.name }}</h4>
              <p>{{ leader.position }}</p>
            </div>
          </div>
        </div>

        <!-- Franquicias Principales -->
        <div class="dev-info-card">
          <h3><i class="fas fa-crown"></i> Franquicias Principales</h3>
          <ul>
            <li v-for="franchise in developer.franchises" :key="franchise">
              <strong>{{ franchise }}</strong>
            </li>
          </ul>
        </div>

        <!-- Juegos Destacados -->
        <div class="dev-info-card" style="grid-column: span 2">
          <h3><i class="fas fa-gamepad"></i> Juegos Destacados</h3>
          <div class="games-grid">
            <div
              class="game-card"
              v-for="game in developer.featuredGames"
              :key="game.title"
            >
              <img :src="game.image" :alt="game.title" class="game-img" />
              <div class="game-info">
                <h4>{{ game.title }}</h4>
                <p>{{ game.year }}</p>
                <div class="game-rating">
                  <div class="stars">
                    <i
                      v-for="star in 5"
                      :key="star"
                      :class="getStarClass(star, game.rating)"
                    ></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Historia -->
        <div class="dev-info-card" style="grid-column: span 3">
          <h3><i class="fas fa-book"></i> Historia</h3>
          <p v-for="paragraph in developer.history" :key="paragraph">
            {{ paragraph }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "NintendoPage",
  data() {
    return {
      developer: {
        id: "nintendo",
        name: "Nintendo",
        logo: "/images/logos/nintendo.jpg",
        description:
          "Icono de la industria, creadores de franquicias legendarias como Mario, Zelda y Pokémon que han definido generaciones de gamers.",
        years: 134,
        games: 200,
        employees: 6000,
        foundation: "23 de septiembre de 1889",
        country: "Japón",
        headquarters: "Kioto, Japón",
        website: "https://www.nintendo.com",
        leadership: [
          { name: "Shuntaro Furukawa", position: "Presidente" },
          { name: "Shigeru Miyamoto", position: "Director Representante" },
          { name: "Ko Shiota", position: "Director Senior" },
        ],
        franchises: [
          "Super Mario",
          "The Legend of Zelda",
          "Pokémon",
          "Animal Crossing",
          "Splatoon",
          "Metroid",
          "Donkey Kong",
          "Star Fox",
        ],
        featuredGames: [
          {
            title: "The Legend of Zelda: Tears of the Kingdom",
            year: 2023,
            rating: 5,
            image: "/images/juegos/zelda.jpg",
          },
          {
            title: "Super Mario Odyssey",
            year: 2017,
            rating: 5,
            image: "/images/juegos/mario_odyssey.jpg",
          },
          {
            title: "Animal Crossing: New Horizons",
            year: 2020,
            rating: 4.5,
            image: "/images/juegos/animal_crossing.jpg",
          },
          {
            title: "Pokémon Scarlet & Violet",
            year: 2022,
            rating: 4,
            image: "/images/juegos/pokemon_scarlet_violet.jpg",
          },
        ],
        history: [
          "Nintendo fue fundada originalmente en 1889 por Fusajiro Yamauchi para producir y comercializar hanafuda, cartas de juego tradicionales japonesas. En la década de 1960, la empresa comenzó a aventurarse en diversos negocios antes de establecerse como empresa de videojuegos.",
          "La compañía revolucionó la industria con el lanzamiento de la Nintendo Entertainment System (NES) en 1985, salvando prácticamente a la industria de los videojuegos tras la crisis de 1983. Desde entonces, Nintendo ha sido sinónimo de innovación y juegos familiares.",
          "Con innovaciones como la Wii, Nintendo DS y Switch, Nintendo ha demostrado repetidamente su capacidad para reinventar la forma en que jugamos, enfocándose siempre en la experiencia del jugador por encima de la potencia técnica.",
        ],
      },
    };
  },
  computed: {
    heroStyle() {
      return {
        background: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/images/developers/nintendo-bg.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      };
    },
  },
  methods: {
    getStarClass(star, rating) {
      if (star <= Math.floor(rating)) {
        return "fas fa-star";
      } else if (star - 0.5 <= rating) {
        return "fas fa-star-half-alt";
      } else {
        return "far fa-star";
      }
    },
  },
};
</script>

<style scoped>
/* Estilos específicos de la página de desarrolladora */
.dev-hero {
  padding: 100px 0 60px;
  background-size: cover !important;
  background-position: center !important;
  position: relative;
}

.dev-hero-content {
  display: flex;
  align-items: center;
  gap: 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.dev-hero-logo {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  border: 5px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
  object-fit: cover;
}

.dev-info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 30px;
  margin: 50px 0;
  align-items: start;
}

.dev-info-card {
  background: var(--card-bg);
  border-radius: var(--border-radius);
  padding: 30px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: var(--transition);
  height: fit-content;
}

.dev-info-card:hover {
  transform: translateY(-5px);
  border-color: var(--highlight-color);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.games-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.game-card {
  background: var(--secondary-color);
  border-radius: var(--border-radius);
  overflow: hidden;
  transition: var(--transition);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.game-card:hover {
  transform: translateY(-5px);
  border-color: var(--highlight-color);
}

.game-img {
  width: 100%;
  height: 120px;
  object-fit: cover;
}

.game-info {
  padding: 15px;
}

.leadership-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.leader-card {
  text-align: center;
  padding: 20px;
  background: var(--secondary-color);
  border-radius: var(--border-radius);
  transition: var(--transition);
}

.leader-card:hover {
  transform: translateY(-3px);
  background: rgba(255, 255, 255, 0.05);
}

.leader-avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    var(--accent-color),
    var(--highlight-color)
  );
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 15px;
  font-size: var(--font-lg);
}

/* Responsive */
@media (max-width: 1200px) {
  .dev-info-grid {
    grid-template-columns: 1fr 1fr;
  }

  .dev-info-card:nth-child(4),
  .dev-info-card:nth-child(5),
  .dev-info-card:nth-child(6) {
    grid-column: span 2;
  }
}

@media (max-width: 768px) {
  .dev-info-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .dev-info-card:nth-child(4),
  .dev-info-card:nth-child(5),
  .dev-info-card:nth-child(6) {
    grid-column: span 1;
  }

  .games-grid {
    grid-template-columns: 1fr;
  }

  .dev-hero-content {
    flex-direction: column;
    text-align: center;
    gap: 30px;
  }

  .dev-hero-logo {
    width: 150px;
    height: 150px;
  }
}
</style>
