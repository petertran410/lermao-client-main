/**
 * TOÀN BỘ CHỮ VÀ ĐƯỜNG DẪN CỦA TRANG GIỚI THIỆU.
 * Muốn sửa nội dung thì sửa ở file này, không cần đụng vào các component.
 *
 * Quy ước đường dẫn (href):
 *   '#rd'          → cuộn tới một phần trong chính trang này
 *   '/lien-he'     → sang trang khác của site
 */

/** Địa chỉ site thật. Dùng cho canonical, Open Graph và schema: luôn là địa chỉ đầy đủ. */
export const SITE_URL = 'https://www.lermao.com';
export const PAGE_PATH = '/gioi-thieu';
export const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

/**
 * TIÊU ĐỀ CHIA DÒNG
 * - Một chuỗi: tiêu đề một dòng. Một mảng: mỗi phần tử là một dòng hiển thị riêng.
 * - accent('...'): tô màu nhấn cho dòng đó. { text, href }: gắn link vào cả dòng.
 * - Dấu "|": chỗ được phép gập khi màn hình hẹp (điện thoại), trên máy tính không hiện.
 */
const accent = (text) => ({ text, accent: true });

export const seo = {
  title: 'Giới Thiệu LerMao – Nguyên Liệu & Giải Pháp Pha Chế',
  description:
    'Tìm hiểu Gấu LerMao: thương hiệu nguyên liệu pha chế, nghiên cứu xu hướng quốc tế, phát triển công thức, tư vấn menu và tối ưu vận hành cho quán.',
  // Ảnh hiện ra khi dán link trang lên Facebook, Zalo… (không hiện trên trang). Khổ ngang 1200 × 630.
  // Đổi ảnh: đặt TÊN FILE MỚI rồi sửa url, alt; giữ tên cũ thì Facebook, Zalo vẫn hiện ảnh cũ.
  ogImage: {
    url: `${SITE_URL}/assets/og-gioi-thieu-lermao.webp`,
    width: 1200,
    height: 630,
    alt: 'Logo Gấu LerMao bên các túi mứt đào vàng, siro đường đen, mứt chanh leo, mứt dâu tây và ly đồ uống trái cây, dòng chữ LerMao Nguyên Liệu Pha Chế Chất Lượng',
    type: 'image/webp'
  }
};

/**
 * Thương hiệu (chủ trang xác nhận 22/12/2026): tên là "LerMao", tên hay được gọi là "Gấu LerMao".
 * - name, alternateName, sameAs: dùng cho schema Brand.
 * - siteName: tên site hiện ở logo đầu trang, chân trang và og:site_name (giữ "Gấu LerMao" như lermao.com).
 * - sameAs: trang mạng xã hội chính thức của LerMao (chủ trang cung cấp). Thêm trang mới thì thêm địa chỉ đầy đủ vào danh sách.
 */
export const brand = {
  name: 'LerMao',
  alternateName: 'Gấu LerMao',
  siteName: 'Gấu LerMao',
  // Logo chính thức (chủ trang gửi 22/12/2026): chú gấu đội mũ đỏ, chữ LERMAO, nền trong suốt.
  // Dùng cho schema (logo của công ty và thương hiệu) và ô giữa sơ đồ Hệ sinh thái (orbit.coreLogo).
  // Đổi logo: thay file, sửa src và kích thước thật. Google cần ảnh tối thiểu 112 × 112px, nhìn rõ trên nền trắng.
  logo: { src: '/assets/logo-gau-lermao.webp', width: 1000, height: 1000 },
  sameAs: [
    'https://www.facebook.com/lermao.sanhannhugau',
    'https://www.youtube.com/@LerMao_Official',
    'https://www.tiktok.com/@lermao_sanhannhugau'
  ]
};

