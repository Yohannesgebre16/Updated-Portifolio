"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Layers, Globe, ArrowUpRight, Github } from "lucide-react";
import SectionWrapper, { staggerContainer, staggerItem } from "./SectionWrapper";

type FilterCategory = "all" | "fullstack" | "landing";

interface Project {
  title: string;
  description: string;
  category: FilterCategory;
  tags: { label: string; variant: string }[];
  liveUrl?: string;
  repoUrl?: string;
  featured?: boolean;
}

const PROJECTS: Project[] = [
  {
    title: "Multi-Tenant Restaurant POS System (Unitera Solutions)",
    description:
      "A comprehensive MERN stack restaurant management system supporting secure database isolation per tenant, real-time order workflows, and physical hardware peripheral integration.",
    category: "fullstack",
    tags: [
      { label: "MERN", variant: "tag-amber" },
      { label: "Multi-tenancy", variant: "tag-violet" },
      { label: "REST API", variant: "tag-cyan" },
    ],
    featured: true,
  },
  {
    title: "Hospital Management System",
    description:
      "A lean, production-ready booking system that lets doctors and patients handle appointments without the paperwork. Built with MongoDB, Express, React & Node (MERN) and deployed in minutes.",
    category: "fullstack",
    tags: [
      { label: "MERN", variant: "tag-amber" },
      { label: "Booking System", variant: "tag-emerald" },
      { label: "Healthcare", variant: "tag-violet" },
    ],
    repoUrl: "https://github.com/Yohannesgebre16",
  },
  {
    title: "Real-Time Chat Application",
    description:
      "A responsive real-time chat application with Socket.io-powered messaging, JWT authentication, and persistent MongoDB storage. Features a polished React frontend with Framer Motion animations.",
    category: "fullstack",
    tags: [
      { label: "React", variant: "tag-cyan" },
      { label: "Socket.io", variant: "tag-emerald" },
      { label: "JWT", variant: "tag-amber" },
      { label: "MongoDB", variant: "tag-violet" },
    ],
    liveUrl: "https://chat-frontend-pink-nu.vercel.app",
    repoUrl: "https://github.com/Yohannesgebre16/chat-frontend",
  },
  {
    title: "TypeScript Expense Tracker",
    description:
      "A full-stack expense tracking application built with Node.js (Express, TypeScript) for the backend and React (Vite, TypeScript) for the frontend. Clean type-safe architecture with full CRUD operations.",
    category: "fullstack",
    tags: [
      { label: "TypeScript", variant: "tag-violet" },
      { label: "Express", variant: "tag-cyan" },
      { label: "Vite", variant: "tag-amber" },
      { label: "React", variant: "tag-cyan" },
    ],
    repoUrl: "https://github.com/Yohannesgebre16/Typescript-Expense-Tracker",
  },
  {
    title: "AI Resume Analyzer",
    description:
      "Backend for an AI Resume Analyzer built with Node.js/TypeScript. Includes authentication, resume parsing, database models, RESTful API controllers, middleware, and file upload management.",
    category: "fullstack",
    tags: [
      { label: "Node.js", variant: "tag-emerald" },
      { label: "TypeScript", variant: "tag-violet" },
      { label: "AI", variant: "tag-amber" },
      { label: "REST API", variant: "tag-cyan" },
    ],
    repoUrl: "https://github.com/Yohannesgebre16",
  },
  {
    title: "AI-Powered Gym Planner",
    description:
      "An AI-powered gym planner interface using React, React Router, Neon database, and Lucide React icons. Features intelligent workout generation and personalized fitness planning.",
    category: "landing",
    tags: [
      { label: "React", variant: "tag-cyan" },
      { label: "AI", variant: "tag-amber" },
      { label: "Neon", variant: "tag-violet" },
      { label: "React Router", variant: "tag-emerald" },
    ],
    repoUrl: "https://github.com/Yohannesgebre16/AI-Powered-Gym-planner-app-Frontend",
  },
  {
    title: "Add-Burger Web Application",
    description:
      "A high-performance, fast, and beautiful responsive restaurant web application built with Next.js featuring optimized UI/UX layouts for seamless client navigation.",
    category: "landing",
    tags: [
      { label: "Next.js", variant: "tag-violet" },
      { label: "Responsive", variant: "tag-emerald" },
      { label: "UI/UX", variant: "tag-amber" },
    ],
    liveUrl: "https://add-burger.vercel.app",
  },
  {
    title: "Chef Mesaye Platform",
    description:
      "An attractive Next.js web application built with optimized performance, beautiful UI/UX, featuring a customized split layout and routing structure specifically designed for chef workflows and reception page pathways.",
    category: "landing",
    tags: [
      { label: "Next.js", variant: "tag-violet" },
      { label: "Custom Routing", variant: "tag-cyan" },
      { label: "Performance", variant: "tag-emerald" },
    ],
    liveUrl: "https://chef-mesaye.vercel.app",
  },
];

