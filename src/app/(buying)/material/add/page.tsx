'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const NewMaterialRequest = dynamic(() => import('@/component/pages/buying/Material/NewMaterialRequest'), {
    loading: () => <Loader />,
    ssr: false,
});

const Page = () => {
    return (
        <Suspense fallback={<Loader />}>
            <NewMaterialRequest />
        </Suspense>
    );
};

export default Page;
