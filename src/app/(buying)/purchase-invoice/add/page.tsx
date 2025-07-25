'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const AddNewPurchaseInvoice = dynamic(() => import('@/component/pages/buying/PurchaseInvoice/AddNewPurchaseInvoice'), {
    loading: () => <Loader />,
    ssr: false,
});

const page = () => {
    return (
            <AddNewPurchaseInvoice />
    );
};

export default page;


