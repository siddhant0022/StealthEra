"use client";
import React from "react";
import { ContainerScroll } from "./ui/container-scroll-animation";

export function HeroScrollDemo() {
  return (
    <div className="flex flex-col overflow-hidden">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-black dark:text-white">
              Smarter Care That Watches <br />
              <span className="text-4xl  font-semibold mt-1 leading-none">
               Over Seniors 24/7
              </span>
            </h1>
          </>
        }>
        <img
          src={`/steath.png`}
          alt="hero"
          height={180}
          width={180}
          className="mx-auto rounded-2xl w-auto position-relative"
          draggable={true} />
      </ContainerScroll>
    </div>
  );
}
