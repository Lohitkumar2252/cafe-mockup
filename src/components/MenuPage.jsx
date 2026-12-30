import { useState } from "react";
import { dishes } from "../menu";
import MenuCard from "./menuCard.jsx";

export const categories = ["All", ...new Set(dishes.map((d) => d.category))];

export default function MenuPage() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? dishes
      : dishes.filter((dish) => dish.category === active);

  return (
    <main className="min-h-screen bg-[#faf9f2] px-5 py-16 text-stone-900 sm:px-10 lg:px-16">
      <header className="mx-auto mb-12 max-w-2xl text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#c45e52] hero-title">
          Fresh from our kitchen
        </p>
        <h1 className="hero-title text-5xl sm:text-6xl">
          A menu made with love.
        </h1>
        <p className="mx-auto mt-5 hero-text max-w-lg leading-7 text-stone-600">
          Thoughtful ingredients, comforting flavours and little details that
          make every bite worth remembering.
        </p>
      </header>

      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActive(category)}
            className={`rounded-full border px-5 py-2.5 text-sm transition ${
              active === category
                ? "border-[#d9685c] bg-[#d9685c] text-white"
                : "border-stone-300 hover:border-[#d9685c]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <section className="mx-auto grid max-w-7xl gap-7 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((dish) => (
          <MenuCard dish={dish} />
        ))}
      </section>  

    </main>
  );
}
