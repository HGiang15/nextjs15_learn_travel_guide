"use client";
import Link from "next/link";
import styles from "./MainBlog.module.scss";
import { PropsMainBlog } from "./interfaces";
import { memo } from "react";
import { PATH } from "@/constants/config";

function MainBlog({}: PropsMainBlog) {
    return (
        <div className={styles.container}>
            <h1>Blog Page</h1>
            <div className={styles.cardWrapper}>
                <Link href={`${PATH.Blog}/first`} className={styles.card}>
                    First Blog
                </Link>
                <Link href={`${PATH.Blog}/second`} className={styles.card}>
                    Second Blog
                </Link>
            </div>
        </div>
    );
}

export default memo(MainBlog);
