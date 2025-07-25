// src/app/(main)/crm/campaign/[id]/page.tsx
'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';
import { PageProps } from '@/utils/interface/crm.interface'; // Assuming this interface

const DynamicCampaign = dynamic(
    () => import('@/component/pages/crm-selling/crm/emailCampaign/DynamicEmailCampaign'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const Page = ({ params }: PageProps) => {
    return <DynamicCampaign params={params} />;
};

export default Page;