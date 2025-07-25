// src/app/(main)/crm/campaign/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const CampaignList = dynamic(
  () => import('@/component/pages/crm-selling/crm/emailCampaign/EmailCampaignList'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const CampaignListPage = () => {
  return <CampaignList />;
};

export default CampaignListPage;