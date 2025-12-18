<template>
  <div id="app" :class="{ 'light-theme': isLightTheme }">
    <Header @toggle-theme="toggleTheme" />
    <router-view></router-view>
    <Footer />
  </div>
</template>

<script>
import Header from "./components/Header.vue";
import Footer from "./components/Footer.vue";

export default {
  name: "App",
  components: {
    Header,
    Footer,
  },
  data() {
    return {
      isLightTheme: false,
    };
  },
  methods: {
    toggleTheme() {
      this.isLightTheme = !this.isLightTheme;
    },
  },
};
</script>

<style>
/* Variables CSS y estilos globales */
:root {
  --primary-color: #1a1a2e;
  --secondary-color: #16213e;
  --accent-color: #0f3460;
  --highlight-color: #e94560;
  --text-color: #f1f1f1;
  --text-secondary: #b8b8b8;
  --card-bg: #2d3047;
  --border-radius: 12px;
  --transition: all 0.3s ease;
  --success-color: #4caf50;
  --warning-color: #ff9800;
  --error-color: #f44336;
}

.light-theme {
  --primary-color: #f5f5f5;
  --secondary-color: #ffffff;
  --accent-color: #e0e0e0;
  --text-color: #333333;
  --text-secondary: #666666;
  --card-bg: #ffffff;
}

/* Resto de estilos globales del CSS original */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  background-color: var(--primary-color);
  color: var(--text-color);
  line-height: 1.6;
}

.container {
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
}

/* ... resto de estilos globales */
/* Variables CSS - Mantener estas en App.vue */
:root {
  --primary-color: #1a1a2e;
  --secondary-color: #16213e;
  --accent-color: #0f3460;
  --highlight-color: #e94560;
  --text-color: #f1f1f1;
  --text-secondary: #b8b8b8;
  --card-bg: #2d3047;
  --border-radius: 12px;
  --transition: all 0.3s ease;
  --success-color: #4caf50;
  --warning-color: #ff9800;
  --error-color: #f44336;
}

/* Reset y estilos base */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  background-color: var(--primary-color);
  color: var(--text-color);
  line-height: 1.6;
}

.container {
  width: 90%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
}

.btn {
  display: inline-block;
  background: linear-gradient(135deg, var(--highlight-color), #ff6b8b);
  color: white;
  padding: 12px 24px;
  border-radius: var(--border-radius);
  border: none;
  cursor: pointer;
  transition: var(--transition);
  font-weight: 600;
  text-decoration: none;
  text-align: center;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(233, 69, 96, 0.4);
}

.btn-secondary {
  background: linear-gradient(135deg, var(--accent-color), #1a5fb4);
}

.btn-secondary:hover {
  box-shadow: 0 5px 15px rgba(15, 52, 96, 0.4);
}

/* Section Titles */
.section-title {
  text-align: center;
  margin-bottom: 50px;
  position: relative;
  font-size: 1.5rem;
  font-family: "Orbitron", sans-serif;
}

.section-title::after {
  content: "";
  display: block;
  width: 80px;
  height: 4px;
  background: linear-gradient(
    90deg,
    var(--highlight-color),
    var(--accent-color)
  );
  margin: 15px auto 0;
  border-radius: 2px;
}

section {
  padding: 80px 0;
}

@media (max-width: 768px) {
  section {
    padding: 60px 0;
  }
}
</style>