export const company = {
  legalName: 'Công ty TNHH Xuất Nhập Khẩu Hi Sweetie Việt Nam',
  taxId: '0110211839',
  phoneDisplay: '0973 123 230',
  phoneE164: '+84973123230',
  email: 'nguyenlieuphachelermao@gmail.com',
  // Mô tả công ty cho schema (không hiện trên trang). Viết theo đúng ý đoạn mở đầu trang, không thêm ý mới.
  description:
    'Công ty TNHH Xuất Nhập Khẩu Hi Sweetie Việt Nam phát triển LerMao (Gấu LerMao), thương hiệu nguyên liệu và giải pháp pha chế: khám phá xu hướng quốc tế, phát triển công thức và giúp chủ quán Việt Nam sáng tạo menu, vận hành hiệu quả.'
};

/**
 * Người sáng lập. Hiện dưới câu trích ở phần Câu chuyện: "— Lê Thị Hoàng Anh, CEO & Founder Công ty TNHH…"
 * (chức danh + tên công ty ở company.legalName), và ghi vào schema của công ty (founder).
 * href: đường dẫn trang tác giả trên lermao.com (chủ trang chốt 24/12/2026).
 *   Có href thì tên thành link (chữ đậm xanh thương hiệu, mở thẻ mới), schema thêm url.
 *   Để trống ('') thì tên là chữ thường, không có link.
 */
export const founder = {
  name: 'Lê Thị Hoàng Anh',
  jobTitle: 'CEO & Founder',
  href: '/tac-gia/le-thi-hoang-anh'
};

export const contactAction = { href: '/lien-he', label: 'Liên hệ tư vấn' };

export const breadcrumb = {
  home: { href: '/', label: 'Trang chủ' },
  current: 'Giới thiệu LerMao'
};

export const hero = {
  // Đây là H1 của trang. Viết thường, CSS tự in hoa khi hiển thị.
  eyebrow: 'Giới Thiệu LerMao',
  title: ['Gấu LerMao', accent('Đồng Hành | Kiến Tạo'), accent('Xu Hướng | Pha Chế')],
  // Chữ "LerMao" đầu đoạn là link về trang chủ lermao.com ('/' → https://www.lermao.com/).
  lead: [
    { text: 'LerMao', href: '/' },
    ' là thương hiệu nguyên liệu và giải pháp pha chế do Công ty TNHH Xuất Nhập Khẩu Hi Sweetie Việt Nam phát triển. Chúng tôi khám phá xu hướng quốc tế, phát triển công thức và giúp chủ quán Việt Nam sáng tạo menu, vận hành hiệu quả.'
  ],
  primaryAction: { href: '#solutions', label: 'Khám phá giải pháp →' },
  secondaryAction: { href: '#rd', label: 'Tìm hiểu năng lực BID' },
  // Đổi ảnh: sửa src, alt và kích thước thật của file (width, height).
  image: {
    src: '/assets/hero-lermao-tran-chau-bot-kem.webp',
    alt: 'Gấu LerMao cầm ly trà sữa, bên cạnh túi bột kem không sữa và các loại trân châu',
    fallback: 'Gấu LerMao',
    width: 1254,
    height: 1254
  }
};

/**
 * Dải con số ở cuối phần đầu trang.
 * "50+" và "40.000+" lấy đúng theo khối "Những con số ấn tượng" trên trang giới thiệu cũ (lermao.com/gioi-thieu, xem ngày 21/12/2026).
 * Cần xác nhận lại trước khi đăng: từ 1/7/2025 cả nước còn 34 tỉnh thành, nên "50+ tỉnh thành" là số theo địa giới cũ.
 */
export const stats = {
  /** Nhãn đọc cho trình đọc màn hình, không hiện trên trang. */
  label: 'LerMao qua các con số',
  // Nhãn viết hoa chữ cái đầu mỗi từ.
  items: [
    { value: '2023', label: 'Năm Ra Mắt Thương Hiệu' },
    { value: '50+', label: 'Tỉnh Thành Có Mặt' },
    { value: '40.000+', label: 'Đối Tác Đồng Hành' },
    { value: '99+', label: 'Sản Phẩm Nguyên Liệu Pha Chế' }
  ]
};

