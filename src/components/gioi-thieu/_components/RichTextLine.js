import { Fragment } from 'react';
import styles from '../gioi-thieu.module.css';
import SiteLink from './SiteLink';
import VnText from './VnText';

/**
 * In một đoạn chữ có link ở giữa câu (kiểu RichText trong content.js).
 * Phần chữ thường vẫn đi qua VnText để giữ liền từ ghép. VnText bỏ dấu cách ở đầu / cuối,
 * nên dấu cách sát link được thêm lại ở đây, để link không dính vào chữ bên cạnh.
 */
export default function RichTextLine({ parts }) {
  return parts.map((part, i) => {
    if (typeof part !== 'string') {
      return (
        <SiteLink key={i} className={styles.textLink} href={part.href}>
          <VnText>{part.text}</VnText>
        </SiteLink>
      );
    }
    return (
      <Fragment key={i}>
        {/^\s/.test(part) && ' '}
        <VnText>{part}</VnText>
        {/\s$/.test(part) && ' '}
      </Fragment>
    );
  });
}
