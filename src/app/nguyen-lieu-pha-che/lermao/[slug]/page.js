import { API } from '@/utils/API';
import { META_DESCRIPTION, META_URL } from '@/utils/helper-server';
import { pickProductCard, pickProductDetail } from '@/utils/product-fields';
import { ROOT_CATEGORY_NAME, getRootCategoryName } from '@/utils/root-category';
import { serverFetchJSON } from '@/utils/server-fetch';
import { redirect } from 'next/navigation';
import ProductDetailClient from './_components/product-detail-client';

export const revalidate = 0;

export async function generateMetadata({ params }) {
  const { slug } = params;

  let data = {};
  try {
    data = await serverFetchJSON(`/api/product/client/find-by-slug/${slug}`);
  } catch (e) {
    data = {};
  }

  const { title: titleData, imagesUrl, title_meta, general_description } = data || {};
  const imageUrl = imagesUrl?.[0]?.replace('http://', 'https://') || '/images/preview.png';
  const title = title_meta || titleData || 'Nguyên liệu pha chế | Gấu Lermao';
  const description = general_description || META_DESCRIPTION;
  const canonicalUrl = `${META_URL}/nguyen-lieu-pha-che/lermao/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      images: [{ url: imageUrl, width: 800, height: 600, alt: title }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl]
    }
  };
}

const ProductDetail = async ({ params }) => {
  const { slug } = params;

  let productDetail;
  try {
    productDetail = await API.request({ url: `/api/product/client/find-by-slug/${slug}` });
  } catch (e) {
    productDetail = null;
  }

  if (!productDetail) {
    redirect('/nguyen-lieu-pha-che');
  }

  let relatedProducts = [];
  try {
    if (productDetail.categoryId) {
      const res = await API.request({
        url: '/api/product/client/get-all',
        params: {
          pageSize: 8,
          pageNumber: 0,
          categoryId: productDetail.categoryId,
          excludeProductId: productDetail.id,
          randomize: 'true'
        }
      });
      relatedProducts = res?.content || [];
    }
  } catch (e) {
    relatedProducts = [];
  }

  // Tên danh mục gốc cho breadcrumb. Lỗi API -> tên mặc định.
  const rootCategoryName = await serverFetchJSON('/api/category/client/list')
    .then((res) => getRootCategoryName(res?.root))
    .catch(() => ROOT_CATEGORY_NAME);

  return (
    <ProductDetailClient
      rootCategoryName={rootCategoryName}
      productDetail={pickProductDetail(productDetail)}
      relatedProducts={relatedProducts.map(pickProductCard)}
    />
  );
};

export default ProductDetail;
