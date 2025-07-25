import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const NewAddUFC = dynamic(
  () => import('@/component/pages/uom/uomConversionFactorListing/addUFC/AddUFC'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <NewAddUFC />;
};

export default page;
