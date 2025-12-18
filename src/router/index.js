import { createRouter, createWebHistory } from "vue-router";

// Importar componentes de desarrolladoras
import NintendoPage from "../components/developers/NintendoPage.vue";
import UbisoftPage from "../components/developers/UbisoftPage.vue";
import CDProjektPage from "../components/developers/CDProjektPage.vue";
import FromSoftwarePage from "../components/developers/FromSoftwarePage.vue";
import RockstarPage from "../components/developers/RockstarPage.vue";
import EAPage from "../components/developers/EAPage.vue";

// Importar Home
import Home from "../components/Home.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/desarrolladoras/nintendo",
    name: "Nintendo",
    component: NintendoPage,
  },
  {
    path: "/desarrolladoras/ubisoft",
    name: "Ubisoft",
    component: UbisoftPage,
  },
  {
    path: "/desarrolladoras/cd-projekt-red",
    name: "CDProjektRed",
    component: CDProjektPage,
  },
  {
    path: "/desarrolladoras/fromsoftware",
    name: "FromSoftware",
    component: FromSoftwarePage,
  },
  {
    path: "/desarrolladoras/rockstar",
    name: "Rockstar",
    component: RockstarPage,
  },
  {
    path: "/desarrolladoras/electronic-arts",
    name: "ElectronicArts",
    component: EAPage,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Siempre hacer scroll al inicio al cambiar de ruta
    return { top: 0 };
  },
});

export default router;
