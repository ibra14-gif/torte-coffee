/**
 * Entry point aplikasi Torte Coffee (ES Modules, zero build step).
 */

import { initMobileNav } from "./ui.js";
import { createOrderStore, initOrderDialog, renderHome } from "./render-home.js";
import { initRhythm } from "./rhythm.js";
import { renderMenu } from "./render-menu.js";
import { renderBranches } from "./render-branches.js";
import { renderStory } from "./render-story.js";
import { initRouter } from "./router.js";
import { initMotion } from "./motion.js";

function bootstrap() {
  const mobileNav = initMobileNav();
  const orderStore = createOrderStore();

  renderHome(orderStore);
  initRhythm();
  const menuController = renderMenu(orderStore);
  renderBranches();
  renderStory();
  initOrderDialog(orderStore);

  initRouter({
    onNavigate: () => {
      mobileNav.close();
    },
    onRouteChange: (page, params) => {
      if (page === "menu") {
        menuController.applyParams(params);
      }
    }
  });

  initMotion();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootstrap, { once: true });
} else {
  bootstrap();
}
