import localFont from 'next/font/local';

/*
  Font Inter (giấy phép SIL Open Font License 1.1, https://github.com/rsms/inter), lưu cùng trang, chỉ 2 file:
  - inter-latin.woff2 (47KB): chữ không dấu, số, dấu câu và các chữ có dấu chung với tiếng Pháp (á, à, â, é, ê, ô…).
  - inter-vietnamese.woff2 (10KB): phần riêng của tiếng Việt (ă, đ, ơ, ư, ạ, ả, ấ, ề, ữ…).
  Cả hai là font biến thiên: một file đủ mọi độ đậm 100–900.

  Không dùng next/font/google: nó khai báo cả 7 bộ chữ của Inter, trong đó bộ latin-ext (83KB) trùng mã
  với bộ tiếng Việt, nên gặp chữ đ, ă, ơ, ư là trình duyệt tải thêm file này dù không cần.

  Hai file là 2 họ font riêng. Họ tiếng Việt đứng trước trong font-family (xem .page trong gioi-thieu.module.css)
  và chỉ nhận đúng các mã tiếng Việt (unicode-range, lấy đúng như Google Fonts), mọi ký tự khác rơi xuống họ latin.
  Next chỉ nhận giá trị viết thẳng trong localFont (không dùng biến), nên dải mã nằm nguyên một dòng.
*/
export const interVietnamese = localFont({
  src: './inter-vietnamese.woff2',
  weight: '100 900',
  variable: '--font-inter-vi',
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB'
    }
  ],
  // Font dự phòng lúc chờ tải (Arial chỉnh cho khớp cỡ Inter) đã có ở họ latin, không cần thêm.
  adjustFontFallback: false
});

export const interLatin = localFont({
  src: './inter-latin.woff2',
  weight: '100 900',
  variable: '--font-inter'
});
