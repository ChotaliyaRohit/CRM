// src/app/(main)/crm/Lead_type/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const SpecificationCategoryAdd = dynamic(
  () => import('@/component/pages/crm-selling/crm/specificationCategory/DynamicPage'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const Page = () => {
  return <SpecificationCategoryAdd params={{ id: null }}/>;
};

export default Page;