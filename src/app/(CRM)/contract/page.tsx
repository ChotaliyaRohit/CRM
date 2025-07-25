// src/app/crm/contract/page.tsx
import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const ContractList = dynamic(
  () => import('@/component/pages/crm-selling/crm/contract/ContractList'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const page = async () => {
  return <ContractList />;
};

export default page;