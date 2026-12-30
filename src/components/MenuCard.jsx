import React from "react";

const MenuCard = ({ dish }) => {
  return (
    <div
      key={dish.name}
      className="overflow-hidden rounded-2xl bg-[#ffffff]"
    >
      <img
        src={dish.image}
        alt={dish.name}
        className="h-60 w-full object-cover transition duration-500 hover:scale-[1.03]"
      />
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-4">
          <h2 className="hero-title text-2xl">{dish.name}</h2>
          <span className="shrink-0 font-medium text-[#c45e52]">
            ₹{dish.price}
          </span>
        </div>
        <p className="hero-text text-sm leading-6 text-stone-500">{dish.description}</p>
        <p className="mt-4 text-xs uppercase tracking-widest text-stone-400">
          {dish.category}
        </p>
      </div>
    </div>
  );
};

export default MenuCard;
