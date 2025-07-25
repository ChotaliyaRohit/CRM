'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';


const SupplierGroupListing = dynamic(() => import('@/component/pages/buying/SupplierGroup/SupplierGroupListing'), {
    loading: () => <Loader />,
    ssr: false
});

const page = () => {
    return (
        <SupplierGroupListing />

    );
};

export default page;