export const difference = {
  title: ['Không Chỉ Là | Nguyên Liệu', accent('Chúng Tôi Là | Giải Pháp | Của Bạn')],
  lead: 'Từ tinh thần khám phá toàn cầu đến những sản phẩm phù hợp với khẩu vị Việt Nam, LerMao giúp quán tạo khác biệt cho menu và vận hành đơn giản hơn.',
  cards: [
    {
      title: 'Bản Địa Hóa | Xu Hướng Quốc Tế',
      text: 'Khám phá và tuyển chọn xu hướng từ Trung Quốc, Đài Loan cùng các thị trường quốc tế; điều chỉnh để phù hợp với nhu cầu tại Việt Nam.'
    },
    {
      title: 'Hệ Sinh Thái | Nguyên Liệu Đa Dạng',
      text: 'Nhiều nhóm nguyên liệu có thể phối hợp linh hoạt, giúp quán giảm thời gian thử nghiệm và phát triển menu mới.'
    },
    {
      title: 'Đổi Mới Để | Tối Ưu Vận Hành',
      text: 'Giải pháp trân châu hai lớp nấu nhanh trong 1 phút giúp giảm thao tác chuẩn bị và thuận tiện hơn khi đào tạo nhân viên.'
    },
    {
      title: 'Chất Lượng Ổn Định',
      text: 'Chú trọng độ đồng nhất về hương vị, màu sắc và kết cấu để hỗ trợ quán chuẩn hóa từng ly đồ uống.'
    }
  ]
};

export const story = {
  // Đây là H2. Viết thường, CSS tự in hoa khi hiển thị.
  eyebrow: 'Câu Chuyện Thương Hiệu',
  title: ['Khởi Nguồn Từ | Bài Toán', 'Vận Hành | Của Chủ Quán'],
  lead: 'LerMao ra đời từ nhu cầu thực tế của chủ quán: nguyên liệu ngon, mức giá tương xứng chất lượng, nguồn cung ổn định và dễ sử dụng mỗi ngày. Với những quán muốn đổi mới, nguyên liệu còn là lợi thế tạo nên bản sắc menu.',
  pillars: [
    { title: ['Vận Hành', 'Hằng Ngày'], text: 'Ưu tiên sự thuận tiện, định lượng rõ ràng và chất lượng ổn định.' },
    {
      title: ['Sáng Tạo', 'Menu Mới'],
      text: 'Gợi mở hương vị mới và cách kết hợp nguyên liệu để quán chủ động đổi mới.'
    }
  ],
  // 2 dòng cùng cỡ chữ, tô gradient thương hiệu. Dòng 2 nhích sang phải một chút
  // cho chữ "Vận" thẳng hàng với "Nghiên" (CSS .quote .titleLine).
  // Câu của người sáng lập: tên và chức danh hiện ngay dưới, lấy từ `founder` ở trên.
  quote: ['“Nghiên Cứu Tận Tâm', 'Vận Hành Xứng Tầm.”'],
  image: {
    src: '/assets/brand-story-lermao-nghien-cuu.webp',
    alt: 'Gấu LerMao ghi chép công thức trong phòng nghiên cứu, bên các loại topping và cốc đong thủy tinh',
    fallback: 'Nghiên cứu tận tâm – Vận hành xứng tầm'
  }
};

/**
 * Hành trình: 5 cột mốc 2023 → 2027, nằm ngay sau phần Câu chuyện.
 * Thẻ: nhãn nhỏ "Cột Mốc LerMao" là H2, tiêu đề lớn là <p>, tiêu đề mỗi cột mốc là H3 (cùng kiểu phần Định hướng thương hiệu).
 * Mỗi tiêu đề cột mốc chia sẵn 2 dòng, mỗi đoạn mô tả dài khoảng 70 ký tự: giữ như vậy để 5 thẻ đều số dòng
 * (tiêu đề 2 dòng, mô tả 3 dòng trên máy tính). Viết dài hơn thì thẻ đó sẽ nhiều dòng hơn các thẻ còn lại.
 * Cột mốc cuối danh sách tự được làm nổi (hạt aqua, viền aqua, nhãn dạng viên tròn).
 */
