"use client";

import Link from "next/link";
import { useMemo } from "react";
import { LuArrowRight, LuMapPin } from "react-icons/lu";
import { Stack } from "@/components/features/cities-kids/stack";

export type CitiesKidsCard = {
  name: string;
  kicker: string;
  copy: string;
};

export function CitiesKidsGrid({
  cities,
  startHref,
}: {
  cities: readonly CitiesKidsCard[];
  startHref: string;
}) {
  const cards = useMemo(
    () => cities.map((city, index) => (
      <article className="ck-city-card" key={city.name}>
        <div className="ck-city-card__top">
          <span className="ck-city-card__pin"><LuMapPin aria-hidden /></span>
          <span className="ck-city-card__number">0{index + 1}</span>
        </div>
        <p className="ck-city-card__kicker">{city.kicker}</p>
        <h3>For families in {city.name}</h3>
        <p>{city.copy}</p>
        <Link href={startHref}>Start from {city.name}<LuArrowRight aria-hidden /></Link>
      </article>
    )),
    [cities, startHref],
  );

  return (
    <>
      <div className="ck-city-stack-shell">
        <Stack
          cards={cards}
          randomRotation
          sensitivity={130}
          sendToBackOnClick
          ariaLabel="Cities across Moldova"
        />
      </div>
      <p className="ck-city-stack__hint">Drag or tap to explore each city</p>
    </>
  );
}
