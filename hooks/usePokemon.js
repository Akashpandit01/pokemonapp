import { useState } from "react";

export const usePokemon = (data) => {
  const [index, setIndex] = useState(0);

  const next = () => {
    if (index < data.length - 1) {
      setIndex(index + 1);
    }
  };

  const prev = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  const selectPokemon = (i) => {
    setIndex(i);
  };

  return {
    pokemon: data[index],
    index,
    next,
    prev,
    selectPokemon,
    isFirst: index === 0,
    isLast: index === data.length - 1,
  };
};