const FILTER_TABS: { label: string; value: FilterCategory }[] = [
  { label: "All Projects", value: "all" },
  { label: "Full-Stack", value: "fullstack" },
  { label: "Client Landing Pages", value: "landing" },
];

const CATEGORY_STYLE = {
  fullstack: {
    iconBg: "bg-cyan/10",
    iconColor: "text-cyan",
    glowColor: "from-cyan/8 to-violet/5",
    hoverBorder: "hover:border-cyan/20 hover:shadow-cyan/5",
    labelColor: "text-cyan",
    headerGradient: "from-secondary via-secondary to-cyan/5",
    titleHover: "group-hover:text-cyan",
  },
  landing: {
    iconBg: "bg-violet/10",
    iconColor: "text-violet",
    glowColor: "from-violet/8 to-amber/5",
    hoverBorder: "hover:border-violet/20 hover:shadow-violet/5",
    labelColor: "text-violet",
    headerGradient: "from-secondary via-secondary to-violet/5",
    titleHover: "group-hover:text-violet",
  },
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const cat = CATEGORY_STYLE[project.category];
  const categoryLabel =
    project.category === "fullstack" ? "Full-Stack" : "Landing Page";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 10 }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={`group relative flex flex-col rounded-2xl bg-card border border-border transition-all duration-300 shadow-sm hover:shadow-xl overflow-hidden ${cat.hoverBorder} ${
        project.featured ? "md:col-span-2 lg:col-span-2" : ""
      }`}
    >
      {/* Card header */}
      <div className={`relative h-44 bg-gradient-to-br ${cat.headerGradient} flex items-center justify-center overflow-hidden`}>
        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        />
        {/* Hover glow */}
        <div className={`absolute inset-0 bg-gradient-to-t ${cat.glowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

        <motion.div
          whileHover={{ scale: 1.08, rotate: 2 }}
          transition={{ duration: 0.3 }}
          className="relative z-10 flex flex-col items-center gap-3"
        >
          <motion.div
            whileHover={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.5 }}
            className={`w-14 h-14 rounded-2xl ${cat.iconBg} flex items-center justify-center`}
          >
            {project.category === "fullstack" ? (
              <Layers size={26} className={cat.iconColor} />
            ) : (
              <Globe size={26} className={cat.iconColor} />
            )}
          </motion.div>
          <span className={`text-[11px] font-medium ${cat.labelColor} tracking-wider uppercase`}>
            {categoryLabel}
          </span>
        </motion.div>

        {project.featured && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
            className="absolute top-3 right-3 px-3 py-1 rounded-full bg-cyan text-cyan-foreground text-[10px] font-bold tracking-wider uppercase"
          >
            Featured
          </motion.div>
        )}
      </div>

      {/* Card content */}
      <div className="flex flex-col flex-1 p-6">
        <h3 className={`text-base font-bold text-foreground mb-2 leading-snug ${cat.titleHover} transition-colors duration-200`}>
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
          {project.description}
        </p>

        {/* Color-coded Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.map((tag) => (
            <motion.span
              key={tag.label}
              whileHover={{ scale: 1.05 }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-medium ${tag.variant}`}
            >
              {tag.label}
            </motion.span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2.5 flex-wrap">
          {project.liveUrl && (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan text-cyan-foreground text-sm font-semibold hover:brightness-110 transition-all duration-200 shadow-sm shadow-cyan/10"
            >
              Live Demo
              <ArrowUpRight size={14} />
            </motion.a>
          )}
          {project.repoUrl && (
            <motion.a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary text-secondary-foreground text-sm font-medium border border-border transition-all duration-200 ${cat.hoverBorder}`}
            >
              <Github size={14} />
              Source
            </motion.a>
          )}
          {project.featured && !project.repoUrl && (
            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-secondary text-secondary-foreground text-sm font-medium border border-border hover:border-cyan/20 transition-all duration-200"
            >
              <ExternalLink size={14} />
              Request Access
            </motion.a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("all");

  const filtered =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <SectionWrapper id="projects" className="py-24 lg:py-32" delay={0}>
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <motion.span
            variants={staggerItem}
            className="inline-block text-xs font-semibold tracking-widest uppercase text-violet mb-3"
          >
            Portfolio
          </motion.span>
          <motion.h2
            variants={staggerItem}
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 gradient-heading"
          >
            Selected Projects
          </motion.h2>
          <motion.p
            variants={staggerItem}
            className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto"
          >
            A showcase of production applications — from multi-tenant enterprise
            systems to high-conversion client landing pages and real-time apps.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <motion.div
          variants={staggerItem}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.value;
            return (
              <motion.button
                key={tab.value}
                onClick={() => setActiveFilter(tab.value)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`relative px-5 py-2.5 rounded-xl text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-violet"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-filter-active"
                    className="absolute inset-0 rounded-xl bg-violet/10 dark:bg-violet/5 border border-violet/20"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-2 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}