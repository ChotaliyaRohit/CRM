// src/app/crm/prospect/page.tsx
import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const ProspectList = dynamic(
    () => import('@/component/pages/crm-selling/crm/prospect/ProspectList'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const page = async () => {
    return <ProspectList />;
};

export default page;