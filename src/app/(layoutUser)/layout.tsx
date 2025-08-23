import Header from "@/components/layouts/layoutUser/Header";
import styles from "./layout.module.scss";
import Footer from "@/components/layouts/layoutUser/Footer";

export const metadata = {
    title: "My Website",
    description: "Website cá nhân với sản phẩm, blog công nghệ, thông tin cá nhân và nhiều hơn nữa.",
    keywords: ["Next.js", "Blog", "Product", "Portfolio"],
    authors: [{ name: "Giang", url: "https://www.facebook.com/Kensiro03/?locale=vi_VN" }],
    openGraph: {
        title: "My Website",
        description: "Trang web giới thiệu sản phẩm, blog và thông tin cá nhân.",
        url: "https://my-website.com",
        siteName: "My Website",
        images: [
            {
                url: "https://my-website.com/og-image.jpg",
                width: 800,
                height: 600,
            },
        ],
        locale: "vi_VN",
        type: "website",
    },
};

export default function LayoutUser({ children }: { children: React.ReactNode }) {
    return (
        <div className={styles.container}>
            <Header />

            <main className={styles.main}>{children}</main>

            <Footer />
        </div>
    );
}
