//
export const routes = [
  //
  {
    path: "/",
    redirect: "/home",
  },
  // Home
  {
    path: "/home",
    component: () => import("@/views/home/Index.vue"),
  },
  // Map
  {
    path: "/map",
    component: () => import("@/views/map/Index.vue"),
  },

  // Collection
  {
    path: "/collection",
    component: () => import("@/views/collection/Index.vue"),
  },
];
