// src/app/crm/prospect/[eventType]/[id]/page.tsx
import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const DynamicProspectPages = dynamic(
    () => import('@/component/pages/crm-selling/crm/prospect/DynamicProspect'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const page = () => {
    return <DynamicProspectPages />;
};

export default page;