<template>
  <section id="usuario">
    <div class="container">
      <h2 class="section-title">Mi Cuenta</h2>
      <div class="user-section">
        <div class="user-info">
          <div class="user-avatar">
            <i class="fas fa-user"></i>
          </div>
          <div>
            <h3>{{ user.name }}</h3>
            <p>{{ userStatus }}</p>
            <p class="user-email">{{ user.email }}</p>
          </div>
        </div>

        <div class="system-message" :class="messageType" v-if="systemMessage">
          {{ systemMessage }}
        </div>

        <div class="auth-buttons" v-if="!isLoggedIn">
          <button class="btn" @click="handleLogin">Iniciar Sesión</button>
          <button class="btn btn-secondary" @click="handleRegister">
            Registrarse
          </button>
          <button class="btn" @click="handlePremium">Obtener Premium</button>
        </div>

        <div v-else class="user-content">
          <div class="user-stats">
            <div class="stat-card">
              <div class="stat-icon">
                <i class="fas fa-heart"></i>
              </div>
              <div class="stat-info">
                <div class="stat-value">{{ favoriteGames.length }}</div>
                <div class="stat-label">Juegos Favoritos</div>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-icon">
                <i class="fas fa-crown"></i>
              </div>
              <div class="stat-info">
                <div class="stat-value">{{ user.type }}</div>
                <div class="stat-label">Tipo de Cuenta</div>
              </div>
            </div>
          </div>

          <div class="favorites-section" v-if="favoriteGames.length > 0">
            <h3>Mis Juegos Favoritos</h3>
            <div class="favorites-grid">
              <div
                v-for="game in favoriteGames"
                :key="game.id"
                class="favorite-game-card"
              >
                <img
                  :src="game.image"
                  :alt="game.title"
                  class="favorite-game-img"
                />
                <div class="favorite-game-info">
                  <h4>{{ game.title }}</h4>
                  <p class="game-developer">{{ game.developer }}</p>
                  <div class="favorite-game-meta">
                    <span class="game-price">${{ game.price.toFixed(2) }}</span>
                    <div class="game-rating">
                      <i
                        v-for="n in 5"
                        :key="n"
                        :class="getStarClass(n, game.rating)"
                      ></i>
                    </div>
                  </div>
                  <div class="favorite-game-actions">
                    <button class="btn btn-sm" @click="viewGameDetails(game)">
                      Ver Detalles
                    </button>
                    <button
                      class="favorite-heart-btn favorited"
                      @click="removeFromFavorites(game.id)"
                      title="Quitar de favoritos"
                    >
                      <i class="fas fa-heart"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="no-favorites">
            <i class="fas fa-heart"></i>
            <h3>No tienes juegos favoritos</h3>
            <p>
              Agrega algunos juegos a tus favoritos desde la sección de explorar
            </p>
            <button class="btn" @click="scrollToGames">Explorar Juegos</button>
          </div>

          <div class="user-actions" v-if="isLoggedIn">
            <button
              class="btn btn-secondary"
              @click="handlePremium"
              v-if="user.type !== 'premium'"
            >
              <i class="fas fa-crown"></i> Obtener Premium
            </button>
            <button class="btn btn-logout" @click="handleLogout">
              <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "UserSection",
  data() {
    return {
      user: {
        name: "Invitado",
        email: "",
        type: "guest",
      },
      systemMessage: "",
      messageType: "info",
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
          image:
            "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
          description: "Un RPG de mundo abierto ambientado en Night City...",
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
          image:
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
          description:
            "Una aventura épica que lleva a Link a los cielos sobre Hyrule...",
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
          image:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
          description: "Kratos y Atreus se embarcan en un viaje mítico...",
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
          image:
            "https://images.unsplash.com/photo-1635863138275-d9b33299680a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80",
          description: "Un RPG de acción en un mundo de fantasía...",
        },
      ],
    };
  },
  computed: {
    isLoggedIn() {
      return this.user.type !== "guest";
    },
    userStatus() {
      if (this.user.type === "guest") {
        return "No has iniciado sesión";
      } else if (this.user.type === "registered") {
        return "Usuario registrado";
      } else {
        return "Usuario Premium";
      }
    },
    favoriteGames() {
      const favorites = JSON.parse(localStorage.getItem("gameFavorites")) || [];
      return this.games.filter((game) => favorites.includes(game.id));
    },
  },
  methods: {
    handleLogin() {
      // Simular inicio de sesión
      this.user = {
        name: "Juan Pérez",
        email: "juan@example.com",
        type: "registered",
      };
      this.showMessage(`¡Bienvenido de nuevo, ${this.user.name}!`, "success");
    },
    handleRegister() {
      this.showMessage("Redirigiendo al formulario de registro...", "info");
    },
    handlePremium() {
      if (this.user.type === "guest") {
        this.showMessage("Debes iniciar sesión para obtener Premium", "error");
        return;
      }
      this.user.type = "premium";
      this.showMessage(
        "¡Felicidades! Ahora eres un usuario Premium.",
        "success"
      );
    },
    handleLogout() {
      this.user = {
        name: "Invitado",
        email: "",
        type: "guest",
      };
      this.showMessage("Has cerrado sesión correctamente", "info");
    },
    removeFromFavorites(gameId) {
      const favorites = JSON.parse(localStorage.getItem("gameFavorites")) || [];
      const updatedFavorites = favorites.filter((id) => id !== gameId);
      localStorage.setItem("gameFavorites", JSON.stringify(updatedFavorites));
      this.showMessage("Juego removido de favoritos", "success");
      // Forzar actualización
      this.$forceUpdate();
    },
    viewGameDetails(game) {
      alert(`Viendo detalles de: ${game.title}\n\n${game.description}`);
    },
    scrollToGames() {
      document
        .getElementById("explorar")
        .scrollIntoView({ behavior: "smooth" });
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
    showMessage(message, type = "info") {
      this.systemMessage = message;
      this.messageType = type;
      setTimeout(() => {
        this.systemMessage = "";
      }, 5000);
    },
  },
  mounted() {
    // Escuchar cambios en favoritos
    window.addEventListener("storage", () => {
      this.$forceUpdate();
    });
  },
};
</script>

