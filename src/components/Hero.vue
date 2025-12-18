<template>
  <section id="inicio" class="hero">
    <div class="container">
      <h1>Tu fuente de información sobre videojuegos</h1>
      <p>
        Encuentra información detallada, compara precios, descubre
        desarrolladoras y mantente al día con las últimas noticias del mundo
        gamer.
      </p>
      <div class="hero-buttons">
        <a href="#explorar" class="btn">Explorar Juegos</a>
        <a href="#comparador" class="btn btn-secondary">Comparar Precios</a>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Hero",
};
</script>

<style scoped>
.hero {
  background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)),
    url("https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80");
  background-size: cover;
  background-position: center;
  padding: 120px 0;
  text-align: center;
  position: relative;
}

.hero h1 {
  font-size: 2.5rem;
  margin-bottom: 20px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
  font-family: "Orbitron", sans-serif;
}

.hero p {
  font-size: 1.125rem;
  max-width: 700px;
  margin: 0 auto 30px;
  color: var(--text-secondary);
}

.hero-buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
  flex-wrap: wrap;
}

@media (max-width: 768px) {
  .hero {
    padding: 80px 0;
  }

  .hero h1 {
    font-size: 1.75rem;
  }

  .hero p {
    font-size: 1rem;
  }
}
</style>
