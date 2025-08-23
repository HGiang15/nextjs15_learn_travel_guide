import styles from "./Header.module.scss";
import { PropsHeader } from "./interfaces";
import { memo } from "react";
import Link from "next/link";
import { PATH } from "@/constants/config";
import Image from "next/image";
import icons from "@/constants/images/icons";
import Button from "@/components/common/Button";
import Container from "../../layoutCustom/Container";

function Header({}: PropsHeader) {
    return (
        <div className={styles.container}>
            <Container>
                <header className={styles.header}>
                    <div className={styles.logo}>
                        <Image src={icons.logo_1} alt="Logo" width={34} height={34} />
                        <Image src={icons.logo_2} alt="Logo" width={119} height={24} />
                    </div>
                    <nav className={styles.nav}>
                        <Link className={styles.navItem} href={PATH.Destinations}>
                            Destinations
                        </Link>
                        <Link className={styles.navItem} href={PATH.About}>
                            About
                        </Link>
                        <Link className={styles.navItem} href={PATH.Blog}>
                            Blog
                        </Link>
                        <Link className={styles.navItem} href={PATH.Page}>
                            Page
                        </Link>
                    </nav>
                    <div className={styles.actions}>
                        <Button variant="text" className={styles.login}>
                            Login
                        </Button>
                        <Button className={styles.signup}>Sign Up</Button>
                    </div>
                </header>
            </Container>
        </div>
    );
}

export default memo(Header);
