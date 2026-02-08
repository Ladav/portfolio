import { useState, useEffect, useRef, type JSX } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, Building2, ExternalLink } from 'lucide-react';
import { getProjectsByYear } from '../data/projects';
import ProjectModal from '../components/ProjectModal';
import NDAModal from '../components/NDAModal';
import type { Project } from '../types';

export default function Works(): JSX.Element {
    const [selectedProject, setSelectedProject] = useState<Project | null>(null);
    const [showNDA, setShowNDA] = useState<boolean>(false);
    const [hasShownNDA, setHasShownNDA] = useState<boolean>(false);
    const sectionRef = useRef<HTMLElement>(null);
    const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

    const projectsByYear = getProjectsByYear();

    useEffect(() => {
        if (isInView && !hasShownNDA) {
            const timer = setTimeout(() => {
                setShowNDA(true);
                setHasShownNDA(true);
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [isInView, hasShownNDA]);

    return (
        <section id="works" ref={sectionRef} className="section relative">
            <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header - improved spacing */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-10 sm:mb-12 lg:mb-16"
                >
                    <span className="text-accent text-xs font-medium uppercase tracking-[0.2em] mb-4 block">
                        Portfolio
                    </span>
                    <h2 className="font-[Poppins] font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-5">
                        Featured <span className="gradient-text">Works</span>
                    </h2>
                    <p className="text-white/60 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
                        A showcase of enterprise applications, government platforms, and
                        innovative solutions I've built over the years.
                    </p>
                </motion.div>

                {/* Projects by Year */}
                <div className="space-y-10 sm:space-y-12 lg:space-y-14">
                    {projectsByYear.map(([year, yearProjects], yearIndex) => (
                        <motion.div
                            key={year}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: yearIndex * 0.1 }}
                        >
                            {/* Year Header - improved spacing from cards */}
                            <div className="flex items-center gap-4 mb-6 lg:mb-8">
                                <span className="text-2xl sm:text-3xl md:text-4xl font-bold font-[Poppins] gradient-text">
                                    {year}
                                </span>
                                <div className="flex-1 h-px bg-gradient-to-r from-accent/50 to-transparent" />
                            </div>

                            {/* Project Cards Grid - improved gap */}
                            <div className="grid sm:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
                                {yearProjects.map((project, index) => (
                                    <motion.div
                                        key={project.id}
                                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                        viewport={{ once: true, margin: "-50px" }}
                                        transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                                        onClick={() => setSelectedProject(project)}
                                        className="project-card group"
                                    >
                                        {/* Card Header Image */}
                                        <div className="relative h-36 sm:h-40 lg:h-44 bg-gradient-to-br from-accent/20 via-accent/10 to-transparent overflow-hidden">
                                            {project.image ? (
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                />
                                            ) : (
                                                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/30 via-transparent to-transparent opacity-50" />
                                            )}
                                            <div className="absolute bottom-3 left-4 flex items-center gap-2 z-10">
                                                {project.isNDA && (
                                                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 backdrop-blur-md">
                                                        NDA
                                                    </span>
                                                )}
                                                {project.link && !project.isNDA && (
                                                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400 border border-green-500/30 flex items-center gap-1 backdrop-blur-md">
                                                        <ExternalLink size={10} />
                                                        Live
                                                    </span>
                                                )}
                                            </div>
                                            <div className="absolute top-3 right-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                                <span className="text-xs text-white/50 bg-black/50 px-2 py-1 rounded backdrop-blur-md">Click to details</span>
                                            </div>
                                        </div>

                                        {/* Card Body - improved padding and spacing */}
                                        <div className="p-5 sm:p-6">
                                            <h3 className="font-[Poppins] font-semibold text-base sm:text-lg mb-3 group-hover:text-accent transition-colors">
                                                {project.title}
                                            </h3>

                                            <div className="flex flex-wrap items-center gap-3 text-xs text-white/50 mb-3">
                                                <span className="flex items-center gap-1.5">
                                                    <Building2 size={12} />
                                                    {project.company}
                                                </span>
                                                <span className="flex items-center gap-1.5">
                                                    <Calendar size={12} />
                                                    {project.timeline}
                                                </span>
                                            </div>

                                            <p className="text-sm text-white/60 line-clamp-2 mb-4 leading-relaxed">
                                                {project.description}
                                            </p>

                                            {/* Tech Tags - improved spacing */}
                                            <div className="flex flex-wrap gap-2">
                                                {project.technologies.slice(0, 4).map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="px-2.5 py-1 rounded-full text-xs bg-white/5 text-white/50 border border-white/10"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                                {project.technologies.length > 4 && (
                                                    <span className="px-2.5 py-1 rounded-full text-xs bg-accent/10 text-accent border border-accent/20">
                                                        +{project.technologies.length - 4}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <ProjectModal
                project={selectedProject}
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
            />

            <NDAModal
                isOpen={showNDA}
                onClose={() => setShowNDA(false)}
            />
        </section>
    );
}
