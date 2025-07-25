'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';


const AddNewSupplier = dynamic(() => import('@/component/pages/buying/Supplier/AddNewSupplier'), {
    loading: () => <Loader />,
    ssr: false,
});

const page = () => {
    return (
        <AddNewSupplier />
    );
};

export default page;


