import React from "react";

const Hero = ({title, subtitle}) => {
  return (
    <div>
      <div
        className="h-[520px] w-full bg-cover bg-center flex items-center justify-center text-white text-center relative"
        style={{ backgroundImage: "url('/image/services/Reception.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="z-10 max-w-2xl px-4">
          <h1 className="lg:text-6xl text-4xl tracking-wide md:text-5xl font-bold mb-4">
            {title}
          </h1>
          <p className="text-lg md:text-2xl tracking-wide">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
