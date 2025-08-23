import styles from "./Footer.module.scss";
import { PropsFooter } from "./interfaces";
import { memo } from "react";
import Link from "next/link";
import Button from "@/components/common/Button";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

function Footer({}: PropsFooter) {
    return (
        <footer className={styles.container}>
            <div className={styles.footer}>
                <div className={styles.column}>
                    <h2 className={styles.title}>Booking</h2>
                    <Link href="#" className={styles.link}>
                        My Booking
                    </Link>
                    <Link href="#" className={styles.link}>
                        Submit Trip Feedback
                    </Link>
                    <Link href="#" className={styles.link}>
                        Safe Travels Hub
                    </Link>
                    <Link href="#" className={styles.link}>
                        Travel Alerts
                    </Link>
                    <Link href="#" className={styles.link}>
                        Vaccinations & Testing
                    </Link>
                    <Link href="#" className={styles.link}>
                        Flexible Booking
                    </Link>
                </div>

                <div className={styles.column}>
                    <h2 className={styles.title}>Company</h2>
                    <Link href="#" className={styles.link}>
                        About us
                    </Link>
                    <Link href="#" className={styles.link}>
                        News & Blog
                    </Link>
                    <Link href="#" className={styles.link}>
                        Press Center
                    </Link>
                    <Link href="#" className={styles.link}>
                        Investors
                    </Link>
                    <Link href="#" className={styles.link}>
                        Suppliers
                    </Link>
                    <Link href="#" className={styles.link}>
                        Terms & Conditions
                    </Link>
                    <Link href="#" className={styles.link}>
                        Privacy Policy
                    </Link>
                </div>

                <div className={styles.column}>
                    <h2 className={styles.title}>Contact</h2>
                    <Link href="#" className={styles.link}>
                        Get In Touch
                    </Link>
                    <Link href="#" className={styles.link}>
                        Live Chat
                    </Link>
                    <Link href="#" className={styles.link}>
                        FAQ
                    </Link>
                    <Link href="#" className={styles.link}>
                        Testimonials
                    </Link>
                </div>

                <div className={styles.column}>
                    <h2 className={styles.title}>Subscribe our newsletter</h2>
                    <div className={styles.subscribes}>
                        <input type="text" placeholder="Enter your email" />
                        <Button>Subscribe</Button>
                    </div>

                    <div className={styles.follow}>
                        <Button variant="outline" iconLeft={<FaFacebook />} onlyIcon />
                        <Button variant="outline" iconLeft={<FaLinkedin />} onlyIcon />
                        <Button variant="outline" iconLeft={<FaTwitter />} onlyIcon />
                        <Button variant="outline" iconLeft={<FaInstagram />} onlyIcon />
                    </div>

                    <div className={styles.region}>
                        <span className={styles.label}>Change Region</span>
                        <select name="" id="" className={styles.select}>
                            <option value="" className={styles.option}>
                                Global
                            </option>
                            <option value="us" className={styles.option}>
                                United States
                            </option>
                            <option value="ca" className={styles.option}>
                                Canada
                            </option>
                        </select>
                    </div>
                </div>
            </div>
            <div className={styles.bottom}>
                <p>Copyright 2023 UIHUT All Rights Reserved</p>
            </div>
        </footer>
    );
}

export default memo(Footer);
