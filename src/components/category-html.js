import { Box } from '@chakra-ui/react';

// Editor để trống vẫn lưu "<p></p>" / "<p><br></p>": coi như không có nội dung để không hiện khung rỗng.
const hasHtmlContent = (html) =>
  typeof html === 'string' &&
  (/<(img|iframe|video|table)\b/i.test(html) || html.replace(/<[^>]*>|&nbsp;/g, '').trim() !== '');

// Nội dung HTML soạn trong CMS (Top Text / Bottom Content của danh mục)
const CategoryHtml = ({ html, ...boxProps }) =>
  hasHtmlContent(html) ? (
    <Box
      className="html-content"
      w="full"
      bg="#F8F9FA"
      borderRadius="8px"
      lineHeight="1.6"
      overflowX="auto"
      dangerouslySetInnerHTML={{ __html: html }}
      {...boxProps}
    />
  ) : null;

export default CategoryHtml;
