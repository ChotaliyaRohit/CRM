// src/app/(main)/crm/Lead_type/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const ItemSpecificationList = dynamic(
  () => import('@/component/pages/crm-selling/crm/ItemSpecification/List'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const ItemSpecificationPage = () => {
  return <ItemSpecificationList />;
};

export default ItemSpecificationPage;