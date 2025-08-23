import Container from "@/components/layouts/layoutCustom/Container";
import styles from "./WorksSection.module.scss";
import { PropsWorksSection } from "./interfaces";
import Image from "next/image";
import images from "@/constants/images/images";
import icons from "@/constants/images/icons";
import Link from "next/link";

function WorksSection({}: PropsWorksSection) {
    return (
        <div className={styles.container}>
            <Container>
                <div className={styles.works}>
                    <div className={styles.content}>
                        <h2>Trip planner benefits</h2>
                        <p>
                            Create a fully customized day-by-day itinerary for free. Imagine checking one place for your
                            travel details.
                        </p>
                    </div>
                    <div className={styles.media}>
                        <div className={styles.wrapper}>
                            <div className={styles.bg}>
                                <Image src={images.works_1} alt="Works 1" objectFit="cover" width={370} height={250} />
                            </div>

                            <h4>You handle the booking, we will take it from there</h4>
                            <p>
                                Unlike other travel apps, we can organize your travel plans no matter where you book.
                                Simply forward your confirmation emails to us we will do the rest.
                            </p>
                            <Link href="/works" className={styles.link}>
                                Learn how it works
                                <Image src={icons.arrow_top_right} alt="Arrow Top Right" width={8} height={8} />
                            </Link>
                        </div>

                        <div className={styles.wrapper}>
                            <div className={styles.bg}>
                                <Image src={images.works_2} alt="Works 2" objectFit="cover" width={370} height={250} />
                            </div>

                            <h4>Helpful reminders and alerts so you don’t miss a beat</h4>
                            <p>
                                Packed with features that give you a leg up on changes and help you make the most of all
                                your trips, Pathway Pro is where the magic happens.
                            </p>
                            <Link href="/works" className={styles.link}>
                                Learn how it works
                                <Image src={icons.arrow_top_right} alt="Arrow Top Right" width={8} height={8} />
                            </Link>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
}

export default WorksSection;
