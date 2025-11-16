import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="relative w-full h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070"
          alt="Modern interior"
          fill
          className="object-cover"
          priority
          quality={90}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
          Book & Experience Amazing Places
        </h1>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
          A modern booking and rental platform for amazing stays
        </p>
      </div>
    </section>
  );
}

