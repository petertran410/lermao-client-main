'use client';

import { useEffect } from 'react';

/**
 * Cho hiệu ứng chạy lặp mãi (sơ đồ quay phần Hệ sinh thái) nghỉ khi khuất màn hình, để máy tính bảng,
 * laptop đỡ tốn pin.
 * - Phần tử có data-pause-offscreen ra khỏi màn hình thì được gắn data-offscreen, CSS dừng hiệu ứng.
 *   Sắp cuộn tới (còn cách 100px) thì bỏ data-offscreen, hiệu ứng chạy tiếp từ chỗ đang dừng.
 * - Máy tắt JavaScript hoặc trình duyệt quá cũ: hiệu ứng chạy suốt, giao diện không đổi.
 */
export default function PauseOffscreen() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-pause-offscreen]');
    if (!items.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.toggleAttribute('data-offscreen', !entry.isIntersecting);
      },
      { rootMargin: '100px 0px' }
    );

    items.forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      items.forEach((el) => el.removeAttribute('data-offscreen'));
    };
  }, []);

  return null;
}
