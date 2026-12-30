import { journey } from '../content';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';
import FrameImage from './FrameImage';
import TitleLines from './TitleLines';
import VnText from './VnText';

/**
 * Hành trình phát triển: 5 cột mốc theo năm (2023 → 2027), kiểu "thẻ treo trên chuỗi trân châu".
 * Một chuỗi hạt chấm chạy qua các cột mốc; mỗi cột mốc có 1 hạt trân châu, thẻ treo dưới hạt bằng 1 sợi dây.
 * Cột mốc cuối (mục tiêu 2027) tự được làm nổi: hạt aqua phát sáng, thẻ viền aqua, nhãn dạng viên tròn.
 *
 * Máy tính (từ 1180px): 5 thẻ cùng 1 hàng, rộng hơn khung chữ của trang (tối đa 1360px), chuỗi chạy ngang
 * phía trên, ảnh trên chữ dưới.
 * Hẹp hơn: thẻ xếp chồng, chuỗi chạy dọc bên trái, hạt nằm ngang giữa thẻ, dây nối sang thẻ.
 * Điện thoại: ảnh nhỏ cạnh năm và nhãn; tiêu đề và mô tả nằm dưới, trải hết bề ngang thẻ.
 *
 * Chuỗi, hạt, dây đều vẽ bằng CSS (chỉ để trang trí, trình đọc màn hình bỏ qua). Thêm hay bớt cột mốc trong
 * content.js thì chuỗi tự theo; riêng máy tính, 5 thẻ là vừa 1 hàng (đổi số thẻ thì đổi repeat(5, …)
 * ở mục HÀNH TRÌNH và các mốc nth-child ở mục 4, 4b phần HIỆU ỨNG trong file CSS).
 */
export default function Journey() {
  return (
    <section className={cx(styles.section, styles.journey)} id="journey">
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          {/* H2 là dòng nhãn nhỏ; tiêu đề lớn bên dưới là <p> nhưng giữ nguyên kiểu chữ tiêu đề. */}
          <h2 className={styles.eyebrow}>
            <span>
              <VnText>{journey.eyebrow}</VnText>
            </span>
          </h2>
          <p className={styles.h2}>
            <TitleLines title={journey.title} accentClassName={styles.heroAccent} />
          </p>
        </div>
      </div>

      {/* Danh sách có thứ tự: các cột mốc đi theo thời gian. role="list" giữ vai trò danh sách trên Safari. */}
      {/* data-fly ở cả dải: tới lượt thì chuỗi trân châu chạy một mạch cùng lúc với thẻ (máy tính). */}
      <ol className={cx(styles.container, styles.journeyTrack)} role="list" data-fly="">
        {journey.milestones.map((m) => (
          // data-fly: cuộn tới thì thẻ bay vào (FlyIn.js).
          <li key={m.year} className={styles.milestone} data-fly="">
            {/* Hạt trân châu trên chuỗi; sợi dây treo thẻ là ::after của hạt. */}
            <span className={styles.milestonePearl} aria-hidden="true" />
            <div className={styles.milestoneCard}>
              <FrameImage
                className={styles.milestoneImageFrame}
                image={m.image}
                sizes="(max-width: 520px) 88px, (max-width: 640px) 112px, (max-width: 1179px) 180px, 236px"
              />
              {/* Năm + nhãn: máy tính nằm dưới ảnh; điện thoại nằm cạnh ảnh. */}
              <div className={styles.milestoneMeta}>
                <span className={styles.milestoneYear}>{m.year}</span>
                <span className={styles.milestoneTag}>
                  <VnText>{m.tag}</VnText>
                </span>
              </div>
              <div className={styles.milestoneBody}>
                <h3 className={cx(styles.h3, styles.milestoneTitle)}>
                  <TitleLines title={m.title} />
                </h3>
                <p className={cx(styles.p, styles.milestoneText)}>
                  <VnText>{m.text}</VnText>
                </p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
