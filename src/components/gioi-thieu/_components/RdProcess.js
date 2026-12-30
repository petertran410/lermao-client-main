import { rd } from '../content';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';
import TitleLines, { titleText } from './TitleLines';
import VnText from './VnText';

export default function RdProcess() {
  return (
    <section className={cx(styles.section, styles.rd)} id="rd">
      <div className={styles.container}>
        <div className={styles.rdShell}>
          <div className={styles.rdHead}>
            {/* H2 là dòng nhãn nhỏ; tiêu đề lớn bên dưới là H3 nhưng giữ nguyên kiểu chữ cũ. */}
            <h2 className={styles.eyebrow}>
              <span>
                <VnText>{rd.eyebrow}</VnText>
              </span>
            </h2>
            <h3 className={cx(styles.h2, styles.rdTitle)}>
              <TitleLines title={rd.title} />
            </h3>
          </div>

          {/* Danh sách có thứ tự (<ol>): trình đọc màn hình đọc được thứ tự từng bước (mục 1 trên 5…).
            role="list" giữ điều đó trên Safari, vốn bỏ vai trò danh sách khi ẩn dấu đầu dòng.
            Số 01–05 trên thẻ chỉ để nhìn, nên ẩn khỏi trình đọc màn hình cho khỏi đọc 2 lần. */}
          <ol className={styles.timeline} role="list">
            {rd.steps.map((step, i) => (
              <li key={titleText(step.title)} className={styles.step}>
                <span className={styles.stepNumber} aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {/* H4: là bước con của tiêu đề H3 "Quy Trình Nghiên Cứu & Phát Triển". Class .h3 giữ nguyên cỡ chữ cũ. */}
                <h4 className={cx(styles.h3, styles.stepTitle)}>
                  <TitleLines title={step.title} />
                </h4>
                <p className={cx(styles.p, styles.stepText)}>
                  <VnText>{step.text}</VnText>
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Ghi chú nhỏ dạng nút, nằm ngoài khung. Chỉ để đọc, không bấm được. */}
        <p className={styles.rdNote}>
          <span className={styles.rdNoteIcon} aria-hidden="true">
            i
          </span>
          <span>
            <VnText>{rd.note}</VnText>
          </span>
        </p>
      </div>
    </section>
  );
}
