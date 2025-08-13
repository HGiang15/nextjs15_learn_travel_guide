import styles from "./ProductList.module.scss";
import { PropsProductList } from "./interfaces";
import Link from "next/link";
import { PATH } from "@/constants/config";
import { memo } from "react";

export const metadata = async ({}) => ({
    title: "Products List",
    description: "A list of products available in the store.",
});

function ProductList({}: PropsProductList) {
    const products = Array.from({ length: 8 }, (_, i) => i + 1);

    return (
        <div className={styles.container}>
            <h1 className={styles.titleHeading}>Products List</h1>
            <div className={styles.productList}>
                {products.map((id) => (
                    <Link key={id} href={`${PATH.Products}/${id}`} className={styles.card}>
                        <div>Product {id}</div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default memo(ProductList);
