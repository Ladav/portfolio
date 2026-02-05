import type { JSX } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function FloatingButton(): JSX.Element {
    return (
        <motion.a
            href="mailto:davinderladav@gmail.com"
            initial={{ opacity: 0, scale: 0, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-6 right-6 z-40 md:hidden w-14 h-14 rounded-full flex items-center justify-center glow-accent"
            style={{
                background: 'linear-gradient(135deg, #eb4a4c 0%, #ff6b6d 100%)'
            }}
        >
            <MessageCircle className="w-6 h-6 text-white" />
        </motion.a>
    );
}
