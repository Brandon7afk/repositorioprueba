<template>
  <section id="desarrolladoras">
    <div class="container">
      <h2 class="section-title">Desarrolladoras Destacadas</h2>
      <div class="devs-grid">
        <div
          v-for="dev in developers"
          :key="dev.id"
          class="dev-card"
          @click="goToDeveloper(dev.route)"
        >
          <img :src="dev.logo" :alt="dev.name" class="dev-logo" />
          <h3>{{ dev.name }}</h3>
          <p>{{ dev.description }}</p>
          <div class="dev-stats">
            <div class="stat">
              <div class="stat-value">{{ dev.years }}+</div>
              <div class="stat-label">Años</div>
            </div>
            <div class="stat">
              <div class="stat-value">{{ dev.games }}+</div>
              <div class="stat-label">Juegos</div>
            </div>
            <div class="stat">
              <div class="stat-value">{{ dev.employees }}+</div>
              <div class="stat-label">Empleados</div>
            </div>
          </div>
          <div class="dev-action">
            <button class="btn btn-small">Ver Detalles</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "DevelopersSection",
  data() {
    return {
      developers: [
        {
          id: "nintendo",
          name: "Nintendo",
          logo: "/images/logos/nintendo.jpg",
          description:
            "Icono de la industria, creadores de franquicias como Mario, Zelda y Pokémon.",
          years: 134,
          games: 200,
          employees: 6000,
          route: "/desarrolladoras/nintendo",
        },
        {
          id: "ubisoft",
          name: "Ubisoft",
          logo: "/images/logos/ubisoft.jpg",
          description:
            "Creadores de Assassin's Creed, Far Cry y Watch Dogs. Estudios franceses con presencia global.",
          years: 38,
          games: 150,
          employees: 20000,
          route: "/desarrolladoras/ubisoft",
        },
        {
          id: "cd-projekt-red",
          name: "CD Projekt Red",
          logo: "/images/logos/cd-projekt-red.jpg",
          description:
            "Creadores de The Witcher y Cyberpunk 2077. Estudios polacos reconocidos por sus RPG narrativos.",
          years: 22,
          games: 5,
          employees: 1000,
          route: "/desarrolladoras/cd-projekt-red",
        },
        {
          id: "fromsoftware",
          name: "FromSoftware",
          logo: "/images/logos/fromsoftware.png",
          description:
            "Conocidos por sus juegos desafiantes como Dark Souls, Bloodborne y Elden Ring.",
          years: 38,
          games: 20,
          employees: 300,
          route: "/desarrolladoras/fromsoftware",
        },
        {
          id: "rockstar",
          name: "Rockstar Games",
          logo: "/images/logos/rockstar.png",
          description:
            "Desarrolladores de Grand Theft Auto, Red Dead Redemption y otras franquicias exitosas.",
          years: 26,
          games: 30,
          employees: 2000,
          route: "/desarrolladoras/rockstar",
        },
        {
          id: "electronic-arts",
          name: "Electronic Arts",
          logo: "/images/logos/electronic-arts.png",
          description:
            "Publicadores de FIFA, Battlefield y The Sims. Una de las mayores empresas de videojuegos.",
          years: 42,
          games: 300,
          employees: 12900,
          route: "/desarrolladoras/electronic-arts",
        },
      ],
    };
  },
  methods: {
    goToDeveloper(route) {
      this.$router.push(route);
    },
  },
};
</script>

<style scoped>
.devs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin: 3rem 0;
}

.dev-card {
  background-color: var(--card-bg);
  border-radius: var(--border-radius);
  padding: 25px;
  text-align: center;
  transition: var(--transition);
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  border: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;
  overflow: hidden;
}

.dev-card:hover {
  transform: translateY(-5px);
  border-color: var(--highlight-color);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.dev-card:hover .dev-action {
  opacity: 1;
  transform: translateY(0);
}

.dev-logo {
  width: 80px;
  height: 80px;
  object-fit: contain;
  margin: 0 auto 15px;
  border-radius: 50%;
  background-color: white;
  padding: 10px;
  border: 2px solid var(--accent-color);
  transition: var(--transition);
}

.dev-card:hover .dev-logo {
  transform: scale(1.1);
  border-color: var(--highlight-color);
}

.dev-card h3 {
  color: var(--highlight-color);
  margin-bottom: 15px;
  font-size: var(--font-lg);
}

.dev-card p {
  color: var(--text-secondary);
  margin-bottom: 20px;
  line-height: 1.5;
  flex-grow: 1;
}

.dev-stats {
  display: flex;
  gap: 20px;
  margin: 20px 0;
  flex-wrap: wrap;
  justify-content: center;
}

.stat {
  text-align: center;
}

.stat-value {
  font-size: var(--font-lg);
  font-weight: bold;
  color: var(--highlight-color);
  margin-bottom: 5px;
}

.stat-label {
  font-size: var(--font-sm);
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.dev-action {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.8));
  padding: 20px;
  opacity: 0;
  transform: translateY(10px);
  transition: var(--transition);
}

.btn-small {
  padding: 8px 16px;
  font-size: var(--font-sm);
}

/* Responsive */
@media (max-width: 768px) {
  .devs-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .dev-card {
    padding: 20px;
  }

  .dev-stats {
    gap: 15px;
  }

  .stat-value {
    font-size: var(--font-base);
  }
}

@media (max-width: 480px) {
  .devs-grid {
    grid-template-columns: 1fr;
  }

  .dev-card {
    padding: 15px;
  }
}
</style>
