import React, { useEffect } from 'react';

import FilterArray from '../FilterArray';
import useFetchData from './customFetchData';
import service from '@/component/commons/service/service';

export const FilterCommanFunction = (filterOptiondata: any) => {
  const { listData, getListData }: any = useFetchData();
  const modalListing = async () => {
    // Create dynamic API URL mappings
    const apiUrls: any = Object.keys(filterOptiondata).reduce((acc: any, key: any) => {
      if (key !== 'name' && key !== 'id') {
        acc[key] = service?.API_URL[key]?.listing as any;
      }
      return acc;
    }, {});
    const enable = false;
    await getListData(apiUrls, enable);
  };

  useEffect(() => {
    modalListing();
  }, []);

  return FilterArray[filterOptiondata.name]?.map((item: any, i: any) => {
    const shopData = filterOptiondata?.id?.includes(item.name);
    if (shopData && item.type === 'selectbox') {
      return {
        ...item,
        options: [
          {
            [item.keyField]: '',
            [item.valueField]: 'ALL',
          },
          ...(listData[item.api] ?? []),
        ],
      };
    }

    return item;
  });
};
