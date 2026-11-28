import React from "react";
import { motion } from "framer-motion";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bgColor?: "white" | "gray" | "blue";
}

export const Section: React.FC<SectionProps> = ({
  children,
  className = "",
  id,
  bgColor = "white",
}) => {
  const bgClasses = {
    white: "bg-white",
    gray: "bg-primary-50",
    blue: "bg-gradient-to-br from-secondary-50 to-secondary-100",
  };

  return (
    <section
      id={id}
      className={`${bgClasses[bgColor]} py-16 md:py-24 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
};

interface HeadingProps {
  level?: "h1" | "h2" | "h3";
  children: React.ReactNode;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export const Heading: React.FC<HeadingProps> = ({
  level = "h2",
  children,
  subtitle,
  centered = true,
  className = "",
}) => {
  const Component = level;
  const sizeClasses = {
    h1: "text-4xl md:text-5xl lg:text-6xl",
    h2: "text-3xl md:text-4xl lg:text-5xl",
    h3: "text-2xl md:text-3xl",
  };

  return (
    <motion.div
      className={centered ? "text-center" : ""}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <Component
        className={`font-bold font-display text-primary-900 mb-4 ${sizeClasses[level]} ${className}`}
      >
        {children}
      </Component>
      {subtitle && (
        <p className="text-lg text-primary-600 max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
