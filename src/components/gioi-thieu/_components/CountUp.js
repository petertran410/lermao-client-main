'use client';

import { useEffect, useRef } from 'react';

/** Thời gian đếm từ 0 lên số cuối, tính bằng mili giây. */
const DURATION = 1600;

/** 40000 → "40.000" (dấu chấm ngăn hàng nghìn kiểu Việt Nam). */
const groupThousands = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/**
 * Con số tự đếm từ 0 lên khi ô số hiện ra trên màn hình (dùng ở dải con số đầu trang).
 * - HTML gửi về luôn có sẵn số cuối ("40.000+"): Google, trình đọc màn hình và máy tắt JavaScript
 *   đều đọc đúng số. JavaScript chỉ đổi chữ hiển thị trong lúc đếm, đếm xong trả lại đúng chữ gốc.
 * - Chỉ đếm 1 lần, lúc dải số lọt vào màn hình (trên điện thoại dải số nằm dưới ảnh, phải cuộn mới thấy).
 * - Các số trong dải dừng cùng một lúc: bắt đầu chung khi cả dải (thẻ ul) hiện ra, và số nào cũng chỉ tới
 *   số cuối ở đúng thời điểm kết thúc. Làm tròn xuống (floor) và không chậm hẳn ở cuối là vì vậy:
 *   nếu không, số nhỏ như 50 đứng lại trước trong khi 40.000 còn chạy.
 * - Máy bật "giảm chuyển động": không đếm, hiện thẳng số cuối.
 * - Giữ cố định bề ngang ô số theo số cuối, để màu gradient không co giãn trong lúc đếm.
 */
export default function CountUp({ value, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const text = el?.firstChild;
    // Tách phần chữ trước, phần số, phần chữ sau: "40.000+" → "", "40.000", "+".
    const match = /^(\D*)(\d[\d.]*)(\D*)$/.exec(value);
    if (
      !el ||
      !(text instanceof Text) ||
      !match ||
      !('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const [, before, digits, after] = match;
    const target = Number(digits.replace(/\./g, ''));
    const grouped = digits.includes('.');
    let frame = 0;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      el.style.minWidth = `${el.getBoundingClientRect().width}px`;
      const start = entry.time;
      const tick = (now) => {
        const t = Math.min((now - start) / DURATION, 1);
        // Nhanh lúc đầu, chậm dần nhưng vẫn còn chạy cho tới lúc dừng.
        const n = Math.floor(target * t * (1.6 - 0.6 * t));
        text.nodeValue = t < 1 ? before + (grouped ? groupThousands(n) : n) + after : value;
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });

    observer.observe(el.closest('ul') ?? el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      text.nodeValue = value;
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
