// src/app/crm/contract/[eventType]/[id]/page.tsx
import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const DynamicContractPages = dynamic(
    () => import('@/component/pages/crm-selling/crm/contract/DynamicContract'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const page = () => {
    return <DynamicContractPages />;
};

export default page;