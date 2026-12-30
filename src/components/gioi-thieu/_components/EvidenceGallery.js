import Image from 'next/image';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';

/* Số đo khớp với CSS: khung nội dung rộng tối đa 1180px, chừa 2 bên tổng 40px, khoảng cách giữa 2 ảnh 16px. */
const CONTAINER = 1180;
const PAGE_GUTTER = 40;
const GAP = 16;
/* Ảnh chụp đông người: nén ở chất lượng 90 để mặt người và chữ nhỏ không bị nhòe (xem next.config.js). */
const QUALITY = 90;

const ratio = (img) => img.width / img.height;
const fr = (n) => `minmax(0, ${n.toFixed(3)}fr)`;

/* Mốc màn hình khớp với CSS: từ 780px trở xuống 2 ảnh sân khấu xếp chồng;
   từ 640px trở xuống khối ảnh khách hàng đổi sang bố cục điện thoại. */
const PAIR_STACK = 780;
const PHONE = 640;

/**
 * Chuỗi `sizes` cho 1 ảnh, để trình duyệt tải đúng cỡ.
 * share: phần bề ngang ảnh chiếm sau khi trừ `gaps` khoảng cách giữa các ảnh trong hàng.
 * narrow: độ rộng khi màn hình từ `breakpoint` trở xuống.
 * extra: cộng thêm (ảnh trải qua 1 khoảng cách giữa 2 cột).
 */
function sizesFor(share, gaps, narrow, breakpoint = PHONE, extra = 0) {
  const pct = (share * 100).toFixed(1);
  const minus = Math.round(share * (PAGE_GUTTER + gaps * GAP) - extra);
  const max = Math.ceil(share * (CONTAINER - gaps * GAP) + extra);
  return `(max-width: ${breakpoint}px) ${narrow}, (max-width: 1220px) calc(${pct}vw - ${minus}px), ${max}px`;
}

/* Rộng hết khung / nửa khung trên điện thoại (lề 2 bên tổng 28px, khoảng cách giữa 2 ảnh 10px).
   Ở 641–780px lề lớn hơn một chút, nên số này hơi dư: trình duyệt chỉ tải ảnh lớn hơn cần một chút. */
const MOBILE_FULL = 'calc(100vw - 28px)';
const MOBILE_HALF = 'calc(50vw - 19px)';

/**
 * 1 ảnh = ô giữ chỗ đứng yên (gallerySlot) + khung ảnh bên trong (phần chuyển động).
 * data-fly nằm ở ô: cuộn tới thì khung ảnh hiện dần, trồi lên (FlyIn.js, mục 4c trong "HIỆU ỨNG" của file CSS).
 * keepRatio: ô giữ đúng tỉ lệ ảnh (--ratio); bỏ đi thì ô kéo theo chiều cao hàng và ảnh tự cắt bớt mép.
 */
function Photo({ img, sizes, className, keepRatio = true }) {
  return (
    <div
      className={cx(styles.gallerySlot, keepRatio && styles.galleryKeepRatio, className)}
      style={keepRatio ? { '--ratio': (img.width / img.height).toFixed(4) } : undefined}
      data-fly=""
    >
      <div className={styles.directionGalleryFrame}>
        <Image src={img.src} alt={img.alt} fill quality={QUALITY} sizes={sizes} className={styles.frameImg} />
      </div>
    </div>
  );
}

/**
 * Khu ảnh thật ở phần Dấu ấn (chỉ để xem, không bấm phóng to).
 * 1. Ảnh tập thể: ảnh đầu rộng hết hàng; 2 ảnh sau chia đôi hàng thứ hai, cột tỉ lệ theo ảnh nên cao bằng nhau.
 * 2. Ảnh khách hàng và trưng bày: hội trường nằm trên, nếm thử + bàn mứt chia đôi bên dưới,
 *    standee nằm dọc bên phải cao bằng cả 2 hàng.
 * Điện thoại: ảnh tập thể và hội trường mỗi ảnh một hàng; nếm thử và bàn mứt xếp chồng bên trái, standee bên phải.
 */
export default function EvidenceGallery({ team, moments }) {
  const [hero, ...pair] = team;
  const [hall, tasting, jam, standee] = moments;

  /* Hàng thứ hai: 2 ảnh tập thể, cột tỉ lệ với độ rộng / chiều cao từng ảnh. */
  const pairTotal = pair.reduce((sum, img) => sum + ratio(img), 0);
  const pairCols = pair.map((img) => fr(ratio(img))).join(' ');

  /*
   * Khối ảnh khách hàng: 3 cột. Cột 1 và 2 tỉ lệ theo ảnh nếm thử và bàn mứt (2 ảnh cao bằng nhau),
   * cột 3 cho standee. Tính độ rộng cột 3 sao cho standee (cao bằng ảnh hội trường + hàng dưới)
   * giữ đúng tỉ lệ file ảnh ở khung 1180px, không bị cắt thêm.
   */
  const rt = ratio(tasting);
  const rj = ratio(jam);
  const rh = ratio(hall);
  const rs = ratio(standee);
  const rowH = (CONTAINER - 2 * GAP - rs * GAP * (1 / rh + 1)) / ((rt + rj) * (1 + rs / rh) + rs);
  const standeeFr = (CONTAINER - 2 * GAP) / rowH - (rt + rj);
  const momentsTotal = rt + rj + standeeFr;
  const momentsCols = [rt, rj, standeeFr].map(fr).join(' ');

  return (
    <div className={styles.directionGallery}>
      <Photo img={hero} sizes={sizesFor(1, 0, MOBILE_FULL)} />

      <div className={styles.galleryPair} style={{ '--pair-cols': pairCols }}>
        {pair.map((img) => (
          <Photo key={img.src} img={img} sizes={sizesFor(ratio(img) / pairTotal, 1, MOBILE_FULL, PAIR_STACK)} />
        ))}
      </div>

      <div className={styles.galleryMoments} style={{ '--moments-cols': momentsCols }}>
        <Photo
          img={hall}
          className={styles.galleryHall}
          sizes={sizesFor((rt + rj) / momentsTotal, 2, MOBILE_FULL, PHONE, GAP)}
        />
        <Photo img={tasting} className={styles.galleryTasting} sizes={sizesFor(rt / momentsTotal, 2, MOBILE_HALF)} />
        <Photo
          img={jam}
          className={styles.galleryJam}
          keepRatio={false}
          sizes={sizesFor(rj / momentsTotal, 2, MOBILE_HALF)}
        />
        <Photo
          img={standee}
          className={styles.galleryStandee}
          keepRatio={false}
          sizes={sizesFor(standeeFr / momentsTotal, 2, MOBILE_HALF)}
        />
      </div>
    </div>
  );
}
