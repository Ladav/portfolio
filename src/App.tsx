import { useState, useEffect, type JSX } from 'react';
import { motion } from 'framer-motion';
import ParticleWave from './components/ParticleWave';
import ScrollProgress from './components/ScrollProgress';
import Navigation from './components/Navigation';
import FloatingButton from './components/FloatingButton';
import Hero from './sections/Hero';
import Works from './sections/Works';
import Resume from './sections/Resume';
import Contact from './sections/Contact';
import Cursor from './components/Cursor';

interface MousePosition {
    x: number;
    y: number;
}

function App(): JSX.Element {
    const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent): void => {
            setMousePosition({
                x: (e.clientX / window.innerWidth - 0.5) * 30,
                y: (e.clientY / window.innerHeight - 0.5) * 30
            });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
            {/* 3D Particle Background */}
            <ParticleWave />

            {/* Scroll Progress Bar */}
            <ScrollProgress />

            {/* Navigation */}
            <Navigation />

            {/* Mouse-reactive gradient blobs */}
            <motion.div
                className="fixed inset-0 pointer-events-none z-0"
                animate={{
                    background: `radial-gradient(600px circle at ${50 + mousePosition.x}% ${50 + mousePosition.y}%, rgba(235, 74, 76, 0.08), transparent 40%)`
                }}
                transition={{ type: 'spring', damping: 30 }}
            />

            {/* Custom Cursor */}
            <Cursor />

            {/* Main Content */}
            <main className="relative z-10">
                <Hero />
                <Works />
                <Resume />
                <Contact />
            </main>

            {/* Floating Action Button (Mobile) */}
            <FloatingButton />
        </div>
    );
}

export default App;
