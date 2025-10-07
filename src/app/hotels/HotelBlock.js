"use client";

import { Autour_One } from "next/font/google";
import Image from "next/image";

export default function HotelBlock({ id, name, capacity }) {
  const imageLoader = ({ src }) => {
    return `./hotels/${src}.jpg`;
  };
  return (
    <div>
      <h2>{name}</h2>
      <p>{capacity}</p>
      <Image src={id} width={400} height={300} loader={imageLoader} />
    </div>
  );
}
