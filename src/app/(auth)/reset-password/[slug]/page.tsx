import React from 'react';
import dynamic from 'next/dynamic';

import Loader from '@/component/commons/loader/Loader';

const ResetPassword = dynamic(() => import('@/component/auth/ResetPassword'),
    {
        loading: () => <Loader />,
    }
);

const page = () => {
    return <ResetPassword />;
};

export default page;
