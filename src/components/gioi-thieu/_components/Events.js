import { events } from '../content';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';
import FrameImage from './FrameImage';
import SiteLink from './SiteLink';
import TitleLines from './TitleLines';
import VnText from './VnText';

/* Cỡ ảnh hiển thị, khớp với CSS (.eventMedia): ô lớn và các sự kiện xếp dọc. */
const SIZES_LEAD = '(max-width: 640px) calc(100vw - 28px), (max-width: 980px) calc(100vw - 40px), 600px';
const SIZES_ROW = '(max-width: 640px) 42vw, (max-width: 980px) 260px, 210px';

/** Sự kiện đã tham gia: ô lớn là bài được ghim trong CMS, 3 bài Tin tức mới nhất xếp dọc bên cạnh (utils/intro-events.js). */
export default function Events({ data }) {
  if (!data) return null;
  const { pinned, items } = data;

  return (
    <section className={cx(styles.section, styles.events)} id="events">
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          {/* Nhãn nhỏ là <p>, tiêu đề lớn là H2 (theo yêu cầu chủ trang). */}
          <p className={styles.eyebrow}>
            <span>
              <VnText>{events.eyebrow}</VnText>
            </span>
          </p>
          <h2 className={styles.h2}>
            <TitleLines title={events.title} />
          </h2>
        </div>

        <ul className={styles.eventList} style={{ '--event-rows': Math.max(items.length, 1) }}>
          {[pinned, ...items].map((event, i) => (
            // data-fly nằm ở ô đứng yên; phần chuyển động là .eventCard bên trong (FlyIn.js, mục 4c trong CSS).
            <li key={event.id} className={styles.event} data-fly="">
              <article className={styles.eventCard}>
                <FrameImage
                  className={styles.eventMedia}
                  image={event.image}
                  sizes={i === 0 ? SIZES_LEAD : SIZES_ROW}
                />
                <div>
                  <p className={styles.eventWhen}>
                    <VnText>{event.when}</VnText>
                  </p>
                  <h3 className={cx(styles.h3, styles.eventTitle)}>
                    {/* Chỉ có 1 link; vùng bấm phủ kín cả thẻ, gồm cả ảnh (.eventLink::after). */}
                    <SiteLink className={styles.eventLink} href={event.href} newTab>
                      <VnText>{event.title}</VnText>
                    </SiteLink>
                  </h3>
                </div>
                <p className={cx(styles.p, styles.eventText)}>
                  <VnText>{event.text}</VnText>
                </p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
