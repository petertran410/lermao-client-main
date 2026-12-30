import { cta } from '../content';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';
import SiteLink from './SiteLink';
import TitleLines from './TitleLines';
import VnText from './VnText';

export default function Cta() {
  return (
    <section className={styles.ctaWrap} id="cta">
      <div className={styles.container}>
        <div className={styles.ctaBox}>
          <div className={styles.ctaContent}>
            <div className={styles.eyebrow}>
              <span>
                <VnText>{cta.eyebrow}</VnText>
              </span>
            </div>
            {/* Tiêu đề lớn là <p> (theo yêu cầu chủ trang) nhưng giữ nguyên kiểu chữ tiêu đề. */}
            <p className={cx(styles.h2, styles.ctaTitle)}>
              <TitleLines title={cta.title} />
            </p>
            <p className={cx(styles.p, styles.ctaText)}>
              <VnText>{cta.text}</VnText>
            </p>
            {/* "Liên hệ tư vấn" là việc chính nên dùng nút đỏ, giống nút ở đầu trang; nút phụ màu trắng. */}
            <div className={cx(styles.actions, styles.ctaActions)}>
              <SiteLink className={cx(styles.btn, styles.btnPrimary)} href={cta.primaryAction.href}>
                {cta.primaryAction.label}
              </SiteLink>
              <SiteLink className={cx(styles.btn, styles.btnLight)} href={cta.secondaryAction.href}>
                {cta.secondaryAction.label}
              </SiteLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
