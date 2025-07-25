import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const OpportunityList = dynamic(
  () => import('@/component/pages/crm-selling/crm/opportunity/OpportunityList'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <OpportunityList />;
};

export default page;
