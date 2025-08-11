// src/app/(main)/crm/sales_stage/[id]/page.tsx
'use client'; // This is a client component

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader'; // Assuming you have a Loader component

// Dynamically import the DynamicPage component
const DynamicPage = dynamic(
    () => import('@/component/pages/crm-selling/crm/departmentWithRawMaterial/DynamicPage'),
    {
        loading: () => <Loader />, // Show a loader while the component is being loaded
        ssr: false // Ensure this component is only rendered on the client side
    }
);

const Page = () => {
    return <DynamicPage params={{ id: null }} />;
};

export default Page;