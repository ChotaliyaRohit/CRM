// src/app/crm/prospect/page.tsx
import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const LeadSourceList = dynamic(
    () => import('@/component/pages/crm-selling/crm/leadSource/LeadSourceList'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const page = async () => {
    return <LeadSourceList />;
};

export default page;