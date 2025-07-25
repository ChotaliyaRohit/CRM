'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const AddNewPurchaseOrder = dynamic(() => import('@/component/pages/buying/PurchaseOrder/AddNewPurchaseOrder'), {
    loading: () => <Loader />,
    ssr: false,
});

const page = () => {
    return (
        <Suspense fallback={<Loader />}>
            <AddNewPurchaseOrder />
        </Suspense>
    );
};

export default page;


