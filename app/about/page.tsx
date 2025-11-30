"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const About = () => {
    const [isMounted, setIsMounted] = React.useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <section className="min-h-screen bg-background">
            {/* Hero */}
            <div className="relative h-[500px] flex items-center justify-center overflow-hidden">
                {isMounted && (
                    <Image
                        src="/images/hero2.avif"
                        alt="About Us"
                        fill
                        className="object-cover"
                    />
                )}
                <div className="absolute inset-0 bg-black/40"></div>
                <motion.h1
                    className="relative z-10 text-5xl md:text-7xl font-heading text-background"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    About ValueHomes
                </motion.h1>
            </div>

            {/* Content */}
            <div className="max-w-4xl mx-auto px-6 py-20 text-center">
                <motion.h2
                    className="text-3xl md:text-4xl font-bold mb-6 text-foreground"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Building Dreams with Integrity
                </motion.h2>
                <motion.p
                    className="text-lg text-gray-600 leading-relaxed mb-10"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    At ValueHomes, we believe that your home is your sanctuary. With over a decade of experience in the construction and renovation industry, we have dedicated ourselves to transforming spaces into beautiful, functional, and inspiring environments. Our team of skilled professionals works tirelessly to ensure every project is completed with the highest standards of quality and craftsmanship.
                </motion.p>

                <div className="grid md:grid-cols-3 gap-8 mt-16">
                    <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
                        <h3 className="text-xl font-bold mb-3">Our Mission</h3>
                        <p className="text-gray-500">To deliver exceptional renovation services that exceed client expectations through transparency, quality, and innovation.</p>
                    </div>
                    <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
                        <h3 className="text-xl font-bold mb-3">Our Vision</h3>
                        <p className="text-gray-500">To be the most trusted and sought-after construction company, known for our commitment to excellence and customer satisfaction.</p>
                    </div>
                    <div className="p-6 bg-gray-50 rounded-lg shadow-sm">
                        <h3 className="text-xl font-bold mb-3">Our Values</h3>
                        <p className="text-gray-500">Integrity, Craftsmanship, Reliability, and a Customer-First approach are the pillars of our business.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
