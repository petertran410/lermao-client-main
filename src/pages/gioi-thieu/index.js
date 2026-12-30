import Breadcrumb from '@/components/gioi-thieu/_components/Breadcrumb';
import Cta from '@/components/gioi-thieu/_components/Cta';
import Difference from '@/components/gioi-thieu/_components/Difference';
import Ecosystem from '@/components/gioi-thieu/_components/Ecosystem';
import Events from '@/components/gioi-thieu/_components/Events';
import Evidence from '@/components/gioi-thieu/_components/Evidence';
import FlyIn from '@/components/gioi-thieu/_components/FlyIn';
import Hero from '@/components/gioi-thieu/_components/Hero';
import InPageScroll from '@/components/gioi-thieu/_components/InPageScroll';
import Journey from '@/components/gioi-thieu/_components/Journey';
import Mission from '@/components/gioi-thieu/_components/Mission';
import PauseOffscreen from '@/components/gioi-thieu/_components/PauseOffscreen';
import RdProcess from '@/components/gioi-thieu/_components/RdProcess';
import Solutions from '@/components/gioi-thieu/_components/Solutions';
import Story from '@/components/gioi-thieu/_components/Story';
import { NEW_TAB_NOTE_ID } from '@/components/gioi-thieu/_components/SiteLink';
import { cx } from '@/components/gioi-thieu/_components/cx';
import { interLatin, interVietnamese } from '@/components/gioi-thieu/_fonts/inter';
import { PAGE_URL, SITE_URL, brand, breadcrumb, company, founder, hero, seo } from '@/components/gioi-thieu/content';
import styles from '@/components/gioi-thieu/gioi-thieu.module.css';
import { getMaterialLinks } from '@/utils/material-links';
import { getIntroEvents } from '@/utils/intro-events';
import Head from 'next/head';

const REVALIDATE_SECONDS = 60;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: seo.title,
      description: seo.description,
      inLanguage: 'vi-VN',
      // Trang nói về thương hiệu LerMao (about); nhân vật chính được mô tả là công ty sở hữu thương hiệu (mainEntity).
      about: { '@id': `${SITE_URL}/#brand` },
      mainEntity: { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: `${SITE_URL}${hero.image.src}`,
        width: hero.image.width,
        height: hero.image.height
      }
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: company.legalName,
      url: `${SITE_URL}/`,
      // Logo LerMao: Google có thể dùng logo này cho công ty trên kết quả tìm kiếm. Thương hiệu (Brand) trỏ về cùng ảnh qua @id.
      logo: {
        '@type': 'ImageObject',
        '@id': `${SITE_URL}/#logo`,
        url: `${SITE_URL}${brand.logo.src}`,
        contentUrl: `${SITE_URL}${brand.logo.src}`,
        width: brand.logo.width,
        height: brand.logo.height,
        caption: brand.name
      },
      description: company.description,
      taxID: company.taxId,
      brand: { '@id': `${SITE_URL}/#brand` },
      telephone: company.phoneE164,
      email: company.email,
      // Cách liên hệ chăm sóc khách hàng: cùng số điện thoại, email hiện ở chân trang.
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: company.phoneE164,
        email: company.email,
        areaServed: 'VN',
        availableLanguage: 'vi'
      },
      // Người sáng lập (cùng người ghi dưới câu trích phần Câu chuyện). Google không dùng mục này để hiện
      // gì thêm trên kết quả tìm kiếm; nó giúp máy hiểu người này gắn với công ty. Có trang tác giả thì thêm url.
      founder: {
        '@type': 'Person',
        name: founder.name,
        jobTitle: founder.jobTitle,
        ...(founder.href && { url: `${SITE_URL}${founder.href}` })
      }
    },
    {
      '@type': 'Brand',
      '@id': `${SITE_URL}/#brand`,
      name: brand.name,
      alternateName: brand.alternateName,
      url: `${SITE_URL}/`,
      logo: { '@id': `${SITE_URL}/#logo` },
      // Trang mạng xã hội chính thức của LerMao (Facebook, YouTube, TikTok): đây là trang của thương hiệu,
      // nên gắn vào Brand, không gắn vào công ty.
      sameAs: brand.sameAs
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: breadcrumb.home.label, item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: breadcrumb.current, item: PAGE_URL }
      ]
    }
  ]
};

const IntroPage = ({ events, materialLinks }) => {
  return (
    <div className={cx(interVietnamese.variable, interLatin.variable, styles.page)}>
      <Head>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:site_name" content={brand.siteName} />
        <meta property="og:locale" content="vi_VN" />
        <meta property="og:image" content={seo.ogImage.url} />
        <meta property="og:image:type" content={seo.ogImage.type} />
        <meta property="og:image:width" content={String(seo.ogImage.width)} />
        <meta property="og:image:height" content={String(seo.ogImage.height)} />
        <meta property="og:image:alt" content={seo.ogImage.alt} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content={seo.ogImage.url} />
      </Head>

      <script
        type="application/ld+json"
        // Thay "<" để chuỗi JSON không thể vô tình đóng thẻ <script>.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* globals.css đặt overflow-x: hidden cho cả html và body làm hiệu ứng khi cuộn không chạy.
          Trả body về bình thường, chỉ trong lúc ở trang này; html vẫn chặn kéo ngang. Đừng xóa. */}
      <style>{'html body{overflow-x:visible}'}</style>

      <InPageScroll />
      <FlyIn />
      <PauseOffscreen />
      {/* Trình đọc màn hình đọc kèm các link mở thẻ mới (SiteLink newTab). Không hiện trên trang. */}
      <span id={NEW_TAB_NOTE_ID} hidden>
        Mở trong thẻ mới
      </span>

      <main id="top">
        <Breadcrumb />
        <Hero />
        <Difference />
        <Story />
        <Journey />
        <RdProcess />
        <Evidence />
        <Events data={events} />
        <Solutions materialLinks={materialLinks} />
        <Ecosystem />
        <Mission />
        <Cta />
      </main>
    </div>
  );
};

export async function getStaticProps() {
  const [events, materialLinks] = await Promise.all([
    getIntroEvents().catch((error) => {
      // Lúc build và chạy dev: ẩn phần Sự kiện, không làm hỏng trang.
      // Lúc cập nhật lại trên production: ném lỗi để Next giữ bản tốt gần nhất.
      const isBuild = process.env.NEXT_PHASE === 'phase-production-build';
      if (isBuild || process.env.NODE_ENV === 'development') return null;
      throw error;
    }),
    getMaterialLinks()
  ]);

  return { props: { events, materialLinks }, revalidate: REVALIDATE_SECONDS };
}

export default IntroPage;
