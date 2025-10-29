import { createMobileMenuFooter } from "../MobileMenuFooter/MobileMenuFooter";
import { createMobileMenuHeader } from "../MobileMenuHeader/MobileMenuHeader";
import { createMobileMenuNav } from "../MobileMenuNav/MobileMenuNav";

import "./mobile-menu-drawer.css";

export const createMobileMenuDrawer = () => {
  const drawer = document.createElement("nav");
  drawer.classList.add("mobile-menu-drawer");
  drawer.append(
    createMobileMenuHeader({}),
    createMobileMenuNav({}),
    createMobileMenuFooter({})
  );

  return drawer;
};
