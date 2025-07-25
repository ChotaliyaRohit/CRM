import React, { useEffect, useState } from 'react'
import useFetchData from '@/utils/api/customFetchData'
import { useSelector } from 'react-redux'
import { usePathname } from 'next/navigation'
import dayjs from 'dayjs';
import { DatePicker } from 'antd/es';
import { DASHBOARD_MODULES } from '@/utils/enums';
import MyParentComponent from '@/component/DummyReference'
import service from '@/component/commons/service/service';

const Dashboard = () => {
  const pathname = usePathname();

  const today = dayjs();
  const { getDashboardListData, listData }: any = useFetchData()
  const { userData } = useSelector((state: any) => state.reduxData);
  const currentYearStart = dayjs().startOf('year');
  const [selectedDate, setSelectedDate] = useState<any>({
    startDate: currentYearStart,
    endDate: today,
  });
  const [downTimeDate, setDownTimeDate] = useState<any>({
    startDate: currentYearStart,
    endDate: today,
  });

  const modalListing = async () => {
    const apiConfigs = {

      workcentertypestatistics: {
        apiUrl: service?.API_URL?.dashboard?.workcenterStatistics, // Ensure this is correctly defined
      },

      categorytatistics: {
        apiUrl: service?.API_URL?.dashboard?.categorytatistics, // Ensure this is correctly defined
      },
      monthlyQcCount: {
        apiUrl: service?.API_URL?.dashboard?.monthlyQcCount, // Ensure this is correctly defined
      },
    };

    await getDashboardListData(apiConfigs);
  };
  const modalListingModuleWise = async (module: string, dateRange: any) => {
    let startDate = dateRange?.[0]?.format('YYYY-MM-DD HH:mm:ss');
    let endDate = dateRange?.[1]?.format('YYYY-MM-DD HH:mm:ss');
    let apiConfigs = null;
    if (module === DASHBOARD_MODULES.QUICK_STATES) {
      apiConfigs = {
        quickStats: {
          apiUrl: service?.API_URL?.dashboard?.quickStats,
          body: {
            startDate: startDate || null,
            endDate: endDate || null,
          },
        },
      };
    }
    else if (module === DASHBOARD_MODULES.DOWNTIME_DISTRIBUTION) {
      apiConfigs = {
        distributionStatistics: {
          apiUrl: service?.API_URL?.dashboard?.downtimestatistics,
          body: {
            startDate: startDate || null,
            endDate: endDate || null,
          },
        },
      };
    }
    apiConfigs && await getDashboardListData(apiConfigs);
  };
  useEffect(() => {
    modalListing();
    modalListingModuleWise(DASHBOARD_MODULES.QUICK_STATES, [currentYearStart, today])
    modalListingModuleWise(DASHBOARD_MODULES.DOWNTIME_DISTRIBUTION, [currentYearStart, today])
  }, [pathname])

  const handleMultiSelectChange = (type: string, dates: any,) => {
    if (dates && dates.length === 2) {
      type === DASHBOARD_MODULES.QUICK_STATES ? setSelectedDate({ startDate: dates[0], endDate: dates[1] }) : setDownTimeDate({ startDate: dates[0], endDate: dates[1] });
      modalListingModuleWise(type, dates)
    } else {
      setSelectedDate({ startDate: null, endDate: null });
    }
  }
  return (
    <>
      <h2 className='user-details'> <strong> Welcome, Admin Smart CRM
        {/* {userData?.firstName} {userData?.lastName} */}
      </strong></h2>
      <div className='quick_states '>
        {/* <MyParentComponent /> */}

      </div>

    </>
  )
}

export default Dashboard