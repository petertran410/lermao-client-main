import { solutions } from '../content';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';
import SiteLink from './SiteLink';
import TitleLines from './TitleLines';
import VnText from './VnText';

export default function Solutions({ materialLinks }) {
  const { materials, research, menu, ops } = solutions;
  // API lỗi (null) -> href có sẵn; danh mục đã ẩn / xóa -> undefined, chỉ hiện chữ.
  const getHref = ({ categoryId, href }) => (materialLinks && categoryId ? materialLinks[categoryId] : href);

  return (
    <section className={cx(styles.section, styles.solutions)} id="solutions">
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <div className={styles.eyebrow}>
            <span>
              <VnText>{solutions.eyebrow}</VnText>
            </span>
          </div>
          <h2 className={styles.h2}>
            <TitleLines title={solutions.title} />
          </h2>
          <p className={styles.p}>
            <VnText>{solutions.intro}</VnText>
          </p>
        </div>

        <div className={styles.solutionsLayout}>
          <article className={cx(styles.solutionCard, styles.solutionsHero)}>
            <div className={styles.solutionCopy}>
              <h3 className={cx(styles.h3, styles.solutionTitle)}>
                <TitleLines title={materials.title} />
              </h3>
              <p className={cx(styles.p, styles.solutionText)}>
                <VnText>{materials.text}</VnText>
              </p>
              <ul className={cx(styles.solutionList, styles.materialsList)}>
                {materials.items.map((item) => (
                  <li key={item.label} className={styles.solutionItem}>
                    <strong className={styles.solutionItemTitle}>
                      {/* Link nguyên liệu và nút "Xem toàn bộ nguyên liệu" mở ở thẻ mới (theo yêu cầu chủ trang). */}
                      {getHref(item) ? (
                        <SiteLink className={styles.materialLink} href={getHref(item)} newTab>
                          <VnText>{item.label}</VnText>
                        </SiteLink>
                      ) : (
                        <VnText>{item.label}</VnText>
                      )}
                    </strong>
                    <span className={styles.solutionItemText}>
                      <VnText>{item.text}</VnText>
                    </span>
                  </li>
                ))}
              </ul>
              <SiteLink
                className={cx(styles.btn, styles.btnDark, styles.materialsAction)}
                href={materials.action.href}
                newTab
              >
                {materials.action.label}
              </SiteLink>
            </div>
          </article>

          <article className={cx(styles.solutionCard, styles.solutionsResearch)}>
            <h3 className={cx(styles.h3, styles.solutionTitle)}>
              <TitleLines title={research.title} />
            </h3>
            <p className={cx(styles.p, styles.solutionText)}>
              <VnText>{research.text}</VnText>
            </p>
          </article>

          <article className={cx(styles.solutionCard, styles.solutionsMenu)}>
            <h3 className={cx(styles.h3, styles.solutionTitle)}>
              <TitleLines title={menu.title} />
            </h3>
            <p className={cx(styles.p, styles.solutionText)}>
              <VnText>{menu.text}</VnText>
            </p>
          </article>

          <article className={cx(styles.solutionCard, styles.solutionsOps)}>
            <div>
              <h3 className={cx(styles.h3, styles.solutionTitle, styles.opsTitle)}>
                <TitleLines title={ops.title} />
              </h3>
              <p className={cx(styles.p, styles.opsText)}>
                <VnText>{ops.text}</VnText>
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
