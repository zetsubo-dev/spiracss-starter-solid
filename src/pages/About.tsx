import "../assets/css/about.scss";
import { Title } from "@solidjs/meta";
import BaseLayout from "../components/layouts/BaseLayout";
import AboutFlow from "../components/pages/about/AboutFlow/AboutFlow";

export default function AboutPage() {
  return (
    <BaseLayout>
      <Title>About - SpiraCSS Example</Title>
      <AboutFlow />
    </BaseLayout>
  );
}
