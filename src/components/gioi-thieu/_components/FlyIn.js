'use client';

import { useEffect } from 'react';

/**
 * Báo cho CSS biết khi nào ảnh Câu chuyện, các thẻ Cột mốc (cùng chuỗi trân châu trên máy tính) tới lượt
 * BAY VÀO; các ảnh phần Dấu ấn, thẻ Sự kiện tới lượt HIỆN DẦN (mục 4, 4b, 4c trong "HIỆU ỨNG" của file CSS).
 * Bản thân chuyển động do CSS chạy (transition), trình duyệt tự làm mượt theo thời gian, không phụ thuộc
 * người xem lăn chuột nhanh hay chậm, dừng giữa chừng hay không.
 *
 * - Phần tử có thuộc tính data-fly được theo dõi. Khi mép trên của nó lên quá 80% chiều cao màn hình,
 *   gắn data-fly-in: CSS cho thẻ, ảnh bên trong bay vào và đứng lại.
 * - Khi phần tử khuất hẳn dưới mép dưới màn hình (người xem cuộn ngược lên trên), bỏ data-fly-in:
 *   lần sau cuộn xuống lại bay vào. Đã cuộn qua thì không bay ra.
 * - Thẻ chỉ nằm ngoài màn hình chờ bay khi trang có data-fly-ready, tức là đoạn mã này đã chạy.
 *   HTML gửi về (Google, máy tắt JavaScript, lúc trang chưa tải xong) luôn hiện đủ thẻ và ảnh tại chỗ.
 * - Máy bật "giảm chuyển động" hoặc trình duyệt quá cũ: không làm gì, mọi thứ đứng yên tại chỗ.
 * - Ảnh trong thẻ được báo tải trước. Để trình duyệt tự lo (loading="lazy") thì thẻ đang chờ ngoài màn hình
 *   bị coi là không thấy: thẻ bay tới nơi rồi ảnh mới bắt đầu tải, khung ảnh trống tới hơn 1 giây.
 * - Theo dõi phần tử không di chuyển (khung chứa), không theo dõi chính thẻ đang bay: thẻ nằm ngoài
 *   màn hình thì trình duyệt coi như không thấy.
 */
export default function FlyIn() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-fly]');
    if (
      !items.length ||
      !('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const root = document.documentElement;
    root.setAttribute('data-fly-ready', '');

    // Vào: mép trên đã lên quá 80% chiều cao màn hình (bớt 20% phía dưới khỏi vùng nhìn).
    const enter = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.setAttribute('data-fly-in', '');
        }
      },
      { rootMargin: '0px 0px -20% 0px' }
    );

    // Ra: khuất hẳn dưới mép dưới màn hình.
    const leave = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
          entry.target.removeAttribute('data-fly-in');
        }
      }
    });

    // Tải ảnh trước khi tới lượt bay (còn cách màn hình 1000px).
    const load = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          load.unobserve(entry.target);
          entry.target.querySelectorAll('img').forEach((img) => {
            img.loading = 'eager';
          });
        }
      },
      { rootMargin: '1000px 0px' }
    );

    items.forEach((el) => {
      enter.observe(el);
      leave.observe(el);
      load.observe(el);
    });

    return () => {
      enter.disconnect();
      leave.disconnect();
      load.disconnect();
      root.removeAttribute('data-fly-ready');
      items.forEach((el) => el.removeAttribute('data-fly-in'));
    };
  }, []);

  return null;
}
