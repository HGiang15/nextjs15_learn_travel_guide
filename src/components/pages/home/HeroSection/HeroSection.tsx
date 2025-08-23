import Image from "next/image";
import styles from "./HeroSection.module.scss";
import { PropsHeroSection } from "./interfaces";
import icons from "@/constants/images/icons";
import Button from "@/components/common/Button";
import images from "@/constants/images/images";
import Container from "@/components/layouts/layoutCustom/Container";

function HeroSection({}: PropsHeroSection) {
    return (
        <div className={styles.container}>
            <Container>
                <section className={styles.hero}>
                    <div className={styles.content}>
                        <h1 className={styles.heading}>New way to plan your next dream trip🥰</h1>
                        <p className={styles.desc}>
                            Create a fully customized day-by-day itinerary for free. Imagine checking one place for your
                            travel details and getting a heads up as things happen throughout your trip
                        </p>

                        <div className={styles.wrapper}>
                            <div className={styles.item}>
                                <Image src={icons.location} alt="Location" width={15} height={18} />
                                <span className={styles.text}>Where to go?</span>
                            </div>

                            <div className={styles.item}>
                                <Image src={icons.calendar} alt="Location" width={15} height={18} />
                                <span className={styles.text}>When?</span>
                            </div>

                            <Button>Search</Button>
                        </div>
                    </div>

                    <div className={styles.media}>
                        <Image
                            className={styles.heroBg}
                            src={images.hero_bg}
                            alt="Hero Background"
                            objectFit="cover"
                            width={480}
                            height={480}
                        />
                        <Image className={styles.flight} src={icons.flight} alt="Flight Icon" width={64} height={64} />
                        <Image className={styles.boat} src={icons.boat} alt="Boat Icon" width={64} height={64} />
                        <Image
                            className={styles.watchVideo}
                            src={icons.watch_video}
                            alt="Watch Video Icon"
                            width={120}
                            height={120}
                        />
                        <div className={styles.playVideo}>
                            <Image
                                className={styles.play}
                                src={icons.play}
                                alt="Play Video Icon"
                                width={16}
                                height={16}
                            />
                        </div>
                    </div>
                </section>
            </Container>

            <Container>
                <div className={styles.list}>
                    <div className={styles.listItem}>
                        <Image src={icons.umbrella} alt="Umbrella" width={64} height={64} />
                        <div className={styles.itemTitle}>
                            <h4>Find authentic experiences</h4>
                            <p>
                                Follow your curiosity, feel the joy of real discoveries, and explore more of the world.
                            </p>
                        </div>
                    </div>

                    <div className={styles.listItem}>
                        <Image src={icons.note} alt="Note" width={64} height={64} />
                        <div className={styles.itemTitle}>
                            <h4>Book with your flexibility</h4>
                            <p>
                                Get free cancellation, plan on the go, and book last minute. Discover the world your
                                way.
                            </p>
                        </div>
                    </div>

                    <div className={styles.listItem}>
                        <Image src={icons.map} alt="Map" width={64} height={64} />
                        <div className={styles.itemTitle}>
                            <h4>Explore the best possibilities</h4>
                            <p>Enjoy personalized recommendations and itineraries with over 60,000+ guided tours.</p>
                        </div>
                    </div>
                </div>
            </Container>
        </div>
    );
}

export default HeroSection;
