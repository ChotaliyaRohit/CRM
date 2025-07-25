import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';


const DynamicOpportunityPages = dynamic(
    () => import('@/component/pages/crm-selling/crm/opportunity/DynamicOpportunity'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);
const page = () => {
    return <DynamicOpportunityPages />;
};

export default page;
