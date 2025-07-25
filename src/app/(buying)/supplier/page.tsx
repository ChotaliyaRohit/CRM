'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';


const SupplierOrderListing = dynamic(() => import('@/component/pages/buying/Supplier/SupplierOrderListing'), {
    loading: () => <Loader />,
    ssr: false
});

const page = () => {
    return (
        <SupplierOrderListing />

    );
};

export default page;


