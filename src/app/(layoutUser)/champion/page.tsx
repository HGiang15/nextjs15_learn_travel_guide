"use client";

import { useEffect, useState } from "react";
import styles from "./champion.module.scss";
import Image from "next/image";
import Link from "next/link";

type Champion = {
    id: string;
    key: string;
    name: string;
    title: string;
    blurb: string;
    image: {
        full: string;
        sprite: string;
        group: string;
        x: number;
        y: number;
        w: number;
        h: number;
    };
    tags: string[];
    partype: string;
    stats: Record<string, number>;
};

export default function Champion() {
    const [champions, setChampions] = useState<Champion[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchChampions = async () => {
            try {
                const res = await fetch("https://ddragon.leagueoflegends.com/cdn/13.17.1/data/en_US/champion.json");
                const data = await res.json();
                const championList = Object.values(data.data) as Champion[];
                setChampions(championList);
            } catch (error) {
                console.error("Error fetching champions:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchChampions();
    }, []);

    if (loading) return <div className={styles.container}>Loading...</div>;

    return (
        <div className={styles.container}>
            <h1>Danh sách tướng Liên Minh Huyền Thoại</h1>
            <div className={styles.list}>
                {champions.map((champ) => (
                    <Link key={champ.id} href={`/champion/${champ.id}`} className={styles.card}>
                        <Image
                            className={styles.champImage}
                            src={`https://ddragon.leagueoflegends.com/cdn/13.17.1/img/champion/${champ.image.full}`}
                            alt={champ.name}
                            width={100}
                            height={100}
                        />
                        <h2>{champ.name}</h2>
                        <p>
                            <em>{champ.title}</em>
                        </p>
                        <p>{champ.blurb}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
