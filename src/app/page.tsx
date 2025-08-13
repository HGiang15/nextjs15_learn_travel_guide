"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import styles from "./page.module.scss";
import { PATH } from "@/constants/config";

export default function Home() {
    const router = useRouter();

    return (
        <div className={styles.container}>
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className={styles.card}
            >
                <motion.h1 initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }}>
                    Welcome to My Website!
                </motion.h1>
                <motion.p initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.8 }}>
                    This is a showcase of my work as a web developer — featuring product demos, blog posts, and more.
                    Feel free to explore and see what I’ve been building.
                </motion.p>
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                        router.push(PATH.HomePage);
                    }}
                    className={styles.button}
                >
                    Explore Website
                </motion.button>
            </motion.div>
        </div>
    );
}
