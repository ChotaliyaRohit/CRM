import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const StockItemList = dynamic(
  () => import('@/component/pages/crm-selling/crm/stock-item/StockItemList'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <StockItemList />;
};

export default page;
