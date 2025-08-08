// src/app/(main)/crm/Lead_type/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const SpecificationCategoryList = dynamic(
  () => import('@/component/pages/crm-selling/crm/specificationCategory/List'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const SpecificationCategoryPage = () => {
  return <SpecificationCategoryList />;
};

export default SpecificationCategoryPage;