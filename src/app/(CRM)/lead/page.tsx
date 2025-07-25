import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const LeadList = dynamic(
  () => import('@/component/pages/crm-selling/crm/lead/LeadList'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <LeadList />;
};

export default page;