export const journey = {
  // Đây là H2. Viết thường, CSS tự in hoa khi hiển thị.
  eyebrow: 'Cột Mốc LerMao',
  title: ['Hành Trình | Phát Triển', accent('Từ 2023 | Đến Nay')],
  milestones: [
    {
      tag: 'Khởi đầu',
      year: '2023',
      title: ['Ra Mắt', 'Thương Hiệu'],
      text: 'Triển khai thương hiệu Gấu LerMao cùng những mã hàng đông lạnh đầu tiên.',
      image: {
        src: '/assets/lermao-ra-mat-2023.webp',
        alt: 'Logo Gấu LerMao: chú gấu đội mũ đỏ, đeo kính, cầm bình lắc và muỗng, bên dưới là năm 2023',
        fallback: 'Gấu LerMao 2023'
      }
    },
    {
      tag: 'Nâng cấp',
      year: '2024',
      title: ['Nâng Cấp Kho', 'Đông Lạnh | Bắc – Nam'],
      text: 'Tăng khả năng cung ứng sản phẩm nhờ hệ thống vận hành kho tại hai miền.',
      image: {
        src: '/assets/kho-dong-lanh-lermao-bac-nam.webp',
        alt: 'Hình minh họa hai kho đông lạnh LerMao miền Bắc và miền Nam với kệ hàng bên trong và xe tải đông lạnh phía trước, dòng chữ Kho Đông Lạnh',
        fallback: 'Kho đông lạnh LerMao'
      }
    },
    {
      tag: 'Phát triển',
      year: '2025',
      // Năm ra mắt 2 danh mục mới. Không gắn link (theo yêu cầu, bỏ link ở "Mứt Pha Chế").
      title: ['Trân Châu Đông Lạnh', '& Mứt Pha Chế'],
      text: 'Phát triển hai danh mục nguyên liệu mới cho quán đồ uống.',
      image: {
        src: '/assets/topping-dong-lanh-lermao.webp',
        alt: 'Các túi topping đông lạnh LerMao: trân châu đào nhân phô mai, quất hồng bì, trân châu đen nấu nhanh, khoai môn nghiền, trân châu đường đen và trân châu socola nhân phô mai',
        fallback: 'Topping đông lạnh LerMao'
      }
    },
    {
      tag: 'Mở rộng',
      year: '2026',
      // Dòng "Trân Châu Nấu Nhanh" là link tới trang trân châu nấu nhanh (giữ link cũ của cột mốc này).
      title: [
        'Hơn 40 Vị Mứt | & 15 Mã',
        { text: 'Trân Châu | Nấu Nhanh', href: '/nguyen-lieu-pha-che/cac-loai-topping-tra-sua/tran-chau-nau-nhanh' }
      ],
      text: 'Hai danh mục tiếp tục mở rộng và được thị trường đón nhận tích cực.',
      image: {
        src: '/assets/mut-pha-che-lermao-40-vi.webp',
        alt: 'Túi mứt pha chế LerMao vị xoài, chanh leo, dưa lưới và hũ mứt quất hồng bì bên cạnh trái cây tươi, dòng chữ 40 Vị Mứt Pha Chế LerMao',
        fallback: 'Mứt pha chế LerMao'
      }
    },
    {
      // Mốc sắp tới, viết theo hướng "đẩy mạnh", không ghi là đã làm được.
      tag: 'Mục tiêu',
      year: '2027',
      title: ['Phát Triển | Toàn Diện', 'Hệ Sinh Thái | LerMao'],
      text: 'Đẩy mạnh đồng thời nguyên liệu, công thức, workshop và kết nối đối tác.',
      image: {
        src: '/assets/he-sinh-thai-lermao-2027.webp',
        alt: 'Logo Gấu LerMao ở giữa, xung quanh là kho đông lạnh, trân châu, mứt quất hồng bì và Gấu LerMao ghi chép công thức, dòng chữ Hệ Sinh Thái LerMao',
        fallback: 'Hệ sinh thái LerMao'
      }
    }
  ]
};

