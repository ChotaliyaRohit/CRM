'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const PurchaseInvoiceListing = dynamic(() => import('@/component/pages/buying/PurchaseInvoice/PurchaseInvoiceListing'), {
    loading: () => <Loader />,
    ssr: false
});

const page = () => {
    return (
        <PurchaseInvoiceListing />
    );
};

export default page;


