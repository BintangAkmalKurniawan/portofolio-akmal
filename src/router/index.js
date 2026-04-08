import { createMemoryHistory, createRouter } from "vue-router";

import Landing from "../view/Landing.vue";
import Akmal from "../view/Akmal.vue";

const routes = [
  { path: "/", component: Landing },
  { path: "/akmal", component: Akmal },
];

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
});