<style scoped>
.user-section {
  background-color: var(--secondary-color);
  padding: 40px;
  border-radius: var(--border-radius);
  margin-bottom: 30px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.user-info {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.user-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    var(--accent-color),
    var(--highlight-color)
  );
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.user-info h3 {
  margin-bottom: 5px;
  color: var(--highlight-color);
}

.user-email {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.system-message {
  padding: 15px 20px;
  border-radius: var(--border-radius);
  margin-bottom: 20px;
  border-left: 4px solid var(--accent-color);
  background: rgba(255, 255, 255, 0.05);
}

.system-message.success {
  background-color: rgba(76, 175, 80, 0.2);
  border-left-color: var(--success-color);
}

.system-message.error {
  background-color: rgba(244, 67, 54, 0.2);
  border-left-color: var(--error-color);
}

.system-message.info {
  background-color: rgba(33, 150, 243, 0.2);
  border-left-color: #2196f3;
}

.auth-buttons {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
}

.user-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  background: var(--card-bg);
  padding: 20px;
  border-radius: var(--border-radius);
  display: flex;
  align-items: center;
  gap: 15px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.stat-icon {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    var(--accent-color),
    var(--highlight-color)
  );
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.25rem;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: bold;
  color: var(--highlight-color);
  margin-bottom: 5px;
}

.stat-label {
  color: var(--text-secondary);
  font-size: 0.875rem;
}

.favorites-section {
  margin-top: 30px;
}

.favorites-section h3 {
  margin-bottom: 20px;
  color: var(--highlight-color);
}

.favorites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.favorite-game-card {
  background: var(--card-bg);
  border-radius: var(--border-radius);
  overflow: hidden;
  display: flex;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: var(--transition);
}

.favorite-game-card:hover {
  transform: translateY(-5px);
  border-color: var(--highlight-color);
}

.favorite-game-img {
  width: 100px;
  height: 120px;
  object-fit: cover;
}

.favorite-game-info {
  padding: 15px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.favorite-game-info h4 {
  margin-bottom: 5px;
  font-size: 1rem;
}

.game-developer {
  color: var(--text-secondary);
  font-size: 0.875rem;
  margin-bottom: 10px;
}

.favorite-game-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.game-price {
  color: var(--highlight-color);
  font-weight: bold;
}

.game-rating {
  color: var(--warning-color);
  font-size: 0.75rem;
}

.favorite-game-actions {
  display: flex;
  gap: 10px;
  align-items: center;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 0.75rem;
  flex: 1;
}

.favorite-heart-btn {
  background: transparent;
  border: 2px solid var(--highlight-color);
  color: var(--highlight-color);
  width: 35px;
  height: 35px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.favorite-heart-btn.favorited {
  background: var(--highlight-color);
  color: white;
}

.favorite-heart-btn:hover {
  transform: scale(1.1);
}

.no-favorites {
  text-align: center;
  padding: 40px 20px;
  color: var(--text-secondary);
}

.no-favorites i {
  font-size: 3rem;
  margin-bottom: 15px;
  color: var(--text-secondary);
}

.no-favorites h3 {
  margin-bottom: 10px;
  color: var(--text-color);
}

.user-actions {
  display: flex;
  gap: 15px;
  margin-top: 30px;
  flex-wrap: wrap;
}

.btn-logout {
  background: transparent;
  border: 2px solid var(--error-color);
  color: var(--error-color);
}

.btn-logout:hover {
  background: var(--error-color);
  color: white;
}

@media (max-width: 768px) {
  .user-section {
    padding: 25px;
  }

  .user-info {
    flex-direction: column;
    text-align: center;
  }

  .auth-buttons,
  .user-actions {
    flex-direction: column;
  }

  .favorite-game-card {
    flex-direction: column;
  }

  .favorite-game-img {
    width: 100%;
    height: 120px;
  }

  .user-stats {
    grid-template-columns: 1fr;
  }
}
</style>
