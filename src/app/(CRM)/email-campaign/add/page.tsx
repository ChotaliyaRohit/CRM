// src/app/(main)/crm/campaign/[id]/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const DynamicCampaign = dynamic(
    () => import('@/component/pages/crm-selling/crm/emailCampaign/DynamicEmailCampaign'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const Page = () => {
    return <DynamicCampaign params={{ id: null }} />;
};

export default Page;