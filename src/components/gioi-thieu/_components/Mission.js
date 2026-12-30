import { mission } from '../content';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';
import FrameImage from './FrameImage';
import TitleLines, { titleText } from './TitleLines';
import VnText from './VnText';

export default function Mission() {
  return (
    <section className={cx(styles.section, styles.mission)}>
      <div className={styles.container}>
        <div className={styles.missionHead}>
          {/* H2 là dòng nhãn nhỏ; tiêu đề lớn bên dưới là <p> nhưng giữ nguyên kiểu chữ tiêu đề. */}
          <h2 className={styles.eyebrow}>
            <span>
              <VnText>{mission.eyebrow}</VnText>
            </span>
          </h2>
          <p className={cx(styles.h2, styles.missionTitle)}>
            <TitleLines title={mission.title} accentClassName={styles.missionAccent} />
          </p>
        </div>

        <div className={styles.missionGrid}>
          {mission.cards.map((card) => (
            <article key={titleText(card.title)} className={styles.missionCard}>
              {/* Không có chữ thay thế: nếu ảnh lỗi thì ẩn hẳn khung ảnh, chỉ còn phần chữ. */}
              <FrameImage
                className={styles.missionImageWrap}
                imgClassName={styles.missionImg}
                image={card.image}
                sizes="(max-width: 640px) 100vw, (max-width: 980px) 44vw, 400px"
              />
              <div className={styles.missionBody}>
                <h3 className={cx(styles.h3, styles.missionCardTitle)}>
                  <TitleLines title={card.title} />
                </h3>
                <p className={cx(styles.p, styles.missionCardText)}>
                  <VnText>{card.text}</VnText>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
