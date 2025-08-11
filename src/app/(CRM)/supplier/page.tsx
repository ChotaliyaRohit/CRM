import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const SupplierList = dynamic(
  () => import('@/component/pages/crm-selling/crm/supplier/List'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <SupplierList />;
};

export default page;
