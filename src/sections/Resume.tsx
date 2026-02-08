import type { JSX } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, MapPin, ExternalLink } from 'lucide-react';
import { skills, experience, education, interests, contact } from '../data/skills';
import type { Skill } from '../types';

interface SkillRatingProps {
    name: string;
    rating: number;
}

function SkillRating({ name, rating }: SkillRatingProps): JSX.Element {
    return (
        <div className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
            <span className="text-sm font-medium text-white/80">{name}</span>
            <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5].map((dot) => (
                    <span
                        key={dot}
                        className={`rating-dot ${dot <= rating ? 'filled' : 'empty'}`}
                    />
                ))}
            </div>
        </div>
    );
}

export default function Resume(): JSX.Element {
    return (
        <section id="resume" className="section relative">
            <div className="blob blob-3" />

            <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header - improved spacing */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-10 sm:mb-12 lg:mb-14"
                >
                    <span className="text-accent text-xs font-medium uppercase tracking-[0.2em] mb-4 block">
                        Background
                    </span>
                    <h2 className="font-[Poppins] font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4">
                        Professional <span className="gradient-text">Resume</span>
                    </h2>
                </motion.div>

                {/* Profile Header - improved internal spacing */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="glass rounded-xl p-5 sm:p-6 lg:p-8 mb-8 sm:mb-10 lg:mb-12"
                >
                    <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
                        {/* Profile Image */}
                        <motion.div
                            initial={{ scale: 0 }}
                            whileInView={{ scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, type: 'spring' }}
                            className="relative flex-shrink-0"
                        >
                            <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-full overflow-hidden border-3 border-accent/30 glow-accent">
                                <img
                                    src="https://api.dicebear.com/7.x/notionists/svg?seed=Davinder&backgroundColor=eb4a4c"
                                    alt="Davinder Singh"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-green-500 border-2 border-black flex items-center justify-center">
                                <span className="text-[10px]">✓</span>
                            </div>
                        </motion.div>

                        {/* Contact Info */}
                        <div className="flex-1 text-center sm:text-left">
                            <motion.h3
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.2 }}
                                className="text-lg sm:text-xl lg:text-2xl font-bold font-[Poppins] mb-1"
                            >
                                Davinder Singh
                            </motion.h3>
                            <motion.p
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                                className="text-accent text-sm font-medium mb-3"
                            >
                                Senior Software Engineer
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                                className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-white/60"
                            >
                                <a href={`mailto:${contact.email}`} className="flex items-center gap-1.5 hover:text-accent transition-colors">
                                    <Mail size={12} />
                                    <span className="hidden sm:inline">{contact.email}</span>
                                    <span className="sm:hidden">Email</span>
                                </a>
                                <a href={`tel:${contact.phone}`} className="flex items-center gap-1.5 hover:text-accent transition-colors">
                                    <Phone size={12} />
                                    <span className="hidden lg:inline">{contact.phone}</span>
                                    <span className="lg:hidden">Call</span>
                                </a>
                                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-accent transition-colors">
                                    <Linkedin size={12} />
                                    LinkedIn
                                </a>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Main Content Grid - improved gutter */}
                <div className="grid lg:grid-cols-3 gap-6 lg:gap-10">
                    {/* Left Column - Experience Timeline */}
                    <div className="lg:col-span-2 space-y-8 lg:space-y-10">
                        {/* Experience */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                        >
                            <h4 className="text-base sm:text-lg font-bold font-[Poppins] mb-5 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-accent" />
                                Experience
                            </h4>

                            <div className="relative pl-8 lg:pl-10">
                                <div className="timeline-line" />

                                <div className="space-y-5 lg:space-y-6">
                                    {experience.map((exp, index) => (
                                        <motion.div
                                            key={exp.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true, margin: "-50px" }}
                                            transition={{ delay: index * 0.1, duration: 0.5 }}
                                            className="relative"
                                        >
                                            <div className="timeline-node" style={{ top: '4px' }} />

                                            <div className="glass rounded-xl p-4 lg:p-5 hover:border-accent/30 transition-colors duration-300">
                                                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                                                    <h5 className="font-semibold text-sm lg:text-base text-white">{exp.title}</h5>
                                                    <span className="text-xs text-white/50 bg-white/5 px-2.5 py-1 rounded-full self-start whitespace-nowrap">
                                                        {exp.period}
                                                    </span>
                                                </div>

                                                <div className="flex flex-wrap items-center gap-2 mb-3">
                                                    {exp.companyUrl ? (
                                                        <a
                                                            href={exp.companyUrl}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-accent text-xs font-medium flex items-center gap-1 hover:underline"
                                                        >
                                                            {exp.company}
                                                            <ExternalLink size={10} />
                                                        </a>
                                                    ) : (
                                                        <span className="text-accent text-xs font-medium">{exp.company}</span>
                                                    )}
                                                    <span className="text-white/30">•</span>
                                                    <span className="text-white/50 text-xs flex items-center gap-1">
                                                        <MapPin size={10} />
                                                        {exp.location}
                                                    </span>
                                                </div>

                                                <p className="text-xs text-white/60 mb-3 leading-relaxed">{exp.description}</p>

                                                <ul className="space-y-2">
                                                    {exp.highlights.map((highlight, i) => (
                                                        <li key={i} className="flex items-start gap-3 text-xs text-white/50 pl-1">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                                                            {highlight}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Education - improved spacing */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                        >
                            <h4 className="text-base sm:text-lg font-bold font-[Poppins] mb-5 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-accent" />
                                Education
                            </h4>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {education.map((edu, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        className="glass rounded-xl p-4 hover:border-accent/30 transition-colors duration-300"
                                    >
                                        <h5 className="font-semibold text-sm mb-1.5">{edu.degree}</h5>
                                        <p className="text-xs text-white/50 mb-2">{edu.institution}</p>
                                        <p className="text-xs text-accent">{edu.year}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column - Skills - improved internal spacing */}
                    <div className="space-y-6">
                        {/* Skills Rating */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6 }}
                            className="glass rounded-xl p-5 hover:border-accent/30 transition-colors duration-300"
                        >
                            <h4 className="text-base font-bold font-[Poppins] mb-4 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-accent" />
                                Skills
                            </h4>

                            <div>
                                {skills.slice(0, 10).map((skill: Skill) => (
                                    <SkillRating key={skill.name} name={skill.name} rating={skill.rating} />
                                ))}
                            </div>
                        </motion.div>

                        {/* Interests & Tools */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="glass rounded-xl p-5 hover:border-accent/30 transition-colors duration-300"
                        >
                            <h4 className="text-base font-bold font-[Poppins] mb-4 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-accent" />
                                Interests & Tools
                            </h4>

                            <div className="flex flex-wrap gap-2">
                                {interests.map((interest, index) => (
                                    <motion.span
                                        key={interest}
                                        initial={{ opacity: 0, scale: 0 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.03, type: "spring", stiffness: 300 }}
                                        className="skill-tag text-xs"
                                    >
                                        {interest}
                                    </motion.span>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
