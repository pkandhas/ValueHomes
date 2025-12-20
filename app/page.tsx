"use client";
import AutoScaleCarousel from "@/components/ui/AutoScaleCarousel";
import Image from "next/image";
import Link from "next/link";
import { FaCheckCircle, FaHome, FaHardHat, FaSmile } from "react-icons/fa";

import kitchenCabinetImg from "@/public/images/Ktichencabninetrenovation.jpg";
import houseRenovationImg from "@/public/images/Housernovationwork.jpg";
import basementRenovationImg from "@/public/images/BasementRenovation.jpg";
import kitchenRenovationImg from "@/public/images/KitchenRenovation.jpg";

// Reusing houseRenovationImg for the missing houzzSection.avif
const whoWeAreImg = houseRenovationImg;

export default function Home() {


  const slides = [
    { src: kitchenCabinetImg, alt: "Exquisite Kitchens" },
    { src: houseRenovationImg, alt: "Modern Living" },
    { src: basementRenovationImg, alt: "Basement Renovations" },
  ];

  return (
    <main className="flex flex-col min-h-screen font-sans text-foreground">
      {/* Hero Section - PCL Style: Full width, bold text overlay */}
      <section className="relative h-screen w-full">
        <AutoScaleCarousel slides={slides} interval={5000} />
        <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
          <div className="text-center text-white px-6 max-w-5xl">
            <h1 className="text-5xl md:text-7xl font-bold font-heading tracking-tight mb-6 drop-shadow-lg">
              BUILDING A BETTER FUTURE
            </h1>
            <p className="text-xl md:text-2xl font-light mb-10 drop-shadow-md max-w-3xl mx-auto">
              We don&apos;t just build structures; we create spaces where life happens.
              Experience the optimism of a perfectly crafted home.
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <Link
                href="/projects"
                className="bg-primary hover:bg-blue-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                VIEW OUR WORK
              </Link>
              <Link
                href="/contact"
                className="bg-background hover:bg-gray-100 text-primary px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                START YOUR PROJECT
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats / Impact Section - "Optimistic" & Trust-building */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-center">
            <div className="p-6">
              <FaHome className="text-5xl text-primary mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-foreground mb-2">500+</h3>
              <p className="text-gray-600 dark:text-gray-300 font-medium uppercase tracking-wide">Homes Renovated</p>
            </div>
            <div className="p-6">
              <FaHardHat className="text-5xl text-primary mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-foreground mb-2">10+</h3>
              <p className="text-gray-600 dark:text-gray-300 font-medium uppercase tracking-wide">Years Experience</p>
            </div>
            <div className="p-6">
              <FaCheckCircle className="text-5xl text-primary mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-foreground mb-2">100%</h3>
              <p className="text-gray-600 dark:text-gray-300 font-medium uppercase tracking-wide">Project Completion</p>
            </div>
            <div className="p-6">
              <FaSmile className="text-5xl text-primary mx-auto mb-4" />
              <h3 className="text-4xl font-bold text-foreground mb-2">A+</h3>
              <p className="text-gray-600 dark:text-gray-300 font-medium uppercase tracking-wide">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are - Clean, Corporate yet Warm */}
      <section className="py-20 bg-gray-50 dark:bg-zinc-900">
        <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={whoWeAreImg}
              alt="Our Team's Work"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="md:w-1/2">
            <h4 className="text-primary font-bold uppercase tracking-widest mb-2">Who We Are</h4>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Partners in Your <br /> Construction Journey
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              At ValueHomes, we believe that every construction project is an opportunity to improve lives.
              Our approach is rooted in optimism and precision. We see beyond the blueprints to the
              memories that will be made in the spaces we build.
            </p>
            <p className="text-lg text-gray-500 dark:text-gray-400 mb-8">
              From complex renovations to custom builds, our team brings a &quot;can-do&quot; attitude and
              unwavering commitment to quality. We are not just contractors; we are your partners in progress.
            </p>
            <Link
              href="/about"
              className="text-primary font-bold text-lg border-b-2 border-primary pb-1 hover:text-blue-700 transition-colors"
            >
              READ OUR STORY &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects - Grid Layout */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Featured Projects</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Explore a selection of our recent work, showcasing our dedication to excellence and innovation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Project 1 */}
            <div className="group relative h-[400px] overflow-hidden rounded-xl shadow-lg cursor-pointer">
              <Image
                src={kitchenRenovationImg}
                alt="Modern Kitchen"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <h3 className="text-white text-2xl font-bold">Kitchen Renovations</h3>
                <p className="text-gray-200 mt-2">The heart of every home.</p>
              </div>
            </div>

            {/* Project 2 */}
            <div className="group relative h-[400px] overflow-hidden rounded-xl shadow-lg cursor-pointer">
              <Image
                src={basementRenovationImg}
                alt="Basement Renovation"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <h3 className="text-white text-2xl font-bold">Basement Renovations</h3>
                <p className="text-gray-200 mt-2">Maximize your living space.</p>
              </div>
            </div>

            {/* Project 3 */}
            <div className="group relative h-[400px] overflow-hidden rounded-xl shadow-lg cursor-pointer">
              <Image
                src={houseRenovationImg}
                alt="Whole House Renovation"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <h3 className="text-white text-2xl font-bold">Whole House Renovations</h3>
                <p className="text-gray-200 mt-2">Transforming spaces completely.</p>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/projects"
              className="bg-transparent border-2 border-primary text-primary px-8 py-3 rounded-full font-bold hover:bg-primary hover:text-white transition-all duration-300"
            >
              VIEW ALL PROJECTS
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action - Blue Background */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Build Your Future?</h2>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto opacity-90">
            Let&apos;s discuss your vision and how we can bring it to life with our expert team.
          </p>
          <Link
            href="/contact"
            className="bg-white text-primary px-10 py-5 rounded-full font-bold text-xl shadow-lg hover:shadow-2xl hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 inline-block"
          >
            GET A FREE QUOTE
          </Link>
        </div>
      </section>
    </main>
  );
}
