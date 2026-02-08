import { useEffect, useState, type JSX } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Linkedin, ChevronDown } from 'lucide-react';
import { contact } from '../data/skills';

const roles: string[] = ['FullStack Developer', 'AI Power User', 'React', 'Node.js', 'React Native'];

export default function Hero(): JSX.Element {
    const [roleIndex, setRoleIndex] = useState<number>(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    // Background animation variants
    const blobVariants = {
        animate: {
            scale: [1, 1.2, 1],
            x: [0, 30, -30, 0],
            y: [0, -50, 50, 0],
            transition: {
                duration: 20,
                repeat: Infinity,
                ease: "easeInOut"
            }
        }
    };

    return (
        <section id="home" className="section min-h-screen flex flex-col justify-center items-center relative overflow-hidden">
            {/* Background blur blobs with Framer Motion */}
            <motion.div
                variants={blobVariants}
                animate="animate"
                className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-accent/30 rounded-full mix-blend-screen filter blur-[100px] opacity-40 z-0"
            />
            <motion.div
                variants={blobVariants}
                animate="animate"
                transition={{ delay: 5, duration: 25, repeat: Infinity, ease: "easeInOut" }}
                className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#ff8a8c]/20 rounded-full mix-blend-screen filter blur-[120px] opacity-40 z-0"
            />
            <motion.div
                variants={blobVariants}
                animate="animate"
                transition={{ delay: 10, duration: 22, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[40%] left-[30%] w-[300px] h-[300px] bg-accent/20 rounded-full mix-blend-screen filter blur-[80px] opacity-30 z-0"
            />


            <div className="w-full max-w-5xl mx-auto text-center relative z-10 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
                {/* Name */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className="mb-8 md:mb-10"
                >
                    <h1 className="font-[Poppins] font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight leading-[1.1]">
                        DAVINDER
                    </h1>
                    <h1
                        className="font-[Poppins] font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-tight leading-[1.1] mt-1 sm:mt-2"
                        style={{
                            background: 'linear-gradient(135deg, #eb4a4c 0%, #ff8a8c 50%, #eb4a4c 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text'
                        }}
                    >
                        SINGH
                    </h1>
                </motion.div>

                {/* Role Rotator - increased spacing from name and reduced from bio */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="h-8 sm:h-10 md:h-12 flex items-center justify-center mb-5 md:mb-6"
                >
                    <span className="text-white/50 text-sm sm:text-base md:text-lg mr-3">I am a </span>
                    <div className="relative h-full flex items-center overflow-hidden min-w-[160px] sm:min-w-[200px] md:min-w-[240px]">
                        {roles.map((role, index) => (
                            <motion.span
                                key={role}
                                className="absolute left-0 text-sm sm:text-base md:text-lg font-semibold gradient-text whitespace-nowrap"
                                initial={{ y: 40, opacity: 0 }}
                                animate={{
                                    y: index === roleIndex ? 0 : index < roleIndex ? -40 : 40,
                                    opacity: index === roleIndex ? 1 : 0
                                }}
                                transition={{ duration: 0.5, ease: 'easeInOut' }}
                            >
                                {role}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>

                {/* Subtitle - balanced spacing */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-white/60 text-sm sm:text-base md:text-lg max-w-xl lg:max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed px-4 text-center"
                >
                    Senior Software Engineer crafting scalable cloud-native applications
                    with <span className="text-white">5+ years</span> of experience building
                    platforms serving <span className="text-accent">100K+ users</span>.
                </motion.p>

                {/* Social Buttons - reduced gap from bio */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex items-center justify-center gap-4"
                >
                    <motion.a
                        href={`tel:${contact.phone}`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="social-btn"
                    >
                        <Phone size={18} className="text-white" />
                    </motion.a>

                    <motion.a
                        href={`mailto:${contact.email}`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="social-btn"
                    >
                        <Mail size={18} className="text-white" />
                    </motion.a>

                    <motion.a
                        href={contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        className="social-btn"
                    >
                        <Linkedin size={18} className="text-white" />
                    </motion.a>
                </motion.div>
            </div>

            {/* Scroll Indicator - increased spacing from social buttons */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
            >
                <span className="text-white/40 text-[10px] uppercase tracking-widest mb-3">Scroll</span>
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex flex-col items-center"
                >
                    <ChevronDown size={16} className="text-accent" />
                    <ChevronDown size={16} className="text-accent opacity-70 -mt-2.5" />
                    <ChevronDown size={16} className="text-accent opacity-40 -mt-2.5" />
                </motion.div>
            </motion.div>
        </section>
    );
}
