"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

import kitchenImg from "@/public/images/kitchenGallery/kitchen5.jpg";
import bathroomImg from "@/public/images/bathroomGallery/bathroom1.avif";
import basementImg from "@/public/images/BasementRenovation.jpg";
import wholeHouseImg from "@/public/images/wholeHouseGallery/wholeHouse1.avif";
import heroImg from "@/public/images/Housernovationwork.jpg";

const blogPosts = [
    {
        id: 1,
        title: "Top 10 Kitchen Renovation Trends for 2024",
        slug: "top-10-kitchen-renovation-trends-2024",
        excerpt: "Discover the latest styles, materials, and technologies that are transforming kitchens this year. From smart appliances to sustainable materials, find out what's hot.",
        image: kitchenImg,
        date: "October 15, 2023",
        author: "ValueHomes Team",
        category: "Kitchen",
    },
    {
        id: 2,
        title: "How to Maximize Space in a Small Bathroom",
        slug: "maximize-space-small-bathroom",
        excerpt: "Small bathrooms can still be functional and stylish. Learn our expert tips on layout, storage solutions, and design tricks to make your small bath feel big.",
        image: bathroomImg,
        date: "November 2, 2023",
        author: "Sarah Jenkins",
        category: "Bathroom",
    },
    {
        id: 3,
        title: "The Ultimate Guide to Basement Finishing",
        slug: "ultimate-guide-basement-finishing",
        excerpt: "Turning your basement into a livable space adds value and comfort to your home. Here is everything you need to know before starting your basement project.",
        image: basementImg,
        date: "November 20, 2023",
        author: "Mike Ross",
        category: "Basement",
    },
    {
        id: 4,
        title: "Why Whole House Renovation Might Be Right for You",
        slug: "why-whole-house-renovation",
        excerpt: "Thinking about moving? A whole house renovation might be a better option. Explore the benefits of transforming your current home into your dream home.",
        image: wholeHouseImg,
        date: "December 5, 2023",
        author: "ValueHomes Team",
        category: "Renovation",
    },
];

const Blog = () => {
    return (
        <div className="min-h-screen bg-background">
            {/* Hero Section */}
            <div className="relative h-[400px] w-full flex items-center justify-center">
                <Image
                    src={heroImg}
                    alt="Blog Hero"
                    fill
                    className="object-cover brightness-50"
                    priority
                />
                <div className="relative z-10 text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-5xl md:text-6xl font-heading text-white mb-6">
                            Our Blog
                        </h1>
                        <p className="text-xl text-gray-200 max-w-2xl mx-auto">
                            Insights, tips, and inspiration for your next home renovation project.
                        </p>
                    </motion.div>
                </div>
            </div>

            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {blogPosts.map((post, index) => (
                            <motion.div
                                key={post.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col h-full"
                            >
                                <Link href={`/blog/${post.slug}`} className="relative h-64 w-full overflow-hidden group">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 left-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                        {post.category}
                                    </div>
                                </Link>

                                <div className="p-6 flex flex-col flex-grow">
                                    <div className="flex items-center text-sm text-gray-500 mb-3">
                                        <span>{post.date}</span>
                                        <span className="mx-2">•</span>
                                        <span>{post.author}</span>
                                    </div>

                                    <Link href={`/blog/${post.slug}`} className="block mb-3">
                                        <h2 className="text-2xl font-bold text-gray-800 hover:text-primary transition-colors line-clamp-2">
                                            {post.title}
                                        </h2>
                                    </Link>

                                    <p className="text-gray-600 mb-6 line-clamp-3 flex-grow">
                                        {post.excerpt}
                                    </p>

                                    <Link
                                        href={`/blog/${post.slug}`}
                                        className="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors mt-auto"
                                    >
                                        Read Article
                                        <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Blog;
