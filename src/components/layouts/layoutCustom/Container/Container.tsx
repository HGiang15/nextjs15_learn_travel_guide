import styles from "./Container.module.scss";
import { PropsContainer } from "./interfaces";

function Container({ children }: PropsContainer) {
    return <div className={styles.container}>{children}</div>;
}

export default Container;
