// Trang tổng /cam-nang-pha-che: mỗi danh mục 1 section (vài bài mới nhất + "Xem tất cả" -> trang danh mục),
// cuối trang là "Công thức khác" cho bài chưa có danh mục. Dữ liệu do page.js lấy sẵn ở server.
'use client';

import { ArticleCard } from '@/components/article-list-template';
import CategoryHtml from '@/components/category-html';
import TitleSpecial from '@/components/title-special';
import { IMG_ALT, PX_ALL } from '@/utils/const';
import { Box, Button, Flex, Grid, GridItem, Image, Input, Text } from '@chakra-ui/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const BASE_PATH = '/cam-nang-pha-che';
// Danh sách đầy đủ (tìm kiếm + phân trang) của trang tổng: page.js nhận ?view=all.
const ALL_RECIPES_HREF = `${BASE_PATH}?view=all`;

// Giao diện giống thanh tìm kiếm của ArticleListTemplate. Có từ khoá -> ?keyword=... (page.js chuyển sang danh sách
// đầy đủ đã lọc); để trống -> danh sách đầy đủ.
const RecipeSearchBar = () => {
  const router = useRouter();
  const [keyword, setKeyword] = useState('');

  const handleSearch = () => {
    const value = keyword.trim();
    router.push(value ? `${BASE_PATH}?keyword=${encodeURIComponent(value)}` : ALL_RECIPES_HREF);
  };

  return (
    <Flex align="center" mt="32px" gap="8px" maxW="600px" mx="auto" w="full">
      <Flex flex={1} pos="relative">
        <Input
          borderRadius={8}
          bgColor="#FFF"
          placeholder="Nhập từ khoá tìm kiếm..."
          borderColor="#C3C6C7"
          h="40px"
          color="text.1"
          pr={10}
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSearch();
          }}
        />
        <Image
          src="/images/search.png"
          w="24px"
          h="24px"
          pos="absolute"
          zIndex={10}
          top="8px"
          right="10px"
          alt={IMG_ALT}
          cursor="pointer"
          onClick={handleSearch}
        />
      </Flex>
      <Button
        bgColor="#00b7e9"
        color="#FFF"
        w="110px"
        h="40px"
        fontSize={16}
        borderRadius={8}
        fontWeight={700}
        _hover={{ opacity: 0.8 }}
        _active={{ opacity: 0.8 }}
        onClick={handleSearch}
      >
        Tìm kiếm
      </Button>
    </Flex>
  );
};

const RecipeSection = ({ title, href, articles }) => (
  <Box as="section">
    <Flex align="center" justify="space-between" gap="16px" mb="20px">
      <Text as="h2" fontSize={{ xs: 20, lg: 24 }} fontWeight={800} color="#1d2128">
        {title}
      </Text>
      <Link href={href}>
        <Button
          size="sm"
          flexShrink={0}
          bgColor="transparent"
          color="main.1"
          border="1px solid"
          borderColor="main.1"
          borderRadius={8}
          fontWeight={600}
          fontSize={14}
          _hover={{ bgColor: 'main.1', color: '#FFF' }}
          _active={{ bgColor: 'main.1', color: '#FFF' }}
          transition="all 0.2s"
        >
          Xem tất cả
        </Button>
      </Link>
    </Flex>

    <Grid templateColumns={{ xs: 'repeat(1, 1fr)', md: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap="24px">
      {articles.map((item) => (
        <GridItem key={item.id}>
          <ArticleCard item={item} basePath={BASE_PATH} />
        </GridItem>
      ))}
    </Grid>
  </Box>
);

const RecipeCategorySections = ({ title, topText, bottomContent, sections = [], uncategorized = [] }) => (
  <Flex direction="column" px={PX_ALL} pt="40px" pb="60px" zIndex={10} pos="relative">
    <TitleSpecial fontSize={{ xs: 28, lg: 30, '2xl': 32 }} textAlign="center">
      {title}
    </TitleSpecial>

    <CategoryHtml html={topText} mt="24px" p="16px" />

    <RecipeSearchBar />

    <Flex direction="column" gap={{ xs: '40px', lg: '56px' }} mt="40px">
      {sections.map((section) => (
        <RecipeSection
          key={section.id}
          title={section.name}
          href={`${BASE_PATH}/${section.slug}`}
          articles={section.articles}
        />
      ))}

      {uncategorized.length > 0 && (
        <RecipeSection title="Công Thức Khác" href={ALL_RECIPES_HREF} articles={uncategorized} />
      )}
    </Flex>

    <CategoryHtml html={bottomContent} mt="40px" p="20px" />
  </Flex>
);

export default RecipeCategorySections;
