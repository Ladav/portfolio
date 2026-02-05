import type { JSX } from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Github, Phone, ArrowUp, MapPin, Heart } from 'lucide-react';
import { contact } from '../data/skills';

export default function Contact(): JSX.Element {
    const scrollToTop = (): void => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section id="contact" className="section relative pb-16 min-h-[80vh]">
            <div className="w-full max-w-3xl mx-auto text-center px-4 sm:px-6">
                {/* Section Header - balanced spacing */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-8 sm:mb-10"
                >
                    <span className="text-accent text-xs font-medium uppercase tracking-[0.2em] mb-4 block">
                        Get in Touch
                    </span>
                    <h2 className="font-[Poppins] font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-5">
                        Let's <span className="gradient-text">Connect</span>
                    </h2>
                    <p className="text-white/60 text-sm sm:text-base max-w-md mx-auto leading-relaxed mt-2">
                        Have a project in mind or want to discuss opportunities?
                        I'm always open to interesting conversations.
                    </p>
                </motion.div>

                {/* Contact Card - balanced internal spacing */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="glass-strong rounded-2xl p-6 sm:p-8 lg:p-10 mb-8"
                >
                    {/* Email CTA */}
                    <motion.a
                        href={`mailto:${contact.email}`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 text-base sm:text-xl lg:text-2xl font-bold font-[Poppins] mb-6 gradient-text hover:opacity-80 transition-opacity"
                    >
                        <Mail className="text-accent flex-shrink-0" size={20} />
                        <span>{contact.email}</span>
                    </motion.a>

                    {/* Social Links */}
                    <div className="flex items-center justify-center gap-4 mb-6">
                        <motion.a
                            href={`tel:${contact.phone}`}
                            whileHover={{ scale: 1.1, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="social-btn w-11 h-11"
                        >
                            <Phone size={18} />
                        </motion.a>

                        <motion.a
                            href={contact.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="social-btn w-11 h-11"
                        >
                            <Linkedin size={18} />
                        </motion.a>

                        <motion.a
                            href={contact.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.1, y: -2 }}
                            whileTap={{ scale: 0.95 }}
                            className="social-btn w-11 h-11"
                        >
                            <Github size={18} />
                        </motion.a>
                    </div>

                    {/* Location */}
                    <p className="text-white/40 text-xs flex items-center justify-center gap-1.5">
                        <MapPin size={12} />
                        Based in India • Available for Remote Work
                    </p>
                </motion.div>

                {/* Back to Top - tighter spacing */}
                <motion.button
                    onClick={scrollToTop}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-1.5 text-white/40 hover:text-accent transition-colors text-xs mb-6"
                >
                    <ArrowUp size={14} />
                    Back to Top
                </motion.button>

                {/* Footer - inline */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    <p className="text-white/30 text-xs flex items-center justify-center gap-1">
                        Crafted with <Heart size={10} className="text-accent" /> by Davinder Singh © {new Date().getFullYear()}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
