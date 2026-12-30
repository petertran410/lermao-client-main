import { hero, stats } from '../content';
import styles from '../gioi-thieu.module.css';
import CountUp from './CountUp';
import { cx } from './cx';
import FrameImage from './FrameImage';
import RichTextLine from './RichTextLine';
import SiteLink from './SiteLink';
import TitleLines from './TitleLines';
import VnText from './VnText';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={cx(styles.container, styles.heroGrid)}>
        <div className={styles.heroCopy}>
          {/* H1 là dòng nhãn nhỏ; khẩu hiệu lớn bên dưới là <p> nhưng giữ nguyên kiểu chữ tiêu đề. */}
          <h1 className={styles.eyebrow}>
            <span>
              <VnText>{hero.eyebrow}</VnText>
            </span>
          </h1>
          <p className={styles.h1}>
            <TitleLines title={hero.title} accentClassName={styles.heroAccent} />
          </p>
          {/* "LerMao" đầu đoạn là link về trang chủ (xem hero.lead trong content.js). */}
          <p className={cx(styles.p, styles.lead)}>
            <RichTextLine parts={hero.lead} />
          </p>
          <div className={styles.actions}>
            <SiteLink className={cx(styles.btn, styles.btnDark)} href={hero.primaryAction.href}>
              {hero.primaryAction.label}
            </SiteLink>
            <SiteLink className={cx(styles.btn, styles.btnLight)} href={hero.secondaryAction.href}>
              {hero.secondaryAction.label}
            </SiteLink>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.visualStage}>
            {/* sizes = bề rộng khung ảnh đo thực tế (22/12/2026), để điện thoại không tải ảnh to hơn cần:
            điện thoại rộng bằng màn hình − 93px, tối đa 340px; máy tính bảng và máy tính tối đa 510px. */}
            <FrameImage
              className={styles.heroImageFrame}
              image={hero.image}
              sizes="(max-width: 433px) calc(100vw - 93px), (max-width: 640px) 340px, 510px"
              preload
            />
          </div>
        </div>
      </div>

      {/* Dải con số: danh sách thường, không phải thẻ tiêu đề, để không thêm cấp tiêu đề cho trang.
            Số lượng (có dấu "+") tự đếm từ 0 lên khi hiện ra (CountUp.js). Năm ra mắt (2023) đứng yên:
            năm là mốc thời gian, đếm từ 0 lên sẽ đọc như một số lượng. */}
      <div className={styles.container}>
        <ul className={styles.stats} role="list" aria-label={stats.label}>
          {stats.items.map((item) => (
            <li key={item.label} className={styles.stat}>
              {item.value.endsWith('+') ? (
                <CountUp className={styles.statValue} value={item.value} />
              ) : (
                <span className={styles.statValue}>{item.value}</span>
              )}
              <span className={styles.statLabel}>
                <VnText>{item.label}</VnText>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
