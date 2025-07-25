// src/app/(main)/crm/lead_source/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const LeadSourceList = dynamic(
  () => import('@/component/pages/crm-selling/crm/salesStage/SalesStageList'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const LeadSourceListPage = () => {
  return <LeadSourceList />;
};

export default LeadSourceListPage;