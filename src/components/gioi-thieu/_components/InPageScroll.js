'use client';

import { useEffect } from 'react';

/**
 * Bấm link cuộn trong trang (href="#solutions", "#rd"…: menu, nút ở đầu trang) thì cuộn tới phần đó
 * nhưng địa chỉ trang giữ nguyên "/gioi-thieu", không thêm "#solutions" (theo yêu cầu chủ trang).
 * - Lắng nghe 1 lần cho cả trang (bắt sự kiện bấm ở document), không cần sửa từng link.
 * - Link vẫn giữ href="#…" trong HTML: trình duyệt chưa chạy JavaScript thì vẫn cuộn tới được (chỉ là
 *   địa chỉ có thêm #…). Bấm giữ Ctrl / Cmd / Shift hay bấm chuột giữa thì để trình duyệt tự xử lý.
 * - Khoảng chừa cho header dính lấy từ scroll-margin-top của section (xem --header-offset trong CSS).
 * - Người bật "giảm chuyển động" trên máy: nhảy thẳng tới, không cuộn mượt.
 * - Chuyển tiêu điểm bàn phím tới phần vừa cuộn tới (như link # thường), để người dùng bàn phím
 *   bấm Tab tiếp là đi vào nội dung phần đó.
 * - Nếu địa chỉ đang có sẵn #… (người xem vào từ link có #), bấm link trong trang sẽ xóa luôn phần #.
 */
export default function InPageScroll() {
  useEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target?.closest?.('a[href^="#"]');
      const id = link?.getAttribute('href')?.slice(1);
      const target = id ? document.getElementById(decodeURIComponent(id)) : null;
      if (!target) return;

      event.preventDefault();
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });

      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });

      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return null;
}
