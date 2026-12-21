import type { CSSProperties } from "react";

import HouseCrest from "@/components/branding/HouseCrest";

import type { House } from "@/types/house";

interface HouseCardProps {
  house: House;
}

export default function HouseCard({
  house,
}: HouseCardProps) {
  return (
    <article
      className="house-card"
      style={
        {
          "--house-color": house.color,
          "--house-background": house.background,
        } as CSSProperties
      }
    >
      <HouseCrest
        symbol={house.symbol}
        color={house.color}
        className="house-card-crest"
      />

      <h3>{house.name}</h3>

      <p className="house-card-motto">
        {house.motto}
      </p>

      <div className="house-card-divider" />

      <p className="house-card-description">
        {house.description}
      </p>
    </article>
  );
}