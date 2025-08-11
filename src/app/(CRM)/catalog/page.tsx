import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const CatalogList = dynamic(
  () => import('@/component/pages/crm-selling/crm/catalog/List'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <CatalogList />;
};

export default page;
