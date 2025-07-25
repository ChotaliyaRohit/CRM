import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const AddItemGroup = dynamic(
  () => import('@/component/pages/stockItem/addItemGroup/AddItemGroup'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <AddItemGroup />;
};

export default page;
