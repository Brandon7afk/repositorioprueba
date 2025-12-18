<template>
  <section id="explorar">
    <div class="container">
      <h2 class="section-title">Juegos Destacados</h2>

      <!-- Filtros y Ordenamiento -->
      <div class="filters-section">
        <div class="filters">
          <div class="filter-group">
            <button
              v-for="filter in filters"
              :key="filter.value"
              class="filter-btn"
              :class="{ active: currentFilter === filter.value }"
              @click="handleFilter(filter.value)"
            >
              {{ filter.label }}
            </button>
          </div>

          <select class="sort-select" v-model="currentSort" @change="handleSort">
            <option value="popularidad">Ordenar por: Popularidad</option>
            <option value="precio-asc">Precio: Menor a Mayor</option>
            <option value="precio-desc">Precio: Mayor a Menor</option>
            <option value="lanzamiento">Fecha de Lanzamiento</option>
            <option value="valoracion">Mejor Valorados</option>
          </select>
        </div>
      </div>

      <!-- Grid de Juegos -->
      <div class="games-grid">
        <div v-for="game in filteredGames" :key="game.id" class="game-card">
          
          <div class="game-badge" v-if="game.badge">{{ game.badge }}</div>

          <img :src="game.image" :alt="game.title" class="game-img" />

          <div class="game-info">
            <h3 class="game-title">{{ game.title }}</h3>

            <div class="game-meta">
              <span>{{ game.developer }}</span>
              <span>{{ game.year }}</span>
            </div>

            <div class="game-platforms">
              <span
                v-for="platform in game.platforms"
                :key="platform"
                class="platform-tag"
              >
                {{ platform }}
              </span>
            </div>

            <div class="game-rating">
              <div class="stars">
                <i
                  v-for="n in 5"
                  :key="n"
                  :class="getStarClass(n, game.rating)"
                ></i>
              </div>
              <span class="rating-value">{{ game.rating }}/5</span>
            </div>

            <div class="game-price">
              ${{ game.price.toFixed(2) }}
              <span v-if="game.discount > 0" class="game-discount">
                -{{ game.discount }}%
              </span>
            </div>

            <div class="game-actions">
              <button class="btn" @click="viewDetails(game)">
                Ver Detalles
              </button>

              <!-- 🔥 BOTÓN DE STEAM -->
              <button class="btn" @click="openSteam(game.steamUrl)">
                Ver Oferta
              </button>

              <button
                class="favorite-heart-btn"
                @click="toggleFavorite(game.id)"
                :class="{ favorited: isFavorite(game.id) }"
              >
                <i class="fas fa-heart"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="filteredGames.length === 0" class="no-results">
        <i class="fas fa-gamepad"></i>
        <h3>No se encontraron juegos</h3>
        <p>Intenta con otros filtros</p>
        <button class="btn" @click="resetFilters">Mostrar Todos</button>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "GamesSection",

  data() {
    return {
      currentFilter: "all",
      currentSort: "popularidad",

      filters: [
        { value: "all", label: "Todos" },
        { value: "accion", label: "Acción" },
        { value: "aventura", label: "Aventura" },
        { value: "rpg", label: "RPG" },
        { value: "estrategia", label: "Estrategia" },
        { value: "deportes", label: "Deportes" },
        { value: "shooter", label: "Shooter" },
        { value: "indie", label: "Indie" },
      ],

      games: [
  {
    id: 1,
    title: "Cyberpunk 2077",
    developer: "CD Projekt Red",
    year: 2020,
    platforms: ["PC", "PS5", "Xbox Series X"],
    rating: 4.5,
    price: 39.99,
    discount: 20,
    badge: "Oferta",
    genre: "rpg",
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&w=500&q=80",
    description: "Un RPG de mundo abierto ambientado en Night City.",
    steamUrl: "https://store.steampowered.com/app/1091500/"
  },

  {
    id: 2,
    title: "The Legend of Zelda: Tears of the Kingdom",
    developer: "Nintendo",
    year: 2023,
    platforms: ["Nintendo Switch"],
    rating: 5,
    price: 59.99,
    discount: 0,
    badge: "Nuevo",
    genre: "aventura",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=500&q=80",
    description:
      "Una aventura épica explorando los cielos y tierras de Hyrule.",
    steamUrl: "https://zelda.nintendo.com/tears-of-the-kingdom/"
  },

  {
    id: 3,
    title: "God of War Ragnarök",
    developer: "Santa Monica Studio",
    year: 2022,
    platforms: ["PS5", "PS4"],
    rating: 5,
    price: 69.99,
    discount: 0,
    badge: "Exclusivo",
    genre: "accion",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=500&q=80",
    description:
      "Kratos y Atreus se embarcan en un viaje mítico lleno de acción.",
    steamUrl: "https://www.playstation.com/games/god-of-war-ragnarok/"
  },

{
  id: 4,
  title: "Elden Ring",
  developer: "FromSoftware",
  year: 2022,
  platforms: ["PC", "PS5", "Xbox Series X", "PS4"],
  rating: 5,
  price: 49.99,
  discount: 0,
  badge: "Más Vendido",
  genre: "rpg",
  image: "https://images.unsplash.com/photo-1635863138275-d9b33299680a?auto=format&fit=crop&w=500&q=80",
  description:
    "Un RPG de acción en un mundo de fantasía creado por Hidetaka Miyazaki y George R. R. Martin.",
  steamUrl: "https://store.steampowered.com/app/1245620/ELDEN_RING/"
}


]

    };
  },

  computed: {
    filteredGames() {
      let games = [...this.games];

      if (this.currentFilter !== "all") {
        games = games.filter((game) => game.genre === this.currentFilter);
      }

      switch (this.currentSort) {
        case "precio-asc":
          return games.sort((a, b) => a.price - b.price);
        case "precio-desc":
          return games.sort((a, b) => b.price - a.price);
        case "lanzamiento":
          return games.sort((a, b) => b.year - a.year);
        case "valoracion":
          return games.sort((a, b) => b.rating - a.rating);
        default:
          return games.sort((a, b) => b.rating - a.rating);
      }
    },

    favorites() {
      return JSON.parse(localStorage.getItem("gameFavorites")) || [];
    },
  },

  methods: {
    handleFilter(filter) {
      this.currentFilter = filter;
    },

    handleSort() {},

    resetFilters() {
      this.currentFilter = "all";
      this.currentSort = "popularidad";
    },

    getStarClass(starNumber, rating) {
      if (starNumber <= Math.floor(rating)) {
        return "fas fa-star";
      } else if (starNumber - 0.5 <= rating) {
        return "fas fa-star-half-alt";
      } else {
        return "far fa-star";
      }
    },

    viewDetails(game) {
      alert(`Viendo detalles de: ${game.title}\n\n${game.description}`);
    },

    toggleFavorite(gameId) {
      let favorites = [...this.favorites];

      if (this.isFavorite(gameId)) {
        favorites = favorites.filter((id) => id !== gameId);
        this.$emit("favorite-removed", gameId);
      } else {
        favorites.push(gameId);
        this.$emit("favorite-added", gameId);
      }

      localStorage.setItem("gameFavorites", JSON.stringify(favorites));
      this.$forceUpdate();
    },

    isFavorite(gameId) {
      return this.favorites.includes(gameId);
    },

    openSteam(url) {
      window.open(url, "_blank");
    },
  },
};
</script>
<style scoped>
.filters-section {
  margin-bottom: 30px;
}

