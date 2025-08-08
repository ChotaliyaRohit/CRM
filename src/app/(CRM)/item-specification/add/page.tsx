// src/app/(main)/crm/Lead_type/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const ItemSpecificationAdd = dynamic(
  () => import('@/component/pages/crm-selling/crm/ItemSpecification/DynamicPage'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const Page = () => {
  return <ItemSpecificationAdd params={{ id: null }}/>;
};

export default Page;