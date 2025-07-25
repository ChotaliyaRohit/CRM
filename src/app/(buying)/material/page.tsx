import React from 'react';
import dynamic from 'next/dynamic';
import Loader from '@/component/commons/loader/Loader';

const MaterialRequestListing = dynamic(
    () => import('@/component/pages/buying/MaterialRequestListing'),
    {
        loading: () => <Loader />,
        ssr: false
    }
);

const page = async () => {
    return <MaterialRequestListing />;
};

export default page;