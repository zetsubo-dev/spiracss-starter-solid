import { For } from "solid-js";

type Props = {
  class?: string;
  id?: string;
};

type Card = {
  title: string;
  description: string;
  variant?: string;
  state?: string;
  ariaSelected?: "true" | "false";
};

const cards: Card[] = [
  {
    title: "Data Variants",
    description: "Express design intent with data-variant in data mode.",
    variant: "primary"
  },
  {
    title: "State Separation",
    description: "Keep data-state and aria states inside interaction sections.",
    state: "active"
  },
  {
    title: "Page Layer",
    description: "Wire blocks in page SCSS with explicit @rel comments.",
    ariaSelected: "true"
  }
];

export default function CardList(props: Props) {
  return (
    <section id={props.id} class={["card-list", props.class]} data-variant="highlight">
      <h2 class="title">Features</h2>
      <ul class="list-items">
        <For each={cards}>
          {(card) => (
            <li
              class="card-item"
              data-variant={card.variant}
              data-state={card.state}
              aria-selected={card.ariaSelected}
            >
              <h3 class="title">{card.title}</h3>
              <p class="description">{card.description}</p>
            </li>
          )}
        </For>
      </ul>
    </section>
  );
}
