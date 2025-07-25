// src/app/(main)/crm/contract_template/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const ContractTemplateList = dynamic(
  () => import('@/component/pages/crm-selling/crm/contractTemplate/ContractTemplateList'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const ContractTemplateListPage = () => {
  return <ContractTemplateList />;
};

export default ContractTemplateListPage;