'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';


const AddNewSupplierScroreCard = dynamic(() => import('@/component/pages/buying/SupplierScorecard/AddNewSupplierScroreCard'), {
    loading: () => <Loader />,
    ssr: false,
});

const page = () => {
    return (
        <Suspense fallback={<Loader />}>
            <AddNewSupplierScroreCard />
        </Suspense>
    );
};

export default page;


