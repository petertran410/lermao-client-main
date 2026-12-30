import { difference } from '../content';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';
import TitleLines, { titleText } from './TitleLines';
import VnText from './VnText';

export default function Difference() {
  return (
    <section className={cx(styles.section, styles.statement)} id="difference">
      <div className={cx(styles.container, styles.statementInner)}>
        <h2 className={cx(styles.h2, styles.statementTitle)}>
          <TitleLines title={difference.title} accentClassName={styles.statementAccent} />
        </h2>
        <p className={cx(styles.p, styles.statementLead)}>
          <VnText>{difference.lead}</VnText>
        </p>

        <div className={styles.differenceGrid}>
          {difference.cards.map((card) => (
            <article key={titleText(card.title)} className={styles.differenceCard}>
              <h3 className={cx(styles.h3, styles.differenceTitle)}>
                <TitleLines title={card.title} />
              </h3>
              <p className={cx(styles.p, styles.differenceText)}>
                <VnText>{card.text}</VnText>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
