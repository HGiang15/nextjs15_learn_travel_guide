"use client";
import styles from "./ProductDetail.module.scss";
import { PropsProductDetail } from "./interfaces";
import { useRouter } from "next/navigation";

function ProductDetail({ productId }: PropsProductDetail) {
    const router = useRouter();

    return (
        <div className={styles.container}>
            <h1>
                Details product <strong>{productId}</strong>
            </h1>
            <button
                onClick={() => {
                    router.back();
                }}
                className={styles.backButton}
            >
                Back
            </button>
        </div>
    );
}

export default ProductDetail;