export const rd = {
  // Đây là H2. Viết thường, CSS tự in hoa khi hiển thị.
  eyebrow: 'Năng Lực BID',
  title: ['Quy Trình | Nghiên Cứu', '& Phát Triển'],
  /** Ghi chú nhỏ dạng nút, đặt bên dưới khung quy trình. */
  note: 'Đội ngũ BID kết nối xu hướng quốc tế với khẩu vị và điều kiện vận hành tại Việt Nam.',
  steps: [
    { title: ['Theo Dõi', 'Xu Hướng'], text: 'Khảo sát hương vị, nguyên liệu và nhu cầu trên thị trường đồ uống.' },
    { title: ['Tuyển Chọn &', 'Bản Địa Hóa'], text: 'Đánh giá sự phù hợp với khẩu vị Việt Nam và mô hình quán.' },
    { title: ['Thử Nghiệm', 'Công Thức'], text: 'Kiểm tra tỷ lệ phối vị, định lượng, giá vốn và thời gian chuẩn bị.' },
    { title: ['Chuẩn Hóa', 'Công Thức'], text: 'Hoàn thiện hướng dẫn dễ thực hiện, dễ đào tạo và ứng dụng chéo.' },
    { title: ['Ứng Dụng', 'Thực Tế'], text: 'Chia sẻ công thức qua workshop và tư vấn triển khai menu.' }
  ]
};

export const solutions = {
  eyebrow: 'LERMAO LÀM GÌ?',
  title: ['Giải Pháp | Từ Nguyên Liệu', 'Đến Menu | Chuẩn Quán'],
  intro:
    'Phục vụ chủ quán, chuỗi đồ uống và đối tác phân phối, từ nhu cầu kinh doanh hằng ngày đến phát triển món mới.',
  materials: {
    title: 'Nguyên Liệu | Pha Chế',
    text: 'Danh mục đa dạng cho trà trái cây, trà sữa, soda và các dòng đồ uống sáng tạo.',
    items: [
      {
        label: 'Mứt Trái Cây',
        // categoryId: id danh mục cha trong CMS, link lấy theo slug hiện tại (utils/material-links.js). href chỉ dùng khi API lỗi.
        categoryId: 1000073082,
        href: '/nguyen-lieu-pha-che/mut-trai-cay-lermao',
        text: 'Hương vị gần với trái cây thật, linh hoạt khi phối vị.'
      },
      {
        label: 'Topping Trà Sữa',
        categoryId: 1000073083,
        href: '/nguyen-lieu-pha-che/cac-loai-topping-tra-sua',
        // "Trân châu nấu nhanh" đã có ở phần Khác biệt và phần Dấu ấn, nên ở đây ghi dòng đông lạnh.
        text: 'Trân châu nấu siêu tốc, thạch nổ, topping đông lạnh và đóng lon.'
      },
      {
        label: 'Bột Pha Chế',
        categoryId: 1000073089,
        href: '/nguyen-lieu-pha-che/bot-pha-che-lermao',
        text: 'Ứng dụng trong tạo nền vị, kem và các kết cấu đồ uống.'
      },
      {
        label: 'Siro Pha Chế',
        text: 'Bổ sung hương vị, thuận tiện khi phát triển menu theo mùa.'
      }
    ],
    action: { href: '/nguyen-lieu-pha-che', label: 'Xem toàn bộ nguyên liệu →' }
  },
  research: {
    title: 'Nghiên Cứu | & Phát Triển',
    text: 'Chuyển hóa ý tưởng thị trường thành công thức dễ áp dụng, cân đối sẵn định lượng và giá vốn.'
  },
  menu: {
    title: 'Xây Dựng Menu | & Concept',
    text: 'Tư vấn nhóm vị, lựa chọn nguyên liệu và công thức phù hợp với mô hình kinh doanh.'
  },
  ops: {
    title: 'Tối Ưu Vận Hành',
    text: 'Hỗ trợ định lượng, giá vốn nguyên liệu, thao tác và khả năng ứng dụng chéo giữa các món.'
  }
};

