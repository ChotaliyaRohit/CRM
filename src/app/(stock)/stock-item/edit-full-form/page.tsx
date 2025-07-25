import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const EditFullForm = dynamic(
  () => import('@/component/pages/stockItem/stockItemList/editFullForm/EditFullForm'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <EditFullForm />;
};

export default page;
