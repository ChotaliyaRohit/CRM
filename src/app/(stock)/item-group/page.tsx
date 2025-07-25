import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const ItemGroupListing = dynamic(
  () => import('@/component/pages/stockItem/itemGroup/ItemGroupListing'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <ItemGroupListing />;
};

export default page;
