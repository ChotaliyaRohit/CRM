// src/app/(main)/crm/sales_stage/[id]/page.tsx
'use client'; // This is a client component

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader'; // Assuming you have a Loader component
import { PageProps } from '@/utils/interface/crm.interface'; // Assuming you have this interface defined

// Dynamically import the DynamicSalesStage component
const DynamicSalesStage = dynamic(
    () => import('@/component/pages/crm-selling/crm/opportunityType/DynamicOpportunityType'),
    {
        loading: () => <Loader />, // Show a loader while the component is being loaded
        ssr: false // Ensure this component is only rendered on the client side
    }
);

const Page = ({ params }: PageProps) => {
    // params.id will be available here (e.g., 'SS001' or 'new')
    return <DynamicSalesStage params={params} />;
};

export default Page;