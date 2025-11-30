import React from "react";

interface LogoProps {
    className?: string;
    isScrolled?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className, isScrolled }) => {
    // Text color is always white as per the dark header design
    const textColor = "#ffffff";
    const subTextColor = "#e5e7eb"; // gray-200

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 450 100"
            className={className}
            aria-label="Value Homes Logo"
            suppressHydrationWarning
        >
            <defs>
                <filter id="text-shadow" x="-10%" y="-10%" width="120%" height="120%">
                    <feDropShadow dx="1" dy="1" stdDeviation="2" floodColor="rgba(0,0,0,0.5)" />
                </filter>
            </defs>

            {/* Image without shadow to avoid edge artifacts */}
            <image
                href="/images/logo-v-transparent-v3.png"
                x="0"
                y="0"
                width="110"
                height="100"
                preserveAspectRatio="xMidYMid meet"
            />

            {/* Text with shadow for readability */}
            <g filter="url(#text-shadow)">
                <text
                    x="115"
                    y="48"
                    fontFamily="Arial, sans-serif"
                    fontWeight="bold"
                    fontSize="40"
                    fill={textColor}
                    suppressHydrationWarning
                >
                    Value Homes
                </text>
                <text
                    x="117"
                    y="78"
                    fontFamily="Arial, sans-serif"
                    fontWeight="normal"
                    fontSize="19"
                    fill={subTextColor}
                    letterSpacing="1.5"
                    suppressHydrationWarning
                >
                    CONSTRUCTION & RENOVATION
                </text>
            </g>
        </svg>
    );
};
