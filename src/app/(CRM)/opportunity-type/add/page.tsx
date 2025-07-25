// src/app/(main)/crm/sales_stage/[id]/page.tsx
'use client'; // This is a client component

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader'; // Assuming you have a Loader component

// Dynamically import the DynamicSalesStage component
const DynamicOpportunityType = dynamic(
    () => import('@/component/pages/crm-selling/crm/opportunityType/DynamicOpportunityType'),
    {
        loading: () => <Loader />, // Show a loader while the component is being loaded
        ssr: false // Ensure this component is only rendered on the client side
    }
);

const Page = () => {
    return <DynamicOpportunityType params={{ id: null }} />;
};

export default Page;