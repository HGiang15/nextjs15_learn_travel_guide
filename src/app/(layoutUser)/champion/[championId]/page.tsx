"use client";

import React, { useEffect, useState } from "react";
import styles from "./championDetail.module.scss";
import Image from "next/image";
import { useRouter } from "next/navigation";

type ChampionDetailProps = {
    params: {
        championId: string;
    };
};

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
    stats: Record<string, number>;
};

export default function ChampionDetail({ params }: ChampionDetailProps) {
    const { championId } = params;
    const router = useRouter();

    const [champ, setChamp] = useState<Champion | null>(null);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await fetch(
                    `https://ddragon.leagueoflegends.com/cdn/13.17.1/data/en_US/champion/${championId}.json`
                );
                if (!res.ok) throw new Error("Not found");
                const data = await res.json();
                setChamp(data.data[championId]);
            } catch (err) {
                setError(true);
            }
        };

        fetchData();
    }, [championId]);

    if (error) {
        return <div className={styles.container}>Không tìm thấy tướng.</div>;
    }

    if (!champ) return <div className={styles.container}>Đang tải...</div>;

    const statNames: Record<string, string> = {
        hp: "Máu cơ bản",
        hpperlevel: "Máu tăng mỗi cấp",
        mp: "Năng lượng cơ bản",
        mpperlevel: "Năng lượng tăng mỗi cấp",
        movespeed: "Tốc độ di chuyển",
        armor: "Giáp cơ bản",
        armorperlevel: "Giáp tăng mỗi cấp",
        spellblock: "Kháng phép cơ bản",
        spellblockperlevel: "Kháng phép tăng mỗi cấp",
        attackrange: "Tầm đánh",
        hpregen: "Hồi máu mỗi giây",
        hpregenperlevel: "Hồi máu tăng mỗi cấp",
        mpregen: "Hồi năng lượng mỗi giây",
        mpregenperlevel: "Hồi năng lượng tăng mỗi cấp",
        crit: "Tỉ lệ chí mạng",
        critperlevel: "Tỉ lệ chí mạng tăng mỗi cấp",
        attackdamage: "Sát thương vật lý",
        attackdamageperlevel: "Sát thương vật lý tăng mỗi cấp",
        attackspeedperlevel: "Tốc độ đánh tăng mỗi cấp",
        attackspeed: "Tốc độ đánh cơ bản",
    };

    return (
        <div className={styles.container}>
            <button onClick={() => router.back()} className={styles.backButton}>
                Quay lại
            </button>
            <h1 className={styles.title}>
                {champ.name} - <em>{champ.title}</em>
            </h1>
            <Image
                src={`https://ddragon.leagueoflegends.com/cdn/13.17.1/img/champion/${champ.image.full}`}
                alt={champ.name}
                width={200}
                height={200}
                className={styles.champImage}
            />
            <p className={styles.champDescription}>{champ.blurb}</p>

            <h3 className={styles.title}>Thông số:</h3>
            <ul className={styles.statsList}>
                {Object.entries(champ.stats).map(([key, value]) => (
                    <li key={key} className={styles.statItem}>
                        <strong>{statNames[key] || key}:</strong> {value as number}
                    </li>
                ))}
            </ul>
        </div>
    );
}
