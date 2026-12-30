import { company, founder, story } from '../content';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';
import FrameImage from './FrameImage';
import SiteLink from './SiteLink';
import TitleLines, { titleText } from './TitleLines';
import VnText from './VnText';

export default function Story() {
  return (
    <section className={cx(styles.section, styles.story)} id="story">
      {/* data-fly: cuộn tới thì khung ảnh bay vào (FlyIn.js). Theo dõi cả lưới vì khung ảnh nằm
            ngoài màn hình lúc chờ bay. */}
      <div className={cx(styles.container, styles.storyGrid)} data-fly="">
        <div className={styles.storyVisual}>
          <FrameImage
            className={styles.storyVisualFrame}
            image={story.image}
            // Khung ảnh cao hơn rộng (cao bằng cột chữ, có lúc tới khoảng 760px) mà ảnh gốc vuông,
            // nên phải tải bản đủ cao: ghi 760px để trình duyệt không lấy bản 640px rồi phóng to làm mờ.
            sizes="(max-width: 980px) 100vw, 760px"
          />
        </div>

        <div className={styles.storyCopy}>
          {/* H2 là dòng nhãn nhỏ; tiêu đề lớn bên dưới là H3 nhưng giữ nguyên kiểu chữ cũ. */}
          <h2 className={styles.eyebrow}>
            <span>
              <VnText>{story.eyebrow}</VnText>
            </span>
          </h2>
          <h3 className={cx(styles.h2, styles.storyTitle)}>
            <TitleLines title={story.title} />
          </h3>
          <p className={cx(styles.p, styles.lead, styles.storyLead)}>
            <VnText>{story.lead}</VnText>
          </p>

          <div className={styles.storyPillars}>
            {story.pillars.map((pillar) => (
              <div key={titleText(pillar.title)} className={styles.pillar}>
                {/* H4: là ý con của tiêu đề H3 phía trên. Class .h3 giữ nguyên cỡ chữ cũ. */}
                <h4 className={cx(styles.h3, styles.pillarTitle)}>
                  <TitleLines title={pillar.title} />
                </h4>
                <p className={styles.p}>
                  <VnText>{pillar.text}</VnText>
                </p>
              </div>
            ))}
          </div>

          {/* Câu trích của người sáng lập: <blockquote> là câu nói, <figcaption> là người nói. */}
          <figure className={styles.quote}>
            <blockquote className={styles.quoteText}>
              <TitleLines title={story.quote} />
            </blockquote>
            <figcaption className={styles.quoteBy}>
              {/* "— Tên," luôn nằm trọn một dòng. Có trang tác giả (founder.href trong content.js) thì tên là link;
            chữ link chỉ là tên người, không gồm dấu gạch và dấu phẩy. */}
              <span className={styles.quoteByName}>
                {'— '}
                {founder.href ? (
                  <SiteLink className={styles.textLink} href={founder.href} newTab>
                    {founder.name}
                  </SiteLink>
                ) : (
                  founder.name
                )}
                {','}
              </span>{' '}
              <VnText>{founder.jobTitle}</VnText>{' '}
              {/* Tên công ty là một khối: đủ chỗ thì nằm trọn một dòng, hẹp quá (điện thoại) mới gập bên trong khối. */}
              <span className={styles.quoteByCompany}>
                <VnText>{company.legalName}</VnText>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
