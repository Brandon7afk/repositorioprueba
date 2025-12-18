<template>
  <section id="comparador">
    <div class="container">
      <h2 class="section-title">Comparador de Precios</h2>
      <div class="price-comparison">
        <div class="comparison-header">
          <h3>{{ comparisonTitle }}</h3>
          <select
            class="game-selector"
            v-model="selectedGame"
            @change="updateComparison"
          >
            <option value="elden-ring">Elden Ring</option>
            <option value="cyberpunk">Cyberpunk 2077</option>
            <option value="zelda">
              The Legend of Zelda: Tears of the Kingdom
            </option>
            <option value="god-of-war">God of War Ragnarök</option>
          </select>
        </div>
        <table class="comparison-table">
          <thead>
            <tr>
              <th>Tienda</th>
              <th>Precio Original</th>
              <th>Descuento</th>
              <th>Precio Final</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(price, index) in currentPrices"
              :key="index"
              :class="{ 'best-price': price.isBestPrice }"
            >
              <td>{{ price.store }}</td>
              <td>${{ price.originalPrice.toFixed(2) }}</td>
              <td>{{ price.discount }}%</td>
              <td>
                <strong>${{ price.finalPrice.toFixed(2) }}</strong>
              </td>
              <td>
                <button class="btn" @click="viewOffer(price.store)">
                  Ver Oferta
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "PriceComparator",
  data() {
    return {
      selectedGame: "elden-ring",
      priceData: {
        "elden-ring": [
          { store: "Steam", originalPrice: 49.99, discount: 0 },
          { store: "Epic Games", originalPrice: 49.99, discount: 0 },
          { store: "PlayStation Store", originalPrice: 59.99, discount: 0 },
          { store: "Xbox Store", originalPrice: 49.99, discount: 0 },
        ],
        cyberpunk: [
          { store: "Steam", originalPrice: 39.99, discount: 20 },
          { store: "GOG", originalPrice: 39.99, discount: 20 },
          { store: "PlayStation Store", originalPrice: 49.99, discount: 10 },
          { store: "Xbox Store", originalPrice: 39.99, discount: 20 },
        ],
        zelda: [
          { store: "Nintendo eShop", originalPrice: 59.99, discount: 0 },
          { store: "Amazon", originalPrice: 54.99, discount: 8 },
          { store: "GameStop", originalPrice: 57.99, discount: 3 },
        ],
        "god-of-war": [
          { store: "PlayStation Store", originalPrice: 69.99, discount: 0 },
          { store: "Amazon", originalPrice: 64.99, discount: 7 },
          { store: "Best Buy", originalPrice: 66.99, discount: 4 },
        ],
      },
      gameNames: {
        "elden-ring": "Elden Ring",
        cyberpunk: "Cyberpunk 2077",
        zelda: "The Legend of Zelda: Tears of the Kingdom",
        "god-of-war": "God of War Ragnarök",
      },
    };
  },
  computed: {
    comparisonTitle() {
      return `${this.gameNames[this.selectedGame]} - Comparación de Precios`;
    },
    currentPrices() {
      const prices =
        this.priceData[this.selectedGame] || this.priceData["elden-ring"];
      const finalPrices = prices.map((price) => ({
        ...price,
        finalPrice: price.originalPrice * (1 - price.discount / 100),
      }));

      const bestPrice = Math.min(...finalPrices.map((p) => p.finalPrice));

      return finalPrices.map((price) => ({
        ...price,
        isBestPrice: price.finalPrice === bestPrice,
      }));
    },
  },
  methods: {
    updateComparison() {
      // El computed property se actualiza automáticamente
    },
    viewOffer(store) {
      alert(`Redirigiendo a ${store}...`);
    },
  },
};
</script>

<style scoped>
.price-comparison {
  background-color: var(--secondary-color);
  padding: 40px;
  border-radius: var(--border-radius);
  margin-bottom: 30px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.comparison-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 15px;
}

.game-selector {
  background-color: var(--accent-color);
  color: var(--text-color);
  border: 2px solid transparent;
  padding: 10px 15px;
  border-radius: var(--border-radius);
  min-width: 250px;
  transition: var(--transition);
}

.game-selector:focus {
  outline: none;
  border-color: var(--highlight-color);
}

.comparison-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
  background: var(--card-bg);
  border-radius: var(--border-radius);
  overflow: hidden;
}

.comparison-table th,
.comparison-table td {
  padding: 15px 20px;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.comparison-table th {
  background-color: var(--accent-color);
  font-weight: 600;
  color: var(--text-color);
}

.comparison-table tr:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.best-price {
  background-color: rgba(76, 175, 80, 0.2) !important;
  font-weight: bold;
}

.comparison-table .btn {
  padding: 8px 16px;
  font-size: 0.875rem;
}

@media (max-width: 992px) {
  .comparison-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .game-selector {
    min-width: 100%;
  }
}

@media (max-width: 768px) {
  .price-comparison {
    padding: 20px;
  }
}
</style>
