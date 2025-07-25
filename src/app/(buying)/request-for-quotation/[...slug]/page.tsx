'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const AddNewRequestForQuotation = dynamic(() => import('@/component/pages/buying/RequestForQuotation/AddNewRequestForQuotation'), {
    loading: () => <Loader />,
    ssr: false,
});

const page = () => {
    return (

        <AddNewRequestForQuotation />

    );
};

export default page;


