<template>
  <section id="noticias">
    <div class="container">
      <h2 class="section-title">Últimas Noticias</h2>
      <div class="news-grid">
        <div v-for="newsItem in news" :key="newsItem.id" class="news-card">
          <img :src="newsItem.image" :alt="newsItem.title" class="news-img" />
          <div class="news-content">
            <span class="news-category">{{ newsItem.category }}</span>
            <div class="news-date">
              <i class="far fa-calendar"></i> {{ formatDate(newsItem.date) }}
            </div>
            <h3 class="news-title">{{ newsItem.title }}</h3>
            <p class="news-excerpt">{{ newsItem.excerpt }}</p>
            <button class="btn" @click="readMore(newsItem.title)">
              Leer Más
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { newsData } from "../data/news";

export default {
  name: "NewsSection",
  data() {
    return {
      news: newsData,
    };
  },
  methods: {
    formatDate(dateString) {
      const date = new Date(dateString);
      return date.toLocaleDateString("es-ES", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    },
    readMore(title) {
      this.$emit("show-message", `Redirigiendo a noticia: ${title}`, "success");
    },
  },
};
</script>

<style scoped>
.news-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
}

.news-card {
  background-color: var(--card-bg);
  border-radius: var(--border-radius);
  overflow: hidden;
  transition: var(--transition);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.news-card:hover {
  transform: translateY(-5px);
  border-color: var(--highlight-color);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

.news-img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.news-content {
  padding: 25px;
}

.news-category {
  display: inline-block;
  background: var(--highlight-color);
  color: var(--text-color);
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 0.75rem;
  margin-bottom: 15px;
  font-weight: 600;
}

.news-date {
  color: var(--text-secondary);
  font-size: 0.875rem;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.news-title {
  margin-bottom: 15px;
  font-size: 1.125rem;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.3;
}

.news-excerpt {
  color: var(--text-secondary);
  margin-bottom: 20px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .news-grid {
    grid-template-columns: 1fr;
  }
}
</style>