export const evidence = {
  // Đây là H2. Viết thường, CSS tự in hoa khi hiển thị. Tiêu đề lớn bên dưới là <p>.
  eyebrow: 'Dấu Ấn LerMao',
  title: ['Từ Nghiên Cứu', 'Đến Ứng Dụng | Thực Tế'],
  /**
   * Khu 7 ảnh thật, nằm dưới 3 thẻ (bố cục trong EvidenceGallery.js). Ảnh chỉ để xem, không bấm được.
   * - team: ảnh chụp tập thể, đứng đầu. Ảnh 1 rộng hết hàng, ảnh 2 và 3 chia đôi hàng thứ hai, cao bằng nhau.
   *   Ảnh 2 và 3 đã cắt sẵn khung 2:1 (bỏ bớt trần, sàn và logo chìm ở góc) để người chiếm gần hết khung.
   *   Ảnh 1 hiện to nhất trang: thay ảnh thì dùng file gốc rộng từ 4000px, chưa gửi qua Zalo (xem README).
   * - moments: 2 ảnh khách hàng (hội trường, nếm thử) rồi 2 ảnh trưng bày (bàn mứt, standee).
   *   Ảnh hội trường nằm trên, ảnh nếm thử và bàn mứt chia đôi bên dưới, standee (ảnh đứng) nằm dọc bên phải.
   *   Standee đã cắt sẵn mép trái (bỏ logo chìm bị lẹm). Trên điện thoại, nếm thử và bàn mứt được cắt bớt mép cho vừa khung.
   * width / height là kích thước file ảnh. Đổi ảnh thì sửa luôn width / height.
   * Chú thích và mô tả ảnh chỉ ghi điều thấy được trong ảnh.
   */
  gallery: {
    team: [
      {
        src: '/assets/workshop-chuyen-tap-the-lermao-v3.webp',
        width: 2400,
        height: 1026,
        alt: 'Ảnh chụp tập thể tại Workshop Chuyển, mọi người cùng giơ nắm tay, phía sau là băng rôn Workshop Chuyển và standee đồ uống LerMao'
      },
      {
        src: '/assets/workshop-chuyen-tap-the-san-khau-1.webp',
        width: 1740,
        height: 870,
        alt: 'Ảnh chụp tập thể trên sân khấu Workshop Chuyển, mọi người cùng giơ ngón tay chỉ lên, phông nền có tên Công ty TNHH Xuất Nhập Khẩu Hi Sweetie Việt Nam và logo LerMao'
      },
      {
        src: '/assets/workshop-chuyen-tap-the-san-khau-2.webp',
        width: 1940,
        height: 970,
        alt: 'Ảnh chụp tập thể trên sân khấu Workshop Chuyển, mọi người cùng giơ nắm tay, phía sau là phông nền chữ Chuyển'
      }
    ],
    moments: [
      {
        src: '/assets/workshop-lermao-hoi-truong-v2.webp',
        width: 2000,
        height: 1083,
        alt: 'Hội trường workshop của LerMao, người tham dự ngồi kín các hàng ghế bọc vải trắng'
      },
      {
        src: '/assets/workshop-lermao-nem-thu-do-uong-v2.webp',
        width: 1508,
        height: 1043,
        alt: 'Người tham dự nếm thử đồ uống bên bàn trưng bày, có poster đồ uống LerMao như Kỳ Lan Xoài Vàng, Hồng Bì Mơ Muối và các túi nguyên liệu'
      },
      {
        src: '/assets/workshop-lermao-ban-mut-siro.webp',
        width: 1000,
        height: 667,
        alt: 'Bàn trưng bày các ly mứt và siro LerMao, mỗi ly kèm bảng tên sản phẩm như Mứt Đào Vàng, Mứt Mận, Mứt Nhãn, Mứt Quýt, Siro Nho Xanh'
      },
      {
        src: '/assets/workshop-lermao-standee-huong-vi-moi.webp',
        width: 825,
        height: 1500,
        alt: 'Standee LerMao với dòng chữ Một Khu Vườn Nhỏ Vạn Hương Vị Mới, giới thiệu các món như Ổi Hồng Sakura, Trà Vải Hoa Hồng, Mơ Gừng, Quýt Quế Hoa'
      }
    ],
    // Tiêu đề nằm trên khu ảnh: 2 dòng, viết hoa chữ đầu mỗi từ, không chấm cuối, căn giữa, có 2 vạch màu hai bên.
    // Chữ to, tô gradient xanh thương hiệu giống câu trích dẫn "Nghiên Cứu Tận Tâm…" ở phần Câu chuyện.
    // Dấu "|": chỗ được phép gập thêm nếu màn hình quá hẹp (thường không cần, xem README).
    caption: ['Hình Ảnh Thực Tế | Đội Ngũ LerMao', 'Và Khách Hàng | Tại WorkShop']
  },
  cards: [
    {
      // Tiêu đề thẻ nằm trên 1 hàng; dấu "|" chỉ là chỗ được gập khi màn hình quá hẹp.
      title: 'Trân Châu | Nấu Nhanh',
      // 3 mô tả bên dưới được canh độ dài cho vừa 3 dòng trên màn hình máy tính (từ khoảng 1180px),
      // tính cả việc từ ghép không bị ngắt đôi (xem cum-tu-giu-lien.js). Sửa chữ thì giữ độ dài gần như cũ.
      text: 'Rút ngắn thời gian nấu, giúp quán linh hoạt chuẩn bị topping trong giờ cao điểm và hạn chế hao hụt nguyên liệu cuối ngày.'
    },
    {
      title: 'Quất Hồng Bì | Không Hạt',
      text: 'Giữ trọn vị mọng nước và hương thơm đặc trưng của hồng bì, không cần bỏ hạt, giúp quầy pha làm trà trái cây nhanh hơn.'
    },
    {
      title: 'WorkShop Chuyển',
      text: 'Kết nối chủ quán với đội ngũ BID, trực tiếp thử nếm nguyên liệu, tự tay phối vị và thử nghiệm ý tưởng menu mới cho quán.'
    }
  ]
  // 3 thẻ không còn link bên dưới (đã bỏ theo yêu cầu chủ trang, 21/12/2026).
};

