'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';


const AddNewSupplierGroup = dynamic(() => import('@/component/pages/buying/SupplierGroup/AddNewSupplierGroup'), {
    loading: () => <Loader />,
    ssr: false,
});

const page = () => {
    return (
        <Suspense fallback={<Loader />}>
            <AddNewSupplierGroup />
        </Suspense>
    );
};

export default page;


