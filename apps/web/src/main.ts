import { createApp } from "vue";
import App from "./App.vue";
import router from "./router/index.js";
import { SCROLL_RESTORATION_CAPTURE_DEFAULT, SCROLL_RESTORATION_RESTORE_DEFAULT, ScrollRestoration } from "vue-router/experimental";

createApp(App)
.use(ScrollRestoration, {
    router,
    capture: SCROLL_RESTORATION_CAPTURE_DEFAULT,
    restore: SCROLL_RESTORATION_RESTORE_DEFAULT,
  })
  .use(router)
  .mount("#app");
