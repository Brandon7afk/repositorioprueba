<template>
  <main>
    <Hero />
    <GamesSection />
    <PriceComparator />
    <DevelopersSection />
    <NewsSection />
    <UserSection />
    <Newsletter />
  </main>
</template>

<script>
import Hero from "./Hero.vue";
import GamesSection from "./GamesSection.vue";
import PriceComparator from "./PriceComparator.vue";
import DevelopersSection from "./DevelopersSection.vue";
import NewsSection from "./NewsSection.vue";
import UserSection from "./UserSection.vue";
import Newsletter from "./Newsletter.vue";

export default {
  name: "Home",
  components: {
    Hero,
    GamesSection,
    PriceComparator,
    DevelopersSection,
    NewsSection,
    UserSection,
    Newsletter,
  },
};
</script>
