import { cache, Suspense } from 'react';
import { getMetadata } from '@/utils/helper-server';
import { serverFetchJSON } from '@/utils/server-fetch';
import ProductPageWrapper from './_components/product-page-wrapper';

const DEFAULT_TITLE = 'Nguyên Liệu Pha Chế LerMao | Nguồn Hàng Giá Tốt';
const DEFAULT_DESCRIPTION =
  'Bạn đang tìm nguyên liệu pha chế chất lượng? Gấu LerMao là nguồn hàng uy tín, chuyên cung cấp: Topping xu hướng, mứt trái cây, hạt nổ, bột pha chế... Nguồn ổn định, giá cạnh tranh. Khám phá ngay!';

// cache(): generateMetadata và page dùng chung 1 lần gọi. Lỗi API -> null, trang dùng nội dung mặc định.
const getRootCategory = cache(async () => {
  try {
    const res = await serverFetchJSON('/api/category/client/list');
    return res?.root || null;
  } catch {
    return null;
  }
});

export async function generateMetadata() {
  const root = await getRootCategory();

  return getMetadata({
    title: root?.title_meta || root?.name || DEFAULT_TITLE,
    description: root?.description || DEFAULT_DESCRIPTION,
    path: '/nguyen-lieu-pha-che'
  });
}

const Product = async () => {
  const root = await getRootCategory();

  return (
    <Suspense>
      <ProductPageWrapper categorySlug={[]} category={root} rootCategory={root} />
    </Suspense>
  );
};

export default Product;
