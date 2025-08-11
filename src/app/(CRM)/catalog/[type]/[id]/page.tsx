import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';


const DynamicCatalogPages = dynamic(
    () => import('@/component/pages/crm-selling/crm/catalog/DynamicPage'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);
const page = () => {
    return <DynamicCatalogPages />;
};

export default page;
