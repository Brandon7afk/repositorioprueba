<template>
  <header>
    <div class="container header-container">
      <div class="logo">
        <i class="fas fa-gamepad"></i>
        InfoJuegos
      </div>
      <button class="mobile-menu-btn" @click="toggleMobileMenu">☰</button>
      <ul class="nav-menu" :class="{ active: isMobileMenuOpen }">
        <li>
          <a href="#inicio" @click="closeMenu"
            ><i class="fas fa-home"></i> Inicio</a
          >
        </li>
        <li>
          <a href="#explorar" @click="closeMenu"
            ><i class="fas fa-compass"></i> Explorar</a
          >
        </li>
        <li>
          <a href="#comparador" @click="closeMenu"
            ><i class="fas fa-balance-scale"></i> Comparador</a
          >
        </li>
        <li>
          <a href="#desarrolladoras" @click="closeMenu"
            ><i class="fas fa-building"></i> Desarrolladoras</a
          >
        </li>
        <li>
          <a href="#noticias" @click="closeMenu"
            ><i class="fas fa-newspaper"></i> Noticias</a
          >
        </li>
        <li>
          <a href="#usuario" @click="closeMenu"
            ><i class="fas fa-user"></i> Mi Cuenta</a
          >
        </li>
      </ul>
      <div class="user-actions" :class="{ active: isMobileMenuOpen }">
        <div class="search-container">
          <input
            type="text"
            class="search-input"
            placeholder="Buscar juegos..."
            v-model="searchTerm"
            @keyup.enter="handleSearch"
          />
          <button class="search-btn" @click="handleSearch">
            <i class="fas fa-search"></i>
          </button>
        </div>
        <button class="theme-toggle" @click="toggleTheme">
          <i class="fas fa-moon"></i>
        </button>
      </div>
    </div>
  </header>
</template>

<script>
export default {
  name: "Header",
  data() {
    return {
      isMobileMenuOpen: false,
      searchTerm: "",
    };
  },
  methods: {
    toggleMobileMenu() {
      this.isMobileMenuOpen = !this.isMobileMenuOpen;
    },
    closeMenu() {
      this.isMobileMenuOpen = false;
    },
    toggleTheme() {
      document.body.classList.toggle("light-theme");
    },
    handleSearch() {
      if (this.searchTerm.trim()) {
        alert(`Buscando: ${this.searchTerm}`);
        this.searchTerm = "";
      }
    },
  },
};
</script>

<style scoped>
header {
  background-color: var(--secondary-color);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
}

.logo {
  font-family: "Press Start 2P", cursive;
  font-size: 1rem;
  color: var(--highlight-color);
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: 20px;
}

.nav-menu a {
  color: var(--text-color);
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 15px;
  border-radius: var(--border-radius);
  transition: var(--transition);
  text-decoration: none;
}

.nav-menu a:hover,
.nav-menu a.active {
  background: var(--highlight-color);
  color: white;
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 15px;
}

.search-container {
  position: relative;
  display: flex;
  align-items: center;
}

.search-input {
  background-color: var(--accent-color);
  border: 2px solid transparent;
  border-radius: 25px;
  padding: 10px 45px 10px 15px;
  color: var(--text-color);
  width: 250px;
  transition: var(--transition);
}

.search-input:focus {
  outline: none;
  border-color: var(--highlight-color);
}

.search-btn {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  color: var(--text-color);
  cursor: pointer;
  padding: 5px;
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  color: var(--text-color);
  font-size: 1.25rem;
  cursor: pointer;
  padding: 5px;
}

.theme-toggle {
  background: var(--accent-color);
  border: none;
  color: var(--text-color);
  cursor: pointer;
  padding: 10px;
  border-radius: 50%;
  transition: var(--transition);
}

.theme-toggle:hover {
  background: var(--highlight-color);
  transform: scale(1.1);
}

@media (max-width: 768px) {
  .mobile-menu-btn {
    display: block;
  }

  .nav-menu,
  .user-actions {
    position: fixed;
    top: 70px;
    left: -100%;
    width: 100%;
    height: calc(100vh - 70px);
    background-color: var(--secondary-color);
    flex-direction: column;
    align-items: center;
    padding-top: 50px;
    transition: var(--transition);
  }

  .user-actions {
    flex-direction: column;
    gap: 20px;
  }

  .nav-menu.active,
  .user-actions.active {
    left: 0;
  }

  .nav-menu li {
    margin: 15px 0;
  }

  .search-input {
    width: 200px;
  }
}
</style>
