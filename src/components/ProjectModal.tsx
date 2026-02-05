import type { JSX } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Calendar, Building2, Briefcase, Code, Lightbulb, Trophy } from 'lucide-react';
import type { Project } from '../types';

interface ProjectModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps): JSX.Element | null {
    if (!project) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 50 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl max-h-[85vh] mx-4 overflow-hidden"
                    >
                        <div className="glass-strong rounded-2xl overflow-hidden flex flex-col max-h-[85vh]">
                            {/* Header */}
                            <div className="relative p-6 border-b border-white/10">
                                <button
                                    onClick={onClose}
                                    className="absolute top-4 right-4 p-2 text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/10"
                                >
                                    <X size={20} />
                                </button>

                                <div className="pr-10">
                                    <motion.span
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-accent/20 text-accent mb-3"
                                    >
                                        {project.year}
                                    </motion.span>

                                    <motion.h2
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 }}
                                        className="text-2xl font-bold font-[Poppins] mb-2"
                                    >
                                        {project.title}
                                    </motion.h2>

                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: 0.2 }}
                                        className="flex flex-wrap items-center gap-4 text-sm text-white/60"
                                    >
                                        <span className="flex items-center gap-1.5">
                                            <Building2 size={14} />
                                            {project.companyUrl ? (
                                                <a href={project.companyUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                                                    {project.company}
                                                </a>
                                            ) : project.company}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Briefcase size={14} />
                                            {project.role}
                                        </span>
                                        <span className="flex items-center gap-1.5">
                                            <Calendar size={14} />
                                            {project.timeline}
                                        </span>
                                    </motion.div>
                                </div>
                            </div>

                            {/* Scrollable Content */}
                            <div className="overflow-y-auto flex-1 p-6 space-y-6">
                                {/* Description */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                >
                                    <p className="text-white/80 leading-relaxed">
                                        {project.fullDescription}
                                    </p>
                                </motion.div>

                                {/* Technologies */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 }}
                                >
                                    <h4 className="flex items-center gap-2 text-sm font-semibold text-white/90 mb-3">
                                        <Code size={16} className="text-accent" />
                                        Technologies
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-white/70"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </motion.div>

                                {/* Achievements */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.4 }}
                                >
                                    <h4 className="flex items-center gap-2 text-sm font-semibold text-white/90 mb-3">
                                        <Trophy size={16} className="text-accent" />
                                        Key Achievements
                                    </h4>
                                    <ul className="space-y-2">
                                        {project.achievements.map((achievement, index) => (
                                            <li key={index} className="flex items-start gap-3 text-sm text-white/70">
                                                <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                                                {achievement}
                                            </li>
                                        ))}
                                    </ul>
                                </motion.div>

                                {/* Learnings */}
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 }}
                                >
                                    <h4 className="flex items-center gap-2 text-sm font-semibold text-white/90 mb-3">
                                        <Lightbulb size={16} className="text-accent" />
                                        Key Learnings
                                    </h4>
                                    <p className="text-sm text-white/70 leading-relaxed">
                                        {project.learnings}
                                    </p>
                                </motion.div>

                                {/* Link */}
                                {project.link && !project.isNDA && (
                                    <motion.a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.6 }}
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="flex items-center justify-center gap-2 w-full py-3 mt-4 rounded-xl bg-accent/10 border border-accent/30 text-accent font-medium hover:bg-accent/20 transition-colors"
                                    >
                                        <ExternalLink size={16} />
                                        Visit Project
                                    </motion.a>
                                )}

                                {project.isNDA && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.6 }}
                                        className="flex items-center gap-3 p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/20"
                                    >
                                        <span className="text-yellow-500 text-sm">⚠️</span>
                                        <p className="text-sm text-yellow-500/80">
                                            This project is under NDA. Application is not publicly accessible.
                                        </p>
                                    </motion.div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
