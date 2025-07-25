// src/app/(main)/crm/campaign/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const NewsLetterList = dynamic(
  () => import('@/component/pages/crm-selling/crm/newsLetter/NewsLetterList'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const Page = () => {
  return <NewsLetterList />;
};

export default Page;