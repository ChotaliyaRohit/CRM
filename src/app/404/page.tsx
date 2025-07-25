import React from 'react';
import dynamic from 'next/dynamic';

import Loader from '@/component/commons/loader/Loader';
// import PageNotFound from '@/component/404/404';
// import { getUnits } from '@/api/ListingAction';

const PageNotFound = dynamic(
    () => import('@/component/404/404'),
    {
        loading: () => <Loader />,
        ssr: true
    }
);

const page = async () => {
    // const units = await getUnits()

    return <PageNotFound />;
};

export default page;
