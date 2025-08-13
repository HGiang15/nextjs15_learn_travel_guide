import Link from "next/link";
import styles from "./page.module.scss";
import { PATH } from "@/constants/config";

export default function NotFound() {
    return (
        <div className={styles.notFound}>
            <h1>Không tìm thấy trang</h1>
            <p>Vui lòng kiểm tra lại URL hoặc quay về trang chủ.</p>
            <Link href={PATH.Home}>Quay về trang chủ</Link>
        </div>
    );
}
