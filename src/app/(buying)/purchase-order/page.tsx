'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const PurchaseOrderListing = dynamic(() => import('@/component/pages/buying/PurchaseOrder/PurchaseOrderListing'), {
    loading: () => <Loader />,
    ssr: false
});

const page = () => {
    return (
        <PurchaseOrderListing />
    );
};

export default page;


