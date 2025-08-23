import Container from "@/components/layouts/layoutCustom/Container";
import styles from "./ViewSection.module.scss";
import { PropsViewSection } from "./interfaces";
import images from "@/constants/images/images";
import icons from "@/constants/images/icons";
import Image from "next/image";
import Link from "next/link";

function ViewSection({}: PropsViewSection) {
    return (
        <div className={styles.container}>
            <Container>
                <div className={styles.view}>
                    <div className={styles.media}>
                        <Image
                            src={images.view_bg}
                            className={styles.viewBg}
                            alt="View"
                            objectFit="cover"
                            width={470}
                            height={470}
                        />
                        <div className={styles.location}>
                            <Image src={icons.map_view} alt="Location" objectFit="cover" width={17} height={20} />
                            <span>Los Angeles</span>
                        </div>
                        <div className={styles.experiences}>
                            <span>How Your Experience?</span>
                            <div className={styles.expressions}>
                                <Link href="#" className={styles.link}>
                                    <Image
                                        src={icons.exp_1}
                                        alt="Experience 1"
                                        objectFit="cover"
                                        width={40}
                                        height={40}
                                    />
                                </Link>
                                <Link href="#" className={styles.link}>
                                    <Image
                                        src={icons.exp_2}
                                        alt="Experience 2"
                                        objectFit="cover"
                                        width={40}
                                        height={40}
                                    />
                                </Link>
                                <Link href="#" className={styles.link}>
                                    <Image
                                        src={icons.exp_3}
                                        alt="Experience 3"
                                        objectFit="cover"
                                        width={40}
                                        height={40}
                                    />
                                </Link>
                                <Link href="#" className={styles.link}>
                                    <Image
                                        src={icons.exp_4}
                                        alt="Experience 4"
                                        objectFit="cover"
                                        width={40}
                                        height={40}
                                    />
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className={styles.content}>
                        <h2>Your itinerary and your travel map in one view</h2>
                        <p>
                            Your itinerary and your travel map in one view. No more switching between different apps,
                            tabs, and tools to keep track of your travel plans. Providing the best.
                        </p>
                    </div>
                </div>
            </Container>
        </div>
    );
}

export default ViewSection;
