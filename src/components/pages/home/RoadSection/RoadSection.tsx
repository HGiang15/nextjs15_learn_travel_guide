"use client";

import { useState } from "react";
import styles from "./RoadSection.module.scss";
import Container from "@/components/layouts/layoutCustom/Container";

const items = [
    {
        title: "Add places with a click",
        content: "We crawled the web so you don’t have to. Easily save mentioned places in short times.",
    },
    {
        title: "Collaborate easily",
        content: "Share your trips with friends and plan together effortlessly.",
    },
    {
        title: "Import flight and hotel reservations",
        content: "Automatically sync your travel bookings to your itinerary.",
    },
];

export default function RoadSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleItem = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className={styles.container}>
            <Container>
                <div className={styles.road}>
                    <div className={styles.content}>
                        <h2>Build your perfect road trip</h2>
                        <div className={styles.wrapper}>
                            {items.map((item, index) => (
                                <div
                                    className={`${styles.item} ${openIndex === index ? styles.active : ""}`}
                                    key={index}
                                >
                                    <div className={styles.header} onClick={() => toggleItem(index)}>
                                        <span className={styles.icon}>{openIndex === index ? "−" : "+"}</span>
                                        <h4>{item.title}</h4>
                                    </div>
                                    {openIndex === index && <p className={styles.body}>{item.content}</p>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
}
