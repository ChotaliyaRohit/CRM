// src/app/crm/prospect/add/page.tsx (or adjust your dynamic route handling)
import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const DynamicLeadSourcePages = dynamic(
    () => import('@/component/pages/crm-selling/crm/leadSource/DynamicLeadSource'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const page = () => {
    return <DynamicLeadSourcePages params={{ id: null }} />;
};

export default page;