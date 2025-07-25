import { Spin } from 'antd/es';
import Image from 'next/image';
import React from 'react';

const Loader = () => {
  // return <Spin className="main-loader jayesh" size="large" />;


  return <div className="main-loader">
    <Image
      src="/images/Loading.gif"
      alt="Loading..."
      width={110}
      height={110}
      priority
    />
  </div>



};

export default Loader;