.filters {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.filter-group {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.filter-btn {
  background-color: var(--accent-color);
  color: var(--text-color);
  border: 2px solid transparent;
  padding: 10px 16px;
  border-radius: 20px;
  cursor: pointer;
  transition: var(--transition);
  font-weight: 500;
}

.filter-btn.active {
  background: var(--highlight-color);
  border-color: var(--text-color);
}

.filter-btn:hover:not(.active) {
  background: rgba(233, 69, 96, 0.3);
  border-color: var(--highlight-color);
}

.sort-select {
  background-color: var(--accent-color);
  color: var(--text-color);
  border: 2px solid transparent;
  padding: 10px 16px;
  border-radius: var(--border-radius);
  cursor: pointer;
  min-width: 200px;
}

.sort-select:focus {
  outline: none;
  border-color: var(--highlight-color);
}

.games-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 40px;
}

.game-card {
  background: var(--secondary-color);
  border-radius: var(--border-radius);
  overflow: hidden;
  transition: var(--transition);
  border: 1px solid rgba(255, 255, 255, 0.1);
  position: relative;
}

.game-card:hover {
  transform: translateY(-10px);
  border-color: var(--highlight-color);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.4);
}

.game-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.game-info {
  padding: 20px;
}

.game-title {
  font-size: 1.125rem;
  margin-bottom: 10px;
  color: var(--text-color);
}

.game-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.game-platforms {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 10px;
}

.platform-tag {
  background-color: var(--accent-color);
  padding: 3px 8px;
  border-radius: 12px;
  font-size: 0.75rem;
}

.game-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
}

.stars {
  color: var(--warning-color);
}

.rating-value {
  font-size: 0.875rem;
  color: var(--text-secondary);
}

.game-price {
  font-weight: 700;
  color: var(--highlight-color);
  margin-bottom: 15px;
  font-size: 1.125rem;
}

.game-discount {
  color: var(--success-color);
  font-size: 0.875rem;
  margin-left: 5px;
  font-weight: 600;
}

.game-actions {
  display: flex;
  gap: 10px;
  align-items: center;
}

.game-actions .btn {
  flex: 1;
  padding: 8px 12px;
  font-size: 0.875rem;
}

.favorite-heart-btn {
  background: transparent;
  border: 2px solid var(--text-secondary);
  color: var(--text-secondary);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.favorite-heart-btn:hover {
  border-color: var(--highlight-color);
  color: var(--highlight-color);
  transform: scale(1.1);
}

.favorite-heart-btn.favorited {
  background: var(--highlight-color);
  border-color: var(--highlight-color);
  color: white;
  animation: heartBeat 0.6s ease;
}

@keyframes heartBeat {
  0% { transform: scale(1); }
  25% { transform: scale(1.3); }
  50% { transform: scale(0.9); }
  75% { transform: scale(1.2); }
  100% { transform: scale(1); }
}

.game-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: var(--highlight-color);
  color: white;
  padding: 5px 10px;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 700;
  z-index: 2;
}

.no-results {
  text-align: center;
  padding: 60px 20px;
}

@media (max-width: 768px) {
  .filters {
    flex-direction: column;
    align-items: stretch;
  }

  .filter-group {
    justify-content: center;
  }

  .sort-select {
    min-width: 100%;
  }

  .games-grid {
    grid-template-columns: 1fr;
  }
}
</style>
