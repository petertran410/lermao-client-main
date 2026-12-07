import { headers } from 'next/headers';
import { buildArticlePath } from '@/utils/helper-server';
import { serverFetch } from '@/utils/server-fetch';

const RECIPE_TYPE = 'CONG_THUC_PHA_CHE';
const RECIPE_PATH = '/cong-thuc-pha-che';
// Loại bài viết có trang chi tiết trên lermao: type (news.type) -> basePath của trang [slug] tương ứng.
const ARTICLE_SECTIONS = [
  { type: RECIPE_TYPE, path: RECIPE_PATH },
  { type: 'WORKSHOP', path: '/workshop-pha-che' },
  { type: 'NEWS', path: '/tin-tuc' }
];
// get-all trả cả htmlContent của từng bài -> lấy theo trang vừa phải thay vì 1 request khổng lồ.
const PAGE_SIZE = 100;

// Lỗi API -> null: sitemap vẫn trả các URL tĩnh, không bị 500.
const safeFetchJSON = async (path) => {
  try {
    const res = await serverFetch(path);
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
};

const toDate = (value) => {
  const date = value ? new Date(value) : new Date();
  return Number.isNaN(date.getTime()) ? new Date() : date;
};

// Danh mục công thức: API đã lọc site lermao + đang hiện (danh mục ẩn trả 404 nên không đưa vào).
const getRecipeCategoryUrls = async (domain) => {
  const res = await safeFetchJSON(`/api/news-category/client/list?type=${RECIPE_TYPE}`);
  const list = Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];

  return list
    .filter((category) => category?.slug)
    .map((category) => ({
      url: `${domain}${RECIPE_PATH}/${category.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6
    }));
};

const fetchNewsPage = (type, pageNumber) =>
  safeFetchJSON(`/api/news/client/get-all?type=${type}&pageSize=${PAGE_SIZE}&pageNumber=${pageNumber}`);

// Bài đang hiện của 1 loại, URL giống hệt link trên trang (buildArticlePath): công thức có danh mục -> /cong-thuc-pha-che/<danh-mục>/<bài>,
// còn lại -> {path}/<bài>. Trang 0 cho biết totalPages, các trang còn lại tải song song.
const getArticleUrls = async (domain, { type, path }) => {
  const first = await fetchNewsPage(type, 0);
  const totalPages = Number(first?.totalPages) || 0;
  const rest =
    totalPages > 1 ? await Promise.all(Array.from({ length: totalPages - 1 }, (_, i) => fetchNewsPage(type, i + 1))) : [];

  // Map theo url: bài mới đăng giữa các lần gọi làm lệch offset -> có thể trùng 1 bài ở 2 trang.
  const byUrl = new Map();
  for (const page of [first, ...rest]) {
    const content = Array.isArray(page?.content) ? page.content : [];
    for (const article of content) {
      if (!article?.title) continue;
      const url = `${domain}${buildArticlePath(path, article)}`;
      byUrl.set(url, {
        url,
        lastModified: toDate(article.updatedDate || article.createdDate),
        changeFrequency: 'monthly',
        priority: 0.5
      });
    }
  }
  return [...byUrl.values()];
};

export default async function sitemap() {
  const host = headers().get('host');
  const protocol = host.startsWith('localhost') ? 'http' : 'https';
  const domain = `${protocol}://${host}`;

  const staticUrls = [
    {
      url: domain,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1
    },
    {
      url: `${domain}/nguyen-lieu-pha-che`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9
    },
    {
      url: `${domain}/nguyen-lieu-pha-che/mut-pha-che-lermao`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8
    },
    {
      url: `${domain}/nguyen-lieu-pha-che/cac-loai-topping-tra-sua`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8
    },
    {
      url: `${domain}/nguyen-lieu-pha-che/cac-loai-topping-tra-sua/tran-chau-nau-nhanh`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7
    },
    {
      url: `${domain}/nguyen-lieu-pha-che/cac-loai-topping-tra-sua/thach-no-hat-no`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7
    },
    {
      url: `${domain}/nguyen-lieu-pha-che/bot-pha-che-lermao`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7
    },
    {
      url: `${domain}/nguyen-lieu-pha-che/siro-pha-che-lermao`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7
    },
    {
      url: `${domain}/cong-thuc-pha-che`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6
    },
    {
      url: `${domain}/workshop-pha-che`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6
    },
    {
      url: `${domain}/tin-tuc`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.6
    },
    {
      url: `${domain}/gioi-thieu`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6
    },
    {
      url: `${domain}/lien-he`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6
    }
  ];

  // Danh mục + bài của từng loại tải song song; 1 nguồn lỗi chỉ thiếu phần đó, không ảnh hưởng phần còn lại.
  const [recipeCategoryUrls, ...articleUrlGroups] = await Promise.all([
    getRecipeCategoryUrls(domain),
    ...ARTICLE_SECTIONS.map((section) => getArticleUrls(domain, section))
  ]);

  return [...staticUrls, ...recipeCategoryUrls, ...articleUrlGroups.flat()];
}
