"use client";
import { useState, useRef, useEffect } from "react";
import { FaComments, FaTimes, FaWhatsapp, FaPaperPlane, FaRobot } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

export default function Chatbot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { type: "bot", text: "Hi there! Welcome to Value Homes. How can I help you today?" }
    ]);
    const [input, setInput] = useState("");
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage = { type: "user", text: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");

        // Simple bot logic
        setTimeout(() => {
            let botResponse = { type: "bot", text: "Thanks for your message! Our team will get back to you shortly. In the meantime, feel free to browse our projects." };

            const lowerInput = input.toLowerCase();
            if (lowerInput.includes("quote") || lowerInput.includes("price") || lowerInput.includes("cost")) {
                botResponse = { type: "bot", text: "We'd love to give you a quote! Please visit our Contact page to request one, or click the WhatsApp button to chat directly." };
            } else if (lowerInput.includes("service") || lowerInput.includes("kitchen") || lowerInput.includes("bath")) {
                botResponse = { type: "bot", text: "We specialize in Kitchens, Bathrooms, Basements, and Whole House renovations. Check out our Services menu for more details!" };
            } else if (lowerInput.includes("contact") || lowerInput.includes("phone") || lowerInput.includes("email")) {
                botResponse = { type: "bot", text: "You can reach us at +1 368-999-1222 or email contact@valuehomesconstruction.com." };
            }

            setMessages((prev) => [...prev, botResponse]);
        }, 1000);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") handleSend();
    };

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-24 right-6 z-50 w-80 md:w-96 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100 font-sans"
                    >
                        {/* Header */}
                        <div className="bg-primary p-4 flex justify-between items-center text-white">
                            <div className="flex items-center gap-2">
                                <FaRobot className="text-xl" />
                                <div>
                                    <h3 className="font-bold">Value Homes Assistant</h3>
                                    <p className="text-xs text-white/80">Online</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="hover:bg-white/20 p-1 rounded transition-colors"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="h-80 overflow-y-auto p-4 bg-gray-50 space-y-4">
                            {messages.map((msg, idx) => (
                                <div
                                    key={idx}
                                    className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    <div
                                        className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.type === "user"
                                            ? "bg-primary text-white rounded-tr-none"
                                            : "bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-none"
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Quick Actions */}
                        <div className="p-2 bg-white border-t border-gray-100 flex gap-2 overflow-x-auto">
                            <a
                                href="https://wa.me/13689991222"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-shrink-0 text-xs bg-green-50 text-green-600 px-3 py-1.5 rounded-full border border-green-200 hover:bg-green-100 transition-colors flex items-center gap-1"
                            >
                                <FaWhatsapp /> WhatsApp
                            </a>
                            <Link
                                href="/contact"
                                className="flex-shrink-0 text-xs bg-blue-50 text-blue-600 px-3 py-1.5 rounded-full border border-blue-200 hover:bg-blue-100 transition-colors"
                            >
                                Get Quote
                            </Link>
                        </div>

                        {/* Input */}
                        <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Type a message..."
                                className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                            />
                            <button
                                onClick={handleSend}
                                className="bg-primary text-white p-2 rounded-full hover:bg-primary/90 transition-colors"
                            >
                                <FaPaperPlane className="text-sm" />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary/90 transition-all duration-300 hover:scale-110 flex items-center gap-2 group"
            >
                {isOpen ? <FaTimes className="text-2xl" /> : <FaComments className="text-2xl" />}
                {!isOpen && (
                    <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap font-semibold">
                        Chat with us
                    </span>
                )}
            </button>
        </>
    );
}
