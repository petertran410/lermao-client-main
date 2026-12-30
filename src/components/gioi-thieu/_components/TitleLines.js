import { Fragment } from 'react';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';
import SiteLink from './SiteLink';
import VnText from './VnText';

const lineText = (text) => text.replace(/\s*\|\s*/g, ' ').trim();

/** Chữ thuần của một tiêu đề (dùng làm key, nhãn). */
export function titleText(title) {
  if (typeof title === 'string') return lineText(title);
  return title.map((line) => lineText(typeof line === 'string' ? line : line.text)).join(' ');
}

/**
 * Dấu "|" trong một dòng đánh dấu chỗ được phép gập khi màn hình hẹp.
 * Mỗi đoạn giữa hai dấu "|" được giữ liền, nên không bao giờ bị cắt đôi một từ ghép.
 * Dòng không có dấu "|" thì giữ liền các từ ghép theo danh sách trong cum-tu-giu-lien.js.
 */
function renderLine(text) {
  if (!text.includes('|')) return <VnText>{text}</VnText>;
  const chunks = text
    .split('|')
    .map((chunk) => chunk.trim())
    .filter(Boolean);
  return chunks.map((chunk, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <span className={styles.titleChunk}>{chunk}</span>
    </Fragment>
  ));
}

/**
 * In tiêu đề theo từng dòng đã chia sẵn trong content.js.
 * Giữa các dòng có dấu cách thật, nên Google và trình đọc màn hình vẫn đọc thành một câu liền.
 */
export default function TitleLines({ title, accentClassName }) {
  if (typeof title === 'string') return renderLine(title);

  return title.map((line, i) => {
    const text = typeof line === 'string' ? line : line.text;
    const accent = typeof line !== 'string' && line.accent;
    const href = typeof line !== 'string' ? line.href : undefined;
    return (
      <Fragment key={i}>
        {i > 0 && ' '}
        <span className={cx(styles.titleLine, accent && accentClassName)}>
          {/* Dòng có href: cả dòng là link, giữ nguyên màu và độ đậm của tiêu đề. */}
          {href ? (
            <SiteLink className={styles.titleLink} href={href}>
              {renderLine(text)}
            </SiteLink>
          ) : (
            renderLine(text)
          )}
        </span>
      </Fragment>
    );
  });
}
