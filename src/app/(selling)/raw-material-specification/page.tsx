'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const Component = dynamic(
  () => import('@/component/pages/crm-selling/selling/rawMaterialSpecification/List'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const Page = () => {
  return <Component />;
};

export default Page;