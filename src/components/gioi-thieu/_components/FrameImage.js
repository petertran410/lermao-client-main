'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';

/**
 * Ảnh phủ kín khung, tự tạo bản WebP đúng cỡ qua next/image.
 * Nếu ảnh lỗi: hiện chữ thay thế (image.fallback), hoặc ẩn hẳn khung nếu không có chữ thay thế.
 */
export default function FrameImage({ className, imgClassName, image, sizes, preload = false }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    if (!image.fallback) return null;
    return (
      <div className={cx(className, styles.imageMissing)} role="img" aria-label={image.alt}>
        <span>{image.fallback}</span>
      </div>
    );
  }

  return (
    <div className={className}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        // Dùng `priority` (không dùng `preload`): site lermao.com chạy Next 14.2, chưa có `preload` (thêm từ Next 16).
        // Next 16 vẫn hiểu `priority` y như `preload`: chèn <link rel="preload"> và không tải chậm (lazy).
        priority={preload}
        fetchPriority={preload ? 'high' : undefined}
        className={cx(styles.frameImg, imgClassName)}
        onError={() => setFailed(true)}
      />
    </div>
  );
}
