// Dùng chung cho trang bài viết công thức: URL phẳng /cam-nang-pha-che/[slug] và URL lồng /cam-nang-pha-che/[slug]/[articleSlug].
// Folder bắt đầu bằng "_" nên Next không coi là route.
import { cache } from 'react';
import { RECIPE_ROOT_NAME } from '@/utils/const';
import { META_DESCRIPTION, META_URL } from '@/utils/helper-server';
import { serverFetch } from '@/utils/server-fetch';

export const NEWS_TYPE = 'CONG_THUC_PHA_CHE';
export const BASE_PATH = '/cam-nang-pha-che';
export const ARTICLE_FALLBACK_METADATA = { title: 'Cẩm Nang Pha Chế | Gấu Lermao', description: META_DESCRIPTION };

// Danh mục gốc = nội dung trang tổng, sửa trong CMS. Chưa tạo / API lỗi -> null, trang dùng nội dung mặc định.
export const getRecipeRoot = cache(async () => {
  try {
    const res = await serverFetch(`/api/news-category/client/root?type=${NEWS_TYPE}`);
    return res.ok ? (await res.json())?.root || null : null;
  } catch {
    return null;
  }
});

export const getRecipeRootName = async () => (await getRecipeRoot())?.name || RECIPE_ROOT_NAME;

// cache(): generateMetadata và page dùng chung 1 lần gọi trong cùng request (fetch no-store không tự dedupe).
// Không có bài -> null. Lỗi khác throw để từng trang tự quyết, không trả 404 nhầm khi API chập chờn.
export const getArticle = cache(async (slug) => {
  const idRes = await serverFetch(
    `/api/news/client/find-id-by-slug?slug=${encodeURIComponent(slug)}&type=${NEWS_TYPE}`
  );
  if (idRes.status === 404) return null;
  if (!idRes.ok) throw new Error(`API find-id-by-slug returned ${idRes.status}`);

  const { id } = (await idRes.json()) || {};
  if (!id) return null;

  const res = await serverFetch(`/api/news/client/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API news detail returned ${res.status}`);
  return res.json();
});

// Metadata bài viết (giữ nguyên nội dung cũ của trang [slug]); canonical theo URL chuẩn của bài.
export const buildArticleMetadata = (data, path) => {
  const { title: titleData, imagesUrl, description, titleMeta } = data || {};
  const imageUrl = imagesUrl?.[0]?.replace('http://', 'https://') || '/images/preview.png';
  const title = titleMeta || `${titleData}`;
  const canonicalUrl = `${META_URL}${path}`;

  return {
    title,
    description: description || META_DESCRIPTION,
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title,
      description: description || META_DESCRIPTION,
      url: canonicalUrl,
      images: [{ url: imageUrl, width: 800, height: 600, alt: titleData }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: description || META_DESCRIPTION,
      images: [imageUrl]
    }
  };
};
