import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const UomListing = dynamic(
  () => import('@/component/pages/uom/uomListing/UomListing'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <UomListing />;
};

export default page;
