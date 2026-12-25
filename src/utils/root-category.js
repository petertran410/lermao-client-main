// Danh mục gốc "Nguyên Liệu Pha Chế" (trang /nguyen-lieu-pha-che), sửa trong CMS.
// API /api/category/client/list trả gốc ở field `root`, tách khỏi `data`; chưa có / đang ẩn / lỗi -> nội dung mặc định.
export const ROOT_CATEGORY_NAME = 'Nguyên Liệu Pha Chế';

export const getRootCategoryName = (root) => root?.name || ROOT_CATEGORY_NAME;
