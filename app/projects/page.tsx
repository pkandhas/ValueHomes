"use client";
import React, { useState } from "react";
import Image from "next/image";
import { servicesTemplateData } from "@/components/Constant";
import { motion } from "framer-motion";

const Projects = () => {
    // Aggregate all images
    const allImages = [
        ...servicesTemplateData.kitchen.imageGallery.map((src) => ({ src, category: "Kitchen" })),
        ...servicesTemplateData.bathroom.imageGallery.map((src) => ({ src, category: "Bathroom" })),
        ...servicesTemplateData.wholeHouse.imageGallery.map((src) => ({ src, category: "Whole House" })),
        ...servicesTemplateData.basements.imageGallery.map((src) => ({ src, category: "Basement" })),
        ...servicesTemplateData.cleaning.imageGallery.map((src) => ({ src, category: "Cleaning" })),
    ];

    const [filter, setFilter] = useState("All");
    const [isMounted, setIsMounted] = useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const filteredImages = filter === "All"
        ? allImages
        : allImages.filter((img) => img.category === filter);

    const categories = ["All", "Kitchen", "Bathroom", "Whole House", "Basement", "Cleaning"];

    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="relative h-[400px] w-full flex items-center justify-center">
                {isMounted && (
                    <Image
                        src="/images/ModernKitchenWork.jpg"
                        alt="Projects Hero"
                        fill
                        className="object-cover brightness-50"
                        priority
                    />
                )}
                <div className="relative z-10 text-center px-4">
                    <motion.h1
                        className="text-5xl md:text-6xl font-heading text-white mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        Our Projects
                    </motion.h1>
                </div>
            </div>

            <section className="py-20">
                <div className="container mx-auto px-6">

                    {/* Filter Buttons */}
                    <div className="flex flex-wrap justify-center gap-4 mb-10">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2 rounded-full text-sm font-semibold uppercase tracking-wide transition-all duration-300 ${filter === cat
                                    ? "bg-primary text-white shadow-lg scale-105"
                                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Image Grid */}
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        layout
                    >
                        {filteredImages.map((img, index) => (
                            <motion.div
                                key={index}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="relative h-80 overflow-hidden rounded-lg shadow-md group"
                            >
                                <Image
                                    src={img.src}
                                    alt={img.category}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <span className="text-white text-lg font-bold uppercase tracking-wider">
                                        {img.category}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Projects;
