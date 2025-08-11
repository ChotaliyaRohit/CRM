import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';


const DynamicStockItemPages = dynamic(
    () => import('@/component/pages/crm-selling/crm/stock-item/DynamicStockItem'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);
const page = () => {
    return <DynamicStockItemPages />;
};

export default page;
