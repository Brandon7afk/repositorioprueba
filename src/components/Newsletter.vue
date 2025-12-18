<template>
  <section class="newsletter">
    <div class="container">
      <h2>Mantente Informado</h2>
      <p>
        Suscríbete a nuestro boletín para recibir las últimas noticias y ofertas
      </p>
      <form class="newsletter-form" @submit.prevent="handleSubmit">
        <input
          type="email"
          class="newsletter-input"
          placeholder="Tu correo electrónico"
          v-model="email"
          required
        />
        <button type="submit" class="btn">Suscribirse</button>
      </form>
    </div>
  </section>
</template>

<script>
export default {
  name: "Newsletter",
  data() {
    return {
      email: "",
    };
  },
  methods: {
    handleSubmit() {
      alert(`¡Gracias por suscribirte con ${this.email}!`);
      this.email = "";
    },
  },
};
</script>

<style scoped>
.newsletter {
  background-color: var(--secondary-color);
  padding: 60px 0;
  text-align: center;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.newsletter h2 {
  margin-bottom: 15px;
}

.newsletter p {
  color: var(--text-secondary);
  margin-bottom: 30px;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

.newsletter-form {
  display: flex;
  max-width: 500px;
  margin: 0 auto;
  gap: 10px;
}

.newsletter-input {
  flex: 1;
  background-color: var(--accent-color);
  border: 2px solid transparent;
  border-radius: var(--border-radius);
  padding: 12px 15px;
  color: var(--text-color);
  font-size: 1rem;
  transition: var(--transition);
}

.newsletter-input:focus {
  outline: none;
  border-color: var(--highlight-color);
}

@media (max-width: 768px) {
  .newsletter-form {
    flex-direction: column;
  }
}
</style>
