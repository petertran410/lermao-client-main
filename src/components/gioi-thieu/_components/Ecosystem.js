import { Fragment } from 'react';
import { ecosystem } from '../content';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';
import FrameImage from './FrameImage';
import SiteLink from './SiteLink';
import TitleLines, { titleText } from './TitleLines';
import VnText from './VnText';

const nodePositions = [styles.node1, styles.node2, styles.node3, styles.node4];

/** In các dòng chữ, xuống dòng giữa các dòng. */
function Lines({ lines }) {
  return lines.map((line, i) => (
    <Fragment key={line}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ));
}

export default function Ecosystem() {
  const { orbit } = ecosystem;

  return (
    <section className={cx(styles.section, styles.ecosystem)} id="ecosystem">
      <div className={cx(styles.container, styles.ecosystemWrap)}>
        <div>
          {/* H2 là dòng nhãn nhỏ "Hệ Sinh Thái LerMao"; tiêu đề lớn bên dưới là <p> nhưng giữ nguyên kiểu chữ tiêu đề
            (cùng cách đặt thẻ với phần Cột mốc, Dấu ấn). */}
          <h2 className={styles.eyebrow}>
            <span>
              <VnText>{ecosystem.eyebrow}</VnText>
            </span>
          </h2>
          <p className={cx(styles.h2, styles.ecosystemTitle)}>
            <TitleLines title={ecosystem.title} />
          </p>
          <p className={cx(styles.p, styles.lead)}>
            <VnText>{ecosystem.lead}</VnText>
          </p>

          <div className={styles.ecoList}>
            {ecosystem.items.map((item, i) => (
              <div key={titleText(item.title)} className={styles.ecoRow}>
                <span className={styles.ecoNumber}>{i + 1}</span>
                <div>
                  <b className={styles.ecoTitle}>
                    {/* Link các mục (Workshop, Cẩm nang) mở ở thẻ mới (theo yêu cầu chủ trang). */}
                    {item.href ? (
                      <SiteLink className={styles.ecoLink} href={item.href} newTab>
                        <TitleLines title={item.title} />
                      </SiteLink>
                    ) : (
                      <TitleLines title={item.title} />
                    )}
                  </b>
                  <p className={cx(styles.p, styles.ecoText)}>
                    <VnText>{item.text}</VnText>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sơ đồ chỉ để minh họa; trình đọc màn hình đọc nhãn tóm tắt thay vì từng ô.
            4 ô quay chậm quanh tâm (xem "Sơ đồ quỹ đạo" trong file CSS), khuất màn hình thì nghỉ
            (data-pause-offscreen, xem PauseOffscreen.js). */}
        <div className={styles.orbit} role="img" aria-label={orbit.label} data-pause-offscreen>
          <div className={styles.orbitStage}>
            <div className={styles.orbitRing} />
            <div className={styles.orbitRunner} />
            {/* Vòng tròn giữa: logo Gấu LerMao trên nền trắng (logo nền trong suốt). */}
            <div className={styles.orbitCore}>
              <FrameImage
                className={styles.orbitLogo}
                imgClassName={styles.orbitLogoImg}
                image={orbit.coreLogo}
                sizes="180px"
              />
            </div>
            {orbit.nodes.map((lines, i) => (
              <div key={lines.join(' ')} className={cx(styles.orbitNode, nodePositions[i])}>
                <Lines lines={lines} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
