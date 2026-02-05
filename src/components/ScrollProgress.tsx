import { useState, useEffect, type JSX } from 'react';
import { motion } from 'framer-motion';

export default function ScrollProgress(): JSX.Element {
    const [progress, setProgress] = useState<number>(0);

    useEffect(() => {
        const handleScroll = (): void => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            setProgress(scrollPercent);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 w-full h-1 z-50 bg-white/10">
            <motion.div
                className="h-full origin-left"
                style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #eb4a4c 0%, #ff6b6d 50%, #eb4a4c 100%)',
                    boxShadow: '0 0 20px rgba(235, 74, 76, 0.6), 0 0 40px rgba(235, 74, 76, 0.3)'
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.1 }}
            />
        </div>
    );
}
