import Link from 'next/link';

/** id của dòng chữ ẩn "Mở trong thẻ mới" (đặt 1 lần trong pages/gioi-thieu/index.js), dùng cho link có newTab. */
export const NEW_TAB_NOTE_ID = 'lm-new-tab-note';

/**
 * Link dùng chung cho cả trang.
 * - '#rd'      → cuộn trong trang (thẻ <a> thường; InPageScroll.js giữ nguyên địa chỉ trang khi bấm)
 * - '/lien-he' → sang trang khác của site bằng next/link
 * newTab: mở ở thẻ mới. rel="noopener" để trang mới không điều khiển được thẻ trang Giới thiệu.
 * Trình đọc màn hình đọc thêm "Mở trong thẻ mới" (aria-describedby), không cộng vào chữ của link
 * nên chữ link (anchor text) Google đọc được vẫn giữ nguyên.
 */
export default function SiteLink({ href, newTab, ...rest }) {
  if (href.startsWith('#')) {
    return <a href={href} {...rest} />;
  }
  const tabProps = newTab ? { target: '_blank', rel: 'noopener', 'aria-describedby': NEW_TAB_NOTE_ID } : {};
  return <Link href={href} {...tabProps} {...rest} />;
}
