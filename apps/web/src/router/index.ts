import { createRouter, createWebHistory } from "vue-router";
import HomePage from "../pages/home/HomePage.vue";
import NotFoundPage from "../pages/not-found/NotFoundPage.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            component: HomePage
        },
        {
            path: "/:pathMatch(.*)*",
            component: NotFoundPage
        }
    ],
})

export default router;