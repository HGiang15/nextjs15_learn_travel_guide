import Link from "next/link";
import { PATH } from "@/constants/config";
import styles from "./layout.module.scss";

export const metadata = {
    title: "Admin",
    description: "Admin",
};

export default function LayoutAdmin({ children }: { children: React.ReactNode }) {
    return (
        <div className={styles.container}>
            <aside className={styles.sidebar}>
                <div className={styles.logo}>
                    <Link href={PATH.AdminDashboard}>Admin Panel</Link>
                </div>
                <nav className={styles.nav}>
                    <Link href={PATH.AdminDashboard}>Dashboard</Link>
                    <Link href={PATH.AdminUserClient}>User Client</Link>
                    <Link href={PATH.AdminUserServer}>User Server</Link>
                    <Link href={PATH.AdminProducts}>Products</Link>
                    <Link href={PATH.AdminBlog}>Blog</Link>
                    <Link href={PATH.AdminProfile}>Profile</Link>
                    <Link href={PATH.Home}>Logout</Link>
                </nav>
            </aside>

            <div className={styles.contentWrapper}>
                <header className={styles.header}>
                    <div className={styles.headerText}>Welcome, Admin</div>
                </header>
                <main className={styles.main}>{children}</main>
            </div>
        </div>
    );
}
