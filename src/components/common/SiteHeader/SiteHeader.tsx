type Props = {
  class?: string;
};

export default function SiteHeader(props: Props) {
  return (
    <header class={["site-header", props.class]}>
      <div class="site-logo">
        <a class="link" href="/">SpiraCSS</a>
      </div>
      <nav class="site-nav">
        <ul class="list">
          <li class="item">
            <a class="link" href="/">Home</a>
          </li>
          <li class="item">
            <a class="link" href="/about/">About</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
