import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';


const DynamicLeadPages = dynamic(
    () => import('@/component/pages/crm-selling/crm/lead/DynamicLead'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);
const page = () => {
    return <DynamicLeadPages />;
};

export default page;
