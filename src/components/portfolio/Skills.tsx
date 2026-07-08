"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionWrapper, { staggerContainer, staggerItem } from "./SectionWrapper";

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: string;
  accent: "cyan" | "violet" | "amber";
  meterGradient: string;
  skills: Skill[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    icon: "🖥",
    accent: "cyan",
    meterGradient: "from-cyan/70 to-cyan",
    skills: [
      { name: "Next.js", level: 95 },
      { name: "React", level: 95 },
      { name: "Context API", level: 90 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  {
    title: "Backend",
    icon: "⚙",
    accent: "violet",
    meterGradient: "from-violet/70 to-violet",
    skills: [
      { name: "Node.js", level: 92 },
      { name: "Express", level: 90 },
      { name: "RESTful APIs", level: 93 },
      { name: "Multi-tenant Arch.", level: 88 },
    ],
  },
  {
    title: "Database & Tools",
    icon: "🗄",
    accent: "amber",
    meterGradient: "from-amber/70 to-amber",
    skills: [
      { name: "MongoDB", level: 90 },
      { name: "Mongoose", level: 88 },
      { name: "TypeScript", level: 90 },
      { name: "Git", level: 90 },
    ],
  },
];

const ACCENT_STYLES: Record<string, { bg: string; iconBg: string; border: string; meterFrom: string; meterTo: string }> = {
  cyan: {
    bg: "hover:border-cyan/25 hover:shadow-cyan/8",
    iconBg: "bg-cyan/12",
    border: "hover:border-cyan/25",
    meterFrom: "oklch(0.65 0.19 195 / 0.7)",
    meterTo: "oklch(0.72 0.18 195)",
  },
  violet: {
    bg: "hover:border-violet/25 hover:shadow-violet/8",
    iconBg: "bg-violet/12",
    border: "hover:border-violet/25",
    meterFrom: "oklch(0.58 0.22 290 / 0.7)",
    meterTo: "oklch(0.7 0.2 290)",
  },
  amber: {
    bg: "hover:border-amber/25 hover:shadow-amber/8",
    iconBg: "bg-amber/12",
    border: "hover:border-amber/25",
    meterFrom: "oklch(0.72 0.17 75 / 0.7)",
    meterTo: "oklch(0.78 0.15 75)",
  },
};

function SkillMeter({
  name,
  level,
  delay,
  accentColor,
}: {
  name: string;
  level: number;
  delay: number;
  accentColor: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const style = ACCENT_STYLES[accentColor];

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-foreground/85">{name}</span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.8, duration: 0.3 }}
          className="text-xs font-mono"
          style={{ color: style.meterTo }}
        >
          {level}%
        </motion.span>
      </div>
      <div className="h-2 rounded-full bg-secondary overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{
            duration: 1,
            delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${style.meterFrom}, ${style.meterTo})`,
          }}
        />
      </div>
    </div>
  );
}

function SkillCard({ category, index }: { category: SkillCategory; index: number }) {
  const style = ACCENT_STYLES[category.accent];

  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`group p-6 rounded-2xl bg-card border border-border transition-all duration-300 shadow-sm hover:shadow-lg ${style.bg}`}
    >
      <div className="flex items-center gap-3 mb-6">
        <motion.div
          whileHover={{ rotate: 10, scale: 1.1 }}
          transition={{ duration: 0.2 }}
          className={`w-10 h-10 rounded-xl ${style.iconBg} flex items-center justify-center text-lg`}
        >
          {category.icon}
        </motion.div>
        <h3
          className="text-base font-semibold"
          style={{ color: style.meterTo }}
        >
          {category.title}
        </h3>
      </div>
      <div className="space-y-4">
        {category.skills.map((skill, i) => (
          <SkillMeter
            key={skill.name}
            name={skill.name}
            level={skill.level}
            delay={index * 0.15 + i * 0.1}
            accentColor={category.accent}
          />
        ))}
      </div>
    </motion.div>
  );
}

const TECH_TAGS: { label: string; variant: string }[] = [
  { label: "JavaScript", variant: "tag-amber" },
  { label: "TypeScript", variant: "tag-violet" },
  { label: "HTML5", variant: "tag-cyan" },
  { label: "CSS3", variant: "tag-cyan" },
  { label: "Socket.io", variant: "tag-emerald" },
  { label: "Framer Motion", variant: "tag-violet" },
  { label: "Vercel", variant: "tag-cyan" },
  { label: "REST API Design", variant: "tag-amber" },
  { label: "JWT Auth", variant: "tag-violet" },
  { label: "Responsive Design", variant: "tag-emerald" },
  { label: "Vite", variant: "tag-cyan" },
  { label: "Figma", variant: "tag-amber" },
];

export default function Skills() {
  return (
    <SectionWrapper id="skills" className="py-24 lg:py-32" delay={0}>
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            variants={staggerItem}
            className="inline-block text-xs font-semibold tracking-widest uppercase text-cyan mb-3"
          >
            Expertise
          </motion.span>
          <motion.h2
            variants={staggerItem}
            className="text-3xl sm:text-4xl font-bold tracking-tight mb-4 gradient-heading"
          >
            Skills &amp; Technologies
          </motion.h2>
          <motion.p
            variants={staggerItem}
            className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto"
          >
            A curated toolkit honed through building production-ready applications,
            from multi-tenant architectures to pixel-perfect client interfaces.
          </motion.p>
        </div>

        {/* Skill Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILL_CATEGORIES.map((cat, i) => (
            <SkillCard key={cat.title} category={cat} index={i} />
          ))}
        </motion.div>

        {/* Tech tags row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-2"
        >
          {TECH_TAGS.map((tag, i) => (
            <motion.span
              key={tag.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 + i * 0.04, duration: 0.3 }}
              whileHover={{ scale: 1.08, y: -2 }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-default ${tag.variant}`}
            >
              {tag.label}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}