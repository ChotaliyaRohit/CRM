// src/app/(main)/crm/opportunity_type/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const OpportunityTypeList = dynamic(
  () => import('@/component/pages/crm-selling/crm/opportunityType/OpportunityTypeList'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const OpportunityTypeListPage = () => {
  return <OpportunityTypeList />;
};

export default OpportunityTypeListPage;