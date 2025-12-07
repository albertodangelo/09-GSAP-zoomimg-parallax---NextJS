import Image from "next/image";
import styles from "./page.module.scss";
import ZoomParallax from "./components/ZoomParallax";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <ZoomParallax />
      </main>
    </div>
  );
}
