import "../assets/css/home.scss";
import { Title } from "@solidjs/meta";
import BaseLayout from "../components/layouts/BaseLayout";
import HeroSection from "../components/pages/home/HeroSection/HeroSection";
import CardList from "../components/parts/CardList/CardList";

export default function HomePage() {
  return (
    <BaseLayout>
      <Title>Solid Simple - SpiraCSS Example</Title>
      <HeroSection />
      <CardList id="features" />
    </BaseLayout>
  );
}
