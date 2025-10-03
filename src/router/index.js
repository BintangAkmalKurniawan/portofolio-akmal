import { createMemoryHistory, createRouter } from "vue-router";

import Landing from "../view/Landing.vue";

const routes = [{ path: "/", component: Landing }];

export const router = createRouter({
  history: createMemoryHistory(),
  routes,
});
