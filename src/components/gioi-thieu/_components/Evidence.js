import { evidence } from '../content';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';
import EvidenceGallery from './EvidenceGallery';
import TitleLines, { titleText } from './TitleLines';
import VnText from './VnText';

export default function Evidence() {
  return (
    <section className={cx(styles.section, styles.direction)} id="evidence">
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          {/* H2 là dòng nhãn nhỏ; tiêu đề lớn bên dưới là <p> nhưng giữ nguyên kiểu chữ tiêu đề. */}
          <h2 className={styles.eyebrow}>
            <span>
              <VnText>{evidence.eyebrow}</VnText>
            </span>
          </h2>
          <p className={cx(styles.h2, styles.directionTitle)}>
            <TitleLines title={evidence.title} />
          </p>
        </div>

        {/* 3 thẻ đứng ngay dưới tiêu đề: giải thích "Từ Nghiên Cứu Đến Ứng Dụng Thực Tế"
            (2 sản phẩm từ BID, 1 workshop), rồi khu ảnh bên dưới làm bằng chứng. */}
        <div className={styles.directionCards}>
          {evidence.cards.map((card) => (
            <article key={titleText(card.title)} className={styles.directionCard}>
              <h3 className={cx(styles.h3, styles.directionCardTitle)}>
                <TitleLines title={card.title} />
              </h3>
              <p className={cx(styles.p, styles.directionCardText)}>
                <VnText>{card.text}</VnText>
              </p>
            </article>
          ))}
        </div>

        {/* Khu ảnh: tiêu đề đứng đầu, rồi ảnh tập thể, ảnh khách hàng và ảnh trưng bày (EvidenceGallery.js). */}
        <figure className={styles.directionPhoto}>
          {/* Tiêu đề khu ảnh là H3 (theo yêu cầu chủ trang), nằm trong figcaption để máy hiểu là chú thích của khu ảnh.
            H3 bọc riêng chữ để 2 vạch trang trí hai bên (CSS ::before / ::after của figcaption) luôn ôm sát chữ.
            Chữ chia sẵn 2 dòng trong content.js, mỗi dòng tô gradient như câu trích dẫn phần Câu chuyện. */}
          <figcaption className={styles.directionPhotoCaption}>
            <h3 className={styles.directionPhotoCaptionText}>
              <TitleLines title={evidence.gallery.caption} />
            </h3>
          </figcaption>
          <EvidenceGallery team={evidence.gallery.team} moments={evidence.gallery.moments} />
        </figure>
      </div>
    </section>
  );
}
