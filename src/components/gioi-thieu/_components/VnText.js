import { Fragment } from 'react';
import { CUM_TU_GIU_LIEN } from '../cum-tu-giu-lien';
import styles from '../gioi-thieu.module.css';

const key = (s) => s.normalize('NFC').toLowerCase();
const PHRASES = new Set(CUM_TU_GIU_LIEN.map(key));
const MAX_WORDS = Math.max(...CUM_TU_GIU_LIEN.map((p) => p.split(' ').length));

// Dấu câu dính ở đầu / cuối một tiếng (không tính khi so khớp).
const LEAD_MARK = /^[“"‘'(\[]+/;
const TAIL_MARK = /[.,;:!?…”"’')\]]+$/;
const IS_NUMBER = /^\d+([.,]\d+)?$/;
const HAS_LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;

/** Số tiếng của cụm dài nhất trong danh sách bắt đầu tại words[i]; 1 nếu không có cụm nào. */
function matchAt(words, i) {
  for (let n = Math.min(MAX_WORDS, words.length - i); n >= 2; n--) {
    const slice = words.slice(i, i + n);
    // Cụm không được vắt qua dấu câu: chỉ tiếng cuối được có dấu câu phía sau, chỉ tiếng đầu có dấu mở phía trước.
    if (slice.slice(0, -1).some((w) => TAIL_MARK.test(w))) continue;
    if (slice.slice(1).some((w) => LEAD_MARK.test(w))) continue;
    const phrase = slice.join(' ').replace(LEAD_MARK, '').replace(TAIL_MARK, '');
    if (PHRASES.has(key(phrase))) return n;
  }
  return 1;
}

/** Chia câu thành các nhóm; mỗi nhóm nhiều tiếng sẽ được giữ trên cùng một dòng. */
export function groupWords(text) {
  const words = text.split(/\s+/).filter(Boolean);
  const groups = [];
  let i = 0;
  while (i < words.length) {
    const n = matchAt(words, i);
    const group = words.slice(i, i + n).join(' ');
    const prev = groups.length - 1;
    if (prev >= 0 && !HAS_LETTER_OR_DIGIT.test(group)) {
      // Ký hiệu đứng riêng ("→", "&") dính vào nhóm trước, không bị đẩy xuống dòng một mình.
      groups[prev] += ` ${group}`;
    } else if (prev >= 0 && !HAS_LETTER_OR_DIGIT.test(groups[prev])) {
      // Ký hiệu đứng đầu ("& Phát Triển") dính vào nhóm sau nó.
      groups[prev] += ` ${group}`;
    } else if (prev >= 0 && IS_NUMBER.test(groups[prev])) {
      // Số đứng trước đơn vị ("1 phút") giữ liền với chữ sau nó.
      groups[prev] += ` ${group}`;
    } else {
      groups.push(group);
    }
    i += n;
  }
  return groups;
}

/**
 * In một đoạn chữ, giữ liền các từ ghép và tên riêng (xem cum-tu-giu-lien.js).
 * HTML vẫn là dấu cách thường, nên Google và việc sao chép chữ không bị ảnh hưởng.
 * Trong thẻ flex (nhãn có gạch vàng, nút), bọc thêm một <span> bên ngoài để chữ vẫn là một khối.
 */
export default function VnText({ children }) {
  return groupWords(children).map((group, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      {group.includes(' ') ? <span className={styles.keep}>{group}</span> : group}
    </Fragment>
  ));
}
