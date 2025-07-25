// src/app/crm/appointment/[eventType]/[id]/page.tsx
import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const DynamicContactPages = dynamic(
    () => import('@/component/pages/crm-selling/crm/contact/DynamicContact'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const page = () => {
    return <DynamicContactPages />;
};

export default page;