/**
 * Sự kiện đã tham gia: chỉ có tiêu đề ở đây. Các thẻ lấy từ bài viết trong CMS (utils/intro-events.js):
 * ô lớn là bài được ghim nổi bật (loại nào cũng được), bên cạnh là 3 bài Tin tức mới nhất, trừ bài ghim.
 */
export const events = {
  // Nhãn nhỏ là <p> (viết thường, CSS tự in hoa khi hiển thị). Tiêu đề lớn bên dưới là H2, tên sự kiện là H3.
  eyebrow: 'Sự Kiện Đã Tham Gia',
  title: ['Gặp Gỡ Chủ Quán', 'Tại Sự Kiện | Ngành F&B']
};

export const ecosystem = {
  // Đây là H2. Viết thường, CSS tự in hoa khi hiển thị (trước viết sẵn in hoa "HỆ SINH THÁI LERMAO").
  eyebrow: 'Hệ Sinh Thái LerMao',
  title: ['Kết Nối | Sản Phẩm', 'Kiến Thức', 'Và Thị Trường'],
  lead: 'Kết nối sản phẩm, kiến thức pha chế và nguồn lực đối tác để hỗ trợ từng mô hình kinh doanh.',
  items: [
    {
      title: 'Workshop Pha Chế | Dành Cho Chủ Quán',
      href: '/workshop-pha-che',
      text: 'Không gian trải nghiệm, thử sản phẩm và trao đổi trực tiếp cùng đội ngũ BID.'
    },
    {
      title: 'OEM / ODM',
      text: 'Hợp tác phát triển sản phẩm theo nhu cầu của đối tác và thị trường.'
    },
    {
      title: 'Kết Nối Đối Tác | & Nguồn Hàng Quốc Tế',
      text: 'Mở rộng khả năng tiếp cận xu hướng và nguồn cung phục vụ ngành pha chế.'
    },
    {
      title: 'Cẩm Nang | & Xu Hướng Đồ Uống',
      href: '/cam-nang-pha-che',
      text: 'Chia sẻ kiến thức và công thức để chủ quán áp dụng vào menu.'
    }
  ],
  orbit: {
    label:
      'Sơ đồ hệ sinh thái LerMao: logo Gấu LerMao ở giữa, xung quanh là Workshop “CHUYỂN”, OEM / ODM, xu hướng ngành và đối tác quốc tế',
    // Logo ở vòng tròn giữa sơ đồ (thay cho chữ "GẤU LERMAO" trước đây). Ảnh nền trong suốt.
    // Ảnh lỗi thì vòng tròn hiện chữ "Gấu LerMao".
    coreLogo: {
      src: brand.logo.src,
      alt: 'Logo Gấu LerMao: chú gấu đội mũ đỏ, đeo kính, cầm bình lắc và muỗng, bên dưới là chữ LERMAO màu đỏ',
      fallback: 'Gấu LerMao'
    },
    // Mỗi phần tử là các dòng chữ trong một ô, theo thứ tự: trên, phải, dưới, trái.
    nodes: [['WORKSHOP', '“CHUYỂN”'], ['OEM / ODM'], ['XU HƯỚNG', 'NGÀNH'], ['ĐỐI TÁC', 'QUỐC TẾ']]
  }
};

