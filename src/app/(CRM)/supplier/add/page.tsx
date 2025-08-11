import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';


const DynamicSupplierPages = dynamic(
    () => import('@/component/pages/crm-selling/crm/supplier/DynamicPage'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);
const page = () => {
    return <DynamicSupplierPages params={{
        id: null
    }} />;
};

export default page;
