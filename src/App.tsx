import "./assets/css/global.scss";
import "./assets/css/common.scss";
import { Meta } from "@solidjs/meta";
import { createRouter } from "@solidjs/router";
import { lazy } from "solid-js";

const Router = createRouter({
  routes: [
    { path: "/", component: lazy(() => import("./pages/Home")) },
    { path: "/about/", component: lazy(() => import("./pages/About")) }
  ]
});

export default function App() {
  return (
    <>
      <Meta name="description" content="A minimal Solid sample for SpiraCSS." />
      <Router />
    </>
  );
}
