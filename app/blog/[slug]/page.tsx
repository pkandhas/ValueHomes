"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useParams } from "next/navigation";

import kitchenImg from "@/public/images/kitchenGallery/kitchen5.jpg";
import bathroomImg from "@/public/images/bathroomGallery/bathroom1.avif";
import basementImg from "@/public/images/BasementRenovation.jpg";
import wholeHouseImg from "@/public/images/wholeHouseGallery/wholeHouse1.avif";

// This would typically come from a CMS or API. 
// For now, we'll duplicate the data or import it if we moved it to a constant file.
// To keep it simple for this step, I'll define a lookup here.
const blogPosts = {
    "top-10-kitchen-renovation-trends-2024": {
        title: "Top 10 Kitchen Renovation Trends for 2024",
        content: (
            <>
                <p className="mb-6">The kitchen is the heart of the home, and in 2024, we&apos;re seeing a shift towards spaces that are not only functional but also deeply personal and sustainable. Here are the top trends defining kitchen renovations this year.</p>
                <h3 className="text-2xl font-bold mb-4">1. Smart Kitchens</h3>
                <p className="mb-6">Technology is integrated into every function, from faucets to fridges and lighting. Smart kitchens are becoming a standard for convenience and efficiency.</p>
                <h3 className="text-2xl font-bold mb-4">2. Sustainable Materials</h3>
                <p className="mb-6">Eco-friendly choices are more popular than ever. Recycled countertops, bamboo flooring, and energy-efficient appliances are top of the list.</p>
                <h3 className="text-2xl font-bold mb-4">3. Bold Colors</h3>
                <p className="mb-6">While white kitchens are timeless, 2024 is embracing color. Deep greens, navy blues, and even warm terracottas are making a splash on cabinetry.</p>
                <p>Whether you&apos;re planning a minor update or a major overhaul, these trends offer something for every taste and budget.</p>
            </>
        ),
        image: kitchenImg,
        date: "October 15, 2023",
        author: "ValueHomes Team",
        category: "Kitchen",
    },
    "maximize-space-small-bathroom": {
        title: "How to Maximize Space in a Small Bathroom",
        content: (
            <>
                <p className="mb-6">Small bathrooms present unique challenges, but with the right design strategies, they can feel spacious and luxurious.</p>
                <h3 className="text-2xl font-bold mb-4">Go Vertical</h3>
                <p className="mb-6">Use the full height of your walls for storage. Tall, narrow cabinets can hold a lot without taking up floor space.</p>
                <h3 className="text-2xl font-bold mb-4">Light Colors and Large Mirrors</h3>
                <p className="mb-6">Light colors reflect light, making the room feel bigger. A large mirror can double the visual space of a small room.</p>
                <h3 className="text-2xl font-bold mb-4">Floating Vanities</h3>
                <p className="mb-6">Seeing the floor extend underneath the vanity tricks the eye into thinking the floor area is larger than it is.</p>
            </>
        ),
        image: bathroomImg,
        date: "November 2, 2023",
        author: "Sarah Jenkins",
        category: "Bathroom",
    },
    "ultimate-guide-basement-finishing": {
        title: "The Ultimate Guide to Basement Finishing",
        content: (
            <>
                <p className="mb-6">Finishing your basement is one of the most cost-effective ways to add living space to your home.</p>
                <h3 className="text-2xl font-bold mb-4">Planning is Key</h3>
                <p className="mb-6">Decide on the primary function of the space. Is it a home theater, a gym, or a guest suite? This will dictate layout and lighting.</p>
                <h3 className="text-2xl font-bold mb-4">Moisture Control</h3>
                <p className="mb-6">Before putting up walls, ensure your basement is dry. Address any leaks or humidity issues first.</p>
                <h3 className="text-2xl font-bold mb-4">Lighting</h3>
                <p className="mb-6">Basements often lack natural light. Plan for a layered lighting scheme with recessed lights, sconces, and lamps to create a warm atmosphere.</p>
            </>
        ),
        image: basementImg,
        date: "November 20, 2023",
        author: "Mike Ross",
        category: "Basement",
    },
    "why-whole-house-renovation": {
        title: "Why Whole House Renovation Might Be Right for You",
        content: (
            <>
                <p className="mb-6">Renovating your entire home at once can be a daunting prospect, but it offers significant advantages over doing it room by room.</p>
                <h3 className="text-2xl font-bold mb-4">Cohesive Design</h3>
                <p className="mb-6">A whole-house approach ensures a consistent flow and style throughout your home, rather than a patchwork of different designs.</p>
                <h3 className="text-2xl font-bold mb-4">Cost Efficiency</h3>
                <p className="mb-6">Contractors can work more efficiently when they have access to the whole house, often saving you money on labor and materials in the long run.</p>
                <h3 className="text-2xl font-bold mb-4">Less Disruption Over Time</h3>
                <p className="mb-6">Get all the dust and noise over with in one go, rather than living in a construction zone for years on and off.</p>
            </>
        ),
        image: wholeHouseImg,
        date: "December 5, 2023",
        author: "ValueHomes Team",
        category: "Renovation",
    },
};

const BlogPost = () => {
    const params = useParams();
    const slug = params.slug as string;
    const post = blogPosts[slug as keyof typeof blogPosts];

    if (!post) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
                    <Link href="/blog" className="text-primary hover:underline">Back to Blog</Link>
                </div>
            </div>
        );
    }

    return (
        <article className="min-h-screen bg-background pt-24 pb-20">
            {/* Hero Image */}
            <div className="relative w-full h-[400px] md:h-[500px] mb-12">
                <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white px-6 max-w-4xl">
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="bg-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 inline-block">
                                {post.category}
                            </span>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading mb-6 leading-tight">
                                {post.title}
                            </h1>
                            <div className="flex items-center justify-center text-sm md:text-base text-gray-200 space-x-4">
                                <span>{post.date}</span>
                                <span>•</span>
                                <span>By {post.author}</span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="container mx-auto px-6 max-w-3xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="prose prose-lg max-w-none text-gray-700"
                >
                    {post.content}
                </motion.div>

                <div className="mt-16 pt-8 border-t border-gray-200">
                    <Link
                        href="/blog"
                        className="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors"
                    >
                        <svg className="w-4 h-4 mr-2 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        Back to All Articles
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default BlogPost;
