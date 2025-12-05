import Link from "next/link";
import './HeroSection.css';

export default function HeroSection() {
  return (
    <div className="hero-parallax">
      <div className="hero-content text-center">
        {/*
          The commented-out <h2> was preventing the <h1> below it
          from being rendered as intended within the JSX structure.
          I've removed the commented <h2> block.
        */}
        <h1>
          
        </h1>
        {/*
          The original paragraph <h2> text was commented out, and
          the closing tag was missing.
        */}
        <p className="text-lg text-white mb-8">
          
        </p>
      </div>
      <Link
        href="/shop"
        className="shop-now-button"
      >
        Shop Now
      </Link>
    </div>
  );
}