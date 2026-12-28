// src/services/news-category.service.js
import { API } from '@/utils/API';
import { ARTICLE_ROOT_NAMES } from '@/utils/const';
import { useQuery } from '@tanstack/react-query';

const RECIPE_NEWS_TYPE = 'CONG_THUC_PHA_CHE';
// Cùng prefix với bài viết: trang [slug] tìm danh mục trước rồi mới tới bài viết.
const RECIPE_CATEGORY_BASE_PATH = '/cam-nang-pha-che';

// Dựng item cho dropdown "Công Thức" (1 cấp). API trả mảng trần đã lọc active + sắp xếp sẵn,
// nhưng vẫn chấp nhận wrapper { data } như /api/category/client/list.
// `children: []` bắt buộc: header đọc `category.children.length` không có optional chaining.
export const buildRecipeMenuItems = (res) => {
  const list = Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];

  const items = [];
  for (const cat of list) {
    if (!cat?.slug) continue;
    items.push({
      id: cat.id,
      name: cat.name,
      href: `${RECIPE_CATEGORY_BASE_PATH}/${cat.slug}`,
      children: []
    });
  }
  return items;
};

// Danh mục con trong dropdown của mục Cẩm Nang. API đã lọc theo site lermao (X-Site-Code) và is_active=true.
export const useQueryRecipeMenuCategories = () =>
  useQuery({
    queryKey: ['GET_RECIPE_MENU_CATEGORIES_CLIENT'],
    queryFn: async () => {
      const response = await API.request({
        url: '/api/news-category/client/list',
        params: { type: RECIPE_NEWS_TYPE }
      });
      return buildRecipeMenuItems(response);
    },
    staleTime: 10 * 60 * 1000
  });

// Tên các trang tổng bài viết sửa trong CMS, theo loại: { CONG_THUC_PHA_CHE, WORKSHOP, NEWS }.
// Đang tải / API lỗi / loại chưa có trong CMS -> tên mặc định. Header, footer, trang chủ dùng chung 1 lần gọi.
export const useArticleRootNames = () => {
  const { data } = useQuery({
    queryKey: ['GET_ARTICLE_ROOT_NAMES_CLIENT'],
    queryFn: () => API.request({ url: '/api/news-category/client/root-names' }),
    staleTime: 10 * 60 * 1000
  });
  return { ...ARTICLE_ROOT_NAMES, ...data };
};
