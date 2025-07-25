// src/app/(main)/crm/market_segment/[id]/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';
import { PageProps } from '@/utils/interface/crm.interface'; // Assuming this interface

const DynamicMarketSegment = dynamic(
    () => import('@/component/pages/crm-selling/crm/marketSegment/DynamicMarketSegment'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const MarketSegmentDetailPage = ({ params }: PageProps) => {
    return <DynamicMarketSegment params={params} />;
};

export default MarketSegmentDetailPage;