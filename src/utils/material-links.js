// Link các nhóm nguyên liệu ở trang /gioi-thieu. Chỉ gọi phía server (getStaticProps).
import { serverFetchJSON } from './server-fetch';

const PRODUCT_BASE_PATH = '/nguyen-lieu-pha-che';

// { [id danh mục cha]: link } theo slug hiện tại trong CMS. API chỉ trả danh mục đang hiện nên danh mục ẩn sẽ không có link.
// API lỗi -> null, trang dùng href có sẵn trong content.js.
export const getMaterialLinks = async () => {
  try {
    const { data } = await serverFetchJSON('/api/category/client/list');
    if (!Array.isArray(data)) return null;

    return Object.fromEntries(
      data
        .filter((category) => category?.slug && category.parent_id == null)
        .map((category) => [category.id, `${PRODUCT_BASE_PATH}/${category.slug}`])
    );
  } catch {
    return null;
  }
};
