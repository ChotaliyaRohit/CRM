import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const AddUom = dynamic(
  () => import('@/component/pages/uom/uomListing/addUom/AddUom'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <AddUom />;
};

export default page;