export const mission = {
  // Đây là H2. Viết thường, CSS tự in hoa khi hiển thị.
  eyebrow: 'Định Hướng Thương Hiệu',
  title: ['Tầm Nhìn, | Sứ Mệnh', accent('Và Giá Trị | Cốt Lõi')],
  // Thứ tự thẻ theo đúng tiêu đề: Tầm Nhìn → Sứ Mệnh → Giá Trị Cốt Lõi.
  // 3 đoạn chữ được canh độ dài cho cùng 3 dòng trên máy tính (từ khoảng 1140px), cùng 4 dòng ở 981–1060px,
  // tính cả việc từ ghép không bị ngắt đôi (xem cum-tu-giu-lien.js).
  // Sửa chữ thì nên giữ độ dài gần như cũ (khoảng 106–111 ký tự).
  cards: [
    {
      title: 'Tầm Nhìn',
      text: 'Trở thành thương hiệu nguyên liệu và giải pháp pha chế tin cậy tại Việt Nam, mang tinh thần khám phá toàn cầu.',
      // Ảnh 3 thẻ: khổ đứng 1103 × 1426, gấu cùng cỡ, mép trên mũ gấu cùng nằm ở 282px (19,8% chiều cao ảnh).
      // Vị trí cắt ảnh chỉnh ở .missionImg trong file CSS.
      // Đổi nội dung ảnh thì đặt tên file mới (vd -v3): Next.js giữ ảnh cũ trong bộ đệm theo tên file.
      image: {
        src: '/assets/tam-nhin-lermao-v2.webp',
        alt: 'Gấu LerMao giới thiệu quả địa cầu có các điểm định vị, bên cạnh chiếc cúp vàng và máy bay'
      }
    },
    {
      title: 'Sứ Mệnh',
      text: 'Nghiên cứu công thức dễ áp dụng, giúp chủ quán tạo menu khác biệt, vận hành hiệu quả và phát triển bền vững.',
      image: {
        src: '/assets/su-menh-lermao-v2.webp',
        alt: 'Gấu LerMao rót thử đồ uống mới bên máy xay, trân châu và các lọ trái cây'
      }
    },
    {
      title: 'Giá Trị Cốt Lõi',
      // 3 ý theo 3 biểu tượng trong ảnh: bóng đèn → khám phá xu hướng, bắt tay → đồng hành, khiên → chất lượng.
      text: 'Khám phá xu hướng để tìm ý tưởng mới, đồng hành từng bước cùng chủ quán và chú trọng chất lượng đồng nhất.',
      image: {
        src: '/assets/gia-tri-cot-loi-lermao-v2.webp',
        alt: 'Gấu LerMao cầm khiên dấu tích bên biểu tượng bóng đèn ý tưởng, cái bắt tay và ly trà trái cây'
      }
    }
  ]
};

export const cta = {
  eyebrow: 'BẮT ĐẦU HÀNH TRÌNH CÙNG GẤU LERMAO',
  title: ['Cùng LerMao', 'Phát Triển Menu | Của Bạn'],
  text: 'Khám phá nguyên liệu, công thức và kết nối đội ngũ tư vấn để tìm giải pháp phù hợp với quán của bạn, từ ý tưởng món mới đến cách triển khai menu hằng ngày.',
  primaryAction: contactAction,
  secondaryAction: { href: '/cam-nang-pha-che/kien-thuc-nguyen-lieu', label: 'Kiến thức nguyên liệu' }
};
