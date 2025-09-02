import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import Navabar from "../Components/Navbar";
import Section from "../Components/Section";

export const Route = createRootRoute({
  component: () => (
    <>
      <Navabar />
      <Outlet />
      <TanStackRouterDevtools />
    </>
  ),
});
