// src/app/(main)/crm/market_segment/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const MarketSegmentList = dynamic(
  () => import('@/component/pages/crm-selling/crm/marketSegment/MarketSegmentList'),
  {
    loading: () => <Loader />,
    ssr: false
  }
);

const MarketSegmentListPage = () => {
  return <MarketSegmentList />;
};

export default MarketSegmentListPage;