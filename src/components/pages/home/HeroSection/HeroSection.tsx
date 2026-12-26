type Props = {
  class?: string;
};

export default function HeroSection(props: Props) {
  return (
    <section class={["hero-section", props.class]}>
      <h1 class="hero-title">Welcome to SpiraCSS</h1>
      <p class="hero-description">
        A modern CSS architecture for scalable web projects.
      </p>
      <a href="#features" class="cta-button">
        Learn More
      </a>
    </section>
  );
}
