// src/app/(main)/crm/sales_stage/[id]/page.tsx
'use client'; // This is a client component

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader'; // Assuming you have a Loader component

// Dynamically import the DynamicSalesStage component
const DynamicLeadType = dynamic(
    () => import('@/component/pages/crm-selling/crm/leadStatus/DynamicLeadStatus'),
    {
        loading: () => <Loader />, // Show a loader while the component is being loaded
        ssr: false // Ensure this component is only rendered on the client side
    }
);

const Page = () => {
    return <DynamicLeadType params={{ id: null }} />;
};

export default Page;