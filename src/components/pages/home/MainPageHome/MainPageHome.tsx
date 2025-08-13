import Image from "next/image";
import styles from "./MainPageHome.module.scss";
import { PropsMainPageHome } from "./interfaces";
import icons from "@/constants/images/icons";
import Button from "@/components/common/Button";

function MainPageHome({}: PropsMainPageHome) {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.heading}>New way to plan your next dream trip</h1>
                <p className={styles.desc}>
                    Create a fully customized day-by-day itinerary for free. Imagine checking one place for your travel
                    details and getting a heads up as things happen throughout your trip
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

            <div className={styles.media}></div>
        </div>
    );
}

export default MainPageHome;
