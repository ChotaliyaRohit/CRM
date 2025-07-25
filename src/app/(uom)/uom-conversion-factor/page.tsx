import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const UomConversionFactorListing = dynamic(
  () => import('@/component/pages/uom/uomConversionFactorListing/UomConversionFactorListing'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <UomConversionFactorListing />;
};

export default page;
