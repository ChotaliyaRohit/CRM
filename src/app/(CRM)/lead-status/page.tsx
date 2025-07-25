// src/app/(main)/crm/Lead_type/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const LeadTypeList = dynamic(
  () => import('@/component/pages/crm-selling/crm/leadStatus/LeadStatusList'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const LeadTypeListPage = () => {
  return <LeadTypeList />;
};

export default LeadTypeListPage;