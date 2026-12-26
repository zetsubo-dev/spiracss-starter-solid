import type { JSX } from "@solidjs/web";
import SiteFooter from "../common/SiteFooter/SiteFooter";
import SiteHeader from "../common/SiteHeader/SiteHeader";

type Props = {
  children: JSX.Element;
  class?: string;
};

export default function BaseLayout(props: Props) {
  return (
    <div class={["main-container", props.class]}>
      <SiteHeader />
      {props.children}
      <SiteFooter />
    </div>
  );
}
