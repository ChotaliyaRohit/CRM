import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { message } from 'antd/es'
import axios from 'axios'
import Cookies from 'js-cookie';

import API_URL from '../apiUri'
import { apiCallCommon, trimValues } from '../functions/commonFunction'
import UrlPermissionArray from './UrlPermissionArray';
import service from '@/component/commons/service/service';
import { filterData, tableData, reduxSliceData, closeModal, addCloseModal } from '@/redux/features/reduxData';

const useFetchData = (apiUrl?: any, pageUrl?: any) => {
  const [listData, setListData] = useState<any[]>([])
  const filterDataRedux = useSelector((state: any) => state.exportFilterData)
  const { historyModalOpen } = useSelector((state: any) => state.reduxData)

  const pagination = useSelector((state: any) => state.pagination)
  const [loading, setLoading] = useState<boolean>(false)
  const dispatch = useDispatch()
  // *********************************
  const searchText = useSelector((state: any) => state.searchText);
  const manageSearch = (data: any) => {
    if (searchText.length >= 3) {
      const filteredData = data?.filter((item: any) =>
        Object.values(item)?.some((value) =>
          String(value)?.toLowerCase()?.includes(searchText?.toLowerCase())
        )
      );
      dispatch(filterData(filteredData));
    } else {
      dispatch(filterData(data));
    }
    dispatch(tableData(data || []))
  };

  const fetchData = async (url?: string) => {
    try {
      if (url !== 'forms/GetAllFormsForMenu' && !url?.includes('GetPlans')) {
        dispatch(reduxSliceData({ key: 'loadingApiStatus', data: true }))
      }

      const response: any = await service.makeAPICall({
        methodName: service.Methods.GET,
        apiUrl: url || apiUrl,
      })
      // if (response.status == 401) {
      //   route.push('/login')
      //   localStorage.clear()
      // }
      if (response?.apiStatus) {

        // if (url != 'materials' && url != 'schedulers/StartAlgorithm' && url != 'work-centers' && url != 'forms/GetAllFormsForMenu') {
        if (!UrlPermissionArray.skipFetchDataApiData.includes(url)) {
          if (url == "schedulers") {
            dispatch(reduxSliceData({ key: 'schedulersData', data: response?.apiData }))
          } else if (apiUrl == 'batch-time-scheduling/getbatchtimeschedulingforshift') {

            dispatch(reduxSliceData({ key: 'batchTimeSchedulingData', data: response?.apiData }))
            dispatch(filterData(response?.apiData || []))
          }
          else {
            dispatch(filterData(response?.apiData || []))
            dispatch(tableData(response?.apiData || []))
          }
        }

        setTimeout(() => {
          if (url !== 'forms/GetAllFormsForMenu') {
            dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))
          }
        }, 2000)
        return response
      }
      else {
        !url?.includes('getcompanysubscription') && message.error(response?.data?.apiErrorData || response?.apiErrorData)
        setTimeout(() => {
          dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))
        }, 2000)
        dispatch(filterData([]))
        dispatch(tableData([]))
      }
    } catch (err) {
    }
  }

  useEffect(() => {
    if (apiUrl && !pageUrl) {
      fetchData();
    }
  }, [apiUrl, pageUrl])

  useEffect(() => {
    if (pageUrl && !historyModalOpen) {
      let FilterWithPaginationData
      if (filterDataRedux) {
        FilterWithPaginationData =
        {
          ...pagination,
          ...filterDataRedux
        }
      }
      else {
        FilterWithPaginationData = pagination
      }
      getQueryFetch(FilterWithPaginationData, apiUrl, pageUrl)
    }



  }, [pageUrl, pagination])

  const getListData = async (
    apiUrls: { [key: string]: string },
  ) => {
    try {
      setLoading(true)
      const responses: any = await Promise.all(
        Object.entries(apiUrls).map(async ([key, url]) => {
          const response = await service.makeAPICall({
            methodName: service.Methods.GET,
            apiUrl: url,
          })
          return { key, response }
        }),
      )
      // let enable = false;
      responses.forEach(({ key, response }: any) => {
        if (response?.apiStatus) {
          //  response?.apiData?.filter((item: any) => item?.status) // Filter by status if enable is false
          setListData((prevData: any) => ({
            ...prevData,
            [key]: response?.apiData,
          }))
        } else {
        }
      })
    } catch (error) {
    }
  }
  const getDashboardListData = async (
    apiConfigs: { [key: string]: { apiUrl: string; body?: any } },
  ) => {
    try {
      setLoading(true)
      const responses: any = await Promise.all(
        Object.entries(apiConfigs).map(async ([key, { apiUrl, body }]) => {
          const requestOptions: any = {
            methodName: service.Methods.GET,
            apiUrl,
          };

          if (body) {
            requestOptions.query = body;
          }
          const response = await service.makeAPICall(requestOptions);
          return { key, response }
        }),
      )
      // let enable = false;
      responses.forEach(({ key, response }: any) => {
        if (response?.apiStatus) {
          //  response?.apiData?.filter((item: any) => item?.status) // Filter by status if enable is false
          setListData((prevData: any) => ({
            ...prevData,
            [key]: response?.apiData,
          }))
        } else {
        }
      })
    } catch (error) {
    }
  }
  const getItemById = async (id: any, apiUrl: string) => {
    try {

      const response: any = await service.makeAPICall({
        methodName: service.Methods.GET,
        apiUrl,
        params: id,
      })
      if (response?.apiStatus) {
        return response.apiData
      }
    } catch (err) {
    }
  }
  const getFilesDownload = async (apiUrl: string) => {
    const accessToken = Cookies.get('token');

    try {
      const response = await axios({
        url: `${API_URL.base}${apiUrl}`,
        method: 'get',
        responseType: 'blob',
        headers: {
          Authorization: `Bearer ${accessToken}`
        },
      })

      if (response?.data) {

        message.success("The file has been exported successfully.")
        return response
      } else {
        message.error("Something went wrong")
      }
    } catch (err) {
    }
  }

  const getQueryFetch = async (
    queryParams: Record<string, any>,
    apiUrl: string,
    pageUrl?: any,
  ) => {
    try {
      if (historyModalOpen) {
        dispatch(reduxSliceData({ key: 'loadingApiStatus', data: true }))
      }
      if (apiUrl && ['kpi/daily-production-report', 'kpi/powc-schedule', 'role-permissions/GetFormPermission', 'kpi/getallorders', 'kpi/getactual-vs-scheduledata', 'kpi/getallqcdetails'].includes(apiUrl)) {
        dispatch(reduxSliceData({ key: 'loadingApiStatus', data: true }))
      }
      if (pageUrl) {
        dispatch(reduxSliceData({ key: 'loadingApiStatus', data: true }))
      }
      setLoading(true)
      const trimmedItem = trimValues(queryParams)

      const response: any = await service.makeAPICall({
        methodName: service.Methods.GET,
        apiUrl,
        query: trimmedItem,
      })

      if (response?.apiStatus) {
        if (historyModalOpen) {
          setTimeout(() => {
            dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))
          }, 2000)

        }
        if (apiUrl && ['role-permissions/GetFormPermission'].includes(apiUrl)) {
          setTimeout(() => {

            dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))
          }, 2000)
        }
        if (pageUrl) {
          setTimeout(() => {
            dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))
          }, 2000)
        }


        if (apiUrl && ['roles'].includes(apiUrl)) {
          commanUserRoleManagement('roles', service?.API_URL?.roles?.listing)
        }

        // dispatch(reduxSliceData({ key: 'loadingApiStatus', data: response?.apiStatus }))
        if (pageUrl) {
          // dispatch(filterData(response?.apiData || []))
          // dispatch(tableData(response?.apiData || []))
          manageSearch(response?.apiData || [])
        }
        return response.apiData || []
      }
      else {
        if (apiUrl && ['role-permissions/GetFormPermission'].includes(apiUrl)) {
          setTimeout(() => {
            dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))
          }, 2000)
        }
        if (['kpi/getallqcdetails', 'kpi/getallorders', 'kpi/getactual-vs-scheduledata'].includes(apiUrl)) {
          if (response?.apiErrorData) {
            message.error(response?.apiErrorData);
          } else if (response?.data?.apiErrorData) {
            message.error(response?.data?.apiErrorData);
          }
        }
        // apiCallCommon(response);
      }
    } catch (err) {
    }
  }

  const addData = async (
    newItem: any,
    apiUrl: string,
    formDataCheck?: boolean,

  ) => {
    try {
      setLoading(true)

      if (!UrlPermissionArray.skipLoadingStatus_addData.includes(apiUrl)) {
        dispatch(reduxSliceData({ key: 'loadingApiStatus', data: true }))
      }


      dispatch(reduxSliceData({ key: 'buttonLoad', data: true }))
      const trimmedItem = formDataCheck ? newItem : trimValues(newItem)
      const response: any = await service.makeAPICall({
        methodName: service.Methods.POST,
        apiUrl,
        body: trimmedItem,
      });


      if (response?.apiStatus) {
        if (apiUrl?.includes('subscription/create') || apiUrl?.includes('SubScriptions/updateofflinesubscriptionkey')) {
          dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }));
          response?.apiMessage?.includes('created') ? message.success(response?.apiErrorData || response?.apiMessage) : message.warning(response?.apiErrorData || response?.apiMessage);
          return response
        }
        if (filterDataRedux) {
          // await getQueryFilterWiseDataGetOnlyDataAddTime(filterDataRedux, apiUrl)
        }

        setTimeout(() => {
          dispatch(reduxSliceData({ key: 'buttonLoad', data: false }))
          dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))
        }, 2000);


        response?.apiMessage !== null && message.success(response?.apiMessage);
        if (['preventive-maintenance/start-resolution', 'production-orders/stop'].includes(apiUrl)) {
          return response;
        }
        dispatch(closeModal())

        if (!UrlPermissionArray.skipFetchApiData_addData.includes(apiUrl)) {

          if (filterDataRedux.length === 0) {
            const dataFilter = await fetchData();
            manageSearch(dataFilter?.apiData || [])
          }
        }

        if (['roles'].includes(apiUrl)) {
          await commanUserRoleManagement('rolesSearchData', service?.API_URL?.roles?.listing)
        }

        if (['machine-parts/updatepart', 'machine-parts/uploadDrwaing'].includes(apiUrl)) {
          const dataFilter = await getQueryFetch(filterDataRedux, service?.API_URL?.machineparts.listing);
          // dispatch(filterData(dataFilter || []));
          manageSearch(dataFilter || [])
        }

        if (!['work-centers/GetUnitWiseWorkCenters', 'machine-parts/updatepart', 'cells/getunitwisecell', 'hmi/received-qty'].includes(apiUrl)) {
          dispatch(reduxSliceData({ key: 'isAdded', data: true }))
        }

        return response
      } else {
        setTimeout(() => {
          dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))
        }, 2000)
        apiCallCommon(response);
        return response
      }

    } catch (err) {
    }
  }

  const addProductionPlanning = async (
    newItem: any,
    apiUrl: string,
    formDataCheck?: boolean,
    tempFlag?: boolean
  ) => {
    try {
      setLoading(true)
      const trimmedItem = formDataCheck ? newItem : trimValues(newItem)
      const response: any = await service.makeAPICall({
        methodName: service.Methods.POST,
        apiUrl,
        body: trimmedItem,
      })

      if (response?.apiStatus) {
        tempFlag && response?.apiData?.length > 0 || response?.apiData ? '' : message.success(response?.apiMessage)
        if (!['production-orders/move-to-queue'].includes(apiUrl)) {
          dispatch(reduxSliceData({ key: 'isAdded', data: true }));
        }
        return response
      } else {
        apiCallCommon(response);

        // let errorMessages = ''
        // if (Array.isArray(response?.apiErrorData)) {
        //   errorMessages = response?.apiErrorData
        //     .map((errorObject: any) => extractErrorMessages(errorObject))
        //     .join(' ')
        // } else if (typeof response?.data?.apiErrorData === 'string') {
        //   errorMessages = response?.data?.apiErrorData
        // }
        // message.error(errorMessages.trim() || 'Something went wrong.')
      }
    } catch (err) {
    }
  }
  const getShopData = async (
    body?: any,
    apiUrl?: any,
    modelClose?: boolean,
  ) => {
    try {

      if (!historyModalOpen) {
        dispatch(reduxSliceData({ key: 'loadingApiStatus', data: true }))
      }

      setLoading(true)
      const response: any = await service.makeAPICall({
        methodName: service.Methods.POST,
        apiUrl,
        body,
      })

      if (response?.apiStatus) {

        setTimeout(() => {
          dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))
        }, 2000)

        if (modelClose) {
          message.success(response?.apiMessage || 'Upload Success')
        }

        return apiUrl === 'production-orders/import' || apiUrl === 'schedulers/import-future-productionorder' || apiUrl === 'hmi/offline/update-po-operation-status' ? response : response?.apiData
      } else {
        dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))
      }

      const apiErrorData = response?.data?.apiErrorData || response?.apiErrorData

      let errorMessages = ''
      let formattedErrorMessage = ''
      if (Array.isArray(response?.apiErrorData)) {

        errorMessages = response?.apiErrorData
          .map((errorObject: any) => Object.values(errorObject).join(' '))
          .join(' ')

      } else if (typeof apiErrorData === 'string') {
        errorMessages = apiErrorData
      }
      else if (Array.isArray(apiErrorData)) {
        // Flatten the nested array of error messages and extract the error messages
        const errorMessage = apiErrorData
          ?.flat()
          .map((errorObj) => {
            // Extract and format each error message
            return Object.values(errorObj).join(' ');
          })
          .join(' | ');
        formattedErrorMessage = errorMessage.split('|').map(msg => msg?.trim()).join('\n');


        if (!['production-orders/import'].includes(apiUrl)) {
          message.error(
            <div style={{ textAlign: 'center', whiteSpace: 'pre-line' }}>
              {formattedErrorMessage}
            </div>
          );
        }

      }

      if (formattedErrorMessage == '') {
        if (!['production-orders/import', 'schedulers/import-future-productionorder'].includes(apiUrl)) {
          message.error(errorMessages || 'Something went wrong.')
        }
      }
      return response
    } catch (err) {
      message.error('Something went wrong while fetching item by ID')
    } finally {
      setLoading(false)
      setTimeout(() => {
        dispatch(reduxSliceData({ key: 'loadingApiStatus', data: false }))
      }, 2000)
    }
  }
  const updateShopData = async (
    updatedItem: any,
    apiUrl: string,
  ) => {
    try {
      setLoading(true)
      const trimmedItem = trimValues(updatedItem)
      const response: any = await service.makeAPICall({
        methodName: service.Methods.PUT,
        apiUrl: `${apiUrl}`,
        body: trimmedItem,
      })

      if (response?.apiStatus) {
        return response
      }
      let errorMessages = ''
      if (Array.isArray(response?.apiErrorData)) {
        errorMessages = response?.apiErrorData
          .map((errorObject: any) => Object.values(errorObject).join(' '))
          .join(' ')
      } else if (typeof response?.data?.apiErrorData || response?.apiErrorData === 'string') {
        errorMessages = response?.data?.apiErrorData || response?.apiErrorData
      }
      message.error(errorMessages || 'Something went wrong.')
    } catch (err) {
    }
  }
  const updateData = async (
    updatedItem: any,
    apiUrl: string,
    formDataCheck?: boolean,
  ) => {
    try {
      setLoading(true)
      const trimmedItem = formDataCheck ? updatedItem : trimValues(updatedItem)
      const response: any = await service.makeAPICall({
        methodName: service.Methods.PUT,
        apiUrl: `${apiUrl}`,
        body: trimmedItem,
      })
      if (response?.apiStatus) {

        if (['auth-user/UpdateRegisterUser'].includes(apiUrl)) {
          apiUrl = service?.API_URL?.user?.listing;
        }
        if (['batch-time-scheduling/updatebatchtimeschedulingforshift'].includes(apiUrl)) {
          apiUrl = service?.API_URL?.batchTimeScheduling?.listing;
        }
        if (['batch-time-scheduling/updatebatchtimeschedulingtype'].includes(apiUrl)) {
          apiUrl = service.API_URL.batchTimeScheduling.listingForShift
        }
        if (['batch-time-scheduling/updatebatchtimeschedulingfortime'].includes(apiUrl)) {
          dispatch(closeModal())
          message.success(response?.apiMessage)
          getListData({ listForBatchTime: service.API_URL.batchTimeScheduling.listingForTime })
          return response
        }
        if (['schedulers/update-scheduler-batch-timing', 'preventive-maintenance/finish'].includes(apiUrl)) {
          message.success(response?.apiMessage)
          dispatch(closeModal())
          return response
        }
        if (['preventive-maintenance/finish-resolution'].includes(apiUrl)) {
          message.success(response?.apiMessage);
          return response;
        }

        if (['companies'].includes(apiUrl)) {
          message.success(response?.apiMessage);
          return response;
        }

        // if (filterDataMachineshopPlanning && ['production-orders'].includes(apiUrl)) {
        //   const shopData = await getShopData(filterDataMachineshopPlanning, service?.API_URL?.shopPlanning?.listing);
        //   if (shopData != null) {
        //     dispatch(reduxSliceData({ key: 'updatedShopData', data: machineshopPlanningChildTablekeyAdded(shopData) }));
        //   }
        // }
        // else {
        //   dataFilter = await getQueryFetch(filterDataRedux, apiUrl)
        // }

        let dataFilter = await getQueryFetch(filterDataRedux, apiUrl)


        if (!['roles'].includes(apiUrl)) {
          // dispatch(filterData(dataFilter || []))
          manageSearch(dataFilter || [])
        }

        message.success(response?.apiMessage)
        dispatch(closeModal())
        return response
      } else {
        apiCallCommon(response, apiUrl);

        // let errorMessages = ''
        // if (Array.isArray(response?.data?.apiErrorData)) {
        //   errorMessages = response?.data?.apiErrorData
        //     .map((errorObject: any) => extractErrorMessages(errorObject))
        //     .join(' ')
        // } else if (typeof response?.data?.apiErrorData === 'string') {
        //   errorMessages = response?.data?.apiErrorData
        // } else if (Array.isArray(response?.apiErrorData)) {
        //   errorMessages = response?.apiErrorData
        //     .map((errorObject: any) => extractErrorMessages(errorObject))
        //     .join(' ')
        // }
        // message.error(errorMessages.trim() || 'Something went wrong.')

      }

      return response
    } catch (err) {
    }
  }
  const deleteItem = async (id: any, deleteUrl?: any, formDataCheck?: boolean) => {
    console.log("🚀 ~ deleteItem ~ id:", id)
    try {
      setLoading(true);
      const config: any = {
        methodName: service.Methods.DELETE,
        apiUrl: deleteUrl || apiUrl,
      };

      // ✅ Conditionally pass ID in body or as query param
      if (formDataCheck) {
        config.body = id; // pass as request body
      } else {
        config.params = id; // pass as query param
      }
      const response: any = await service.makeAPICall(config);

      if (response?.apiStatus) {
        if (deleteUrl === "production-orders") {
          dispatch(reduxSliceData({ key: 'deleteSuccess', data: true }));
        } else if (filterDataRedux && !deleteUrl?.includes('companies/slides')) {
          fetchData(deleteUrl === 'auth-user' ? 'auth-user/GetAllUsers' : deleteUrl || apiUrl);
        }
        dispatch(reduxSliceData({ key: 'deleteModalId', data: '' }));

        if (filterDataRedux && !(
          deleteUrl?.includes('production-orders') ||
          deleteUrl?.includes('companies/slides')
        )) {
          let dataFilter = '';
          if (deleteUrl === 'auth-user') {
            dataFilter = await getQueryFetch(filterDataRedux, service?.API_URL?.user?.listing);
          } else {
            dataFilter = await getQueryFetch(filterDataRedux, deleteUrl);
          }
          // dispatch(filterData(dataFilter || []));
          manageSearch(dataFilter || []);
        }

        message.success(response?.apiMessage);
        // dispatch(confirmationClose())
      } else {
        apiCallCommon(response);
      }
      dispatch(addCloseModal('deleteModal'));
      return response
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  const updateDowntimeStatus = async (
    updatedItem: any,
    apiUrl: string,
  ) => {
    try {
      setLoading(true)
      const response: any = await service.makeAPICall({
        methodName: service.Methods.PUT,
        apiUrl: `${apiUrl}`,
        body: updatedItem,
      })
      if (response?.apiStatus) {
        dispatch(addCloseModal('downTimeModal'))

        fetchData(service.API_URL.downTimeReason.listing)
        return response
      } else {
        apiCallCommon(response);
      }

      return response
    } catch (err) {
    }
  }
  const commonAPI = async (newItem: any, apiUrl: string) => {
    try {
      setLoading(true)

      const response: any = await service.makeAPICall({
        methodName: service.Methods.POST,
        apiUrl,
        body: newItem,
      })

      if (response) {
        return response
        // reset()
        // dispatch(closeModal())
        // fetchData();
      }
      const errorMessages = Object.values(response.data.errors).flat().join(' ')
      message.error(errorMessages)
    } catch (err) {
    }
  }
  const importFile = async (newItem: any, apiUrl: string, fetchUrl: string) => {
    try {
      setLoading(true)
      const response: any = await service.makeAPICall({
        methodName: service.Methods.POST,
        apiUrl,
        body: newItem,
      })

      if (response?.apiStatus || response?.data?.apiStatus) {
        message.success(response?.apiMessage || response?.data?.apiMessage)
        if (apiUrl == 'hmi/offline/production-orders') {
          dispatch(reduxSliceData({ key: 'hmiOfflineImport', data: true }));
        }
        if (apiUrl?.includes('SubScriptions')) {
          dispatch(reduxSliceData({ key: 'shouldApiCallList', data: true }));
        }
        setTimeout(() => {
          fetchData(fetchUrl)
        }, 5000)
        // dispatch(addCloseModal('import'))
        return response
      }
      // let errorMessages = ''

      // const apiErrorData = response?.data?.apiErrorData || response?.apiErrorData

      // if (typeof apiErrorData === 'string') {
      //   // If apiErrorData is a string, use it directly
      //   errorMessages = apiErrorData
      // } else if (typeof apiErrorData === 'object' && apiErrorData !== null) {
      //   // If apiErrorData is an object, format the error messages
      //   errorMessages = Object.entries(apiErrorData)
      //     ?.map(([rowNumber, errors]: [any, any]) => {
      //       // // Extract just the error message part after '='
      //       // const formattedErrors = errors
      //       //   ?.map((error:any) => error.split('= ')[1])
      //       //   .join(' ')
      //       const formattedErrors = errors?.join(' ');

      //       return `${rowNumber} ${formattedErrors}`
      //     })
      //     .join(' | ')
      // }

      // message.error(errorMessages || 'Something went wrong.')
      return response
    } catch (error) {
      message.error('Something went wrong while processing your request.')
    }
  }
  const importPartFile = async (
    newItem: any,
    apiUrl: string,
    fetchUrl: string,
  ) => {
    try {
      setLoading(true)
      const response: any = await service.makeAPICall({
        methodName: service.Methods.POST,
        apiUrl,
        body: newItem,
      })

      if (response?.apiStatus) {
        message.success(response?.apiMessage)
        !fetchUrl?.includes('hmi/offline') && fetchData(fetchUrl)
        dispatch(addCloseModal('import'))
        return response
      } else {
        return response
      }

    } catch (error) {
      message.error('Something went wrong while processing your request.')
    }
  }

  const fileDownload = async (
    queryParams: Record<string, any>,
    apiUrl: string,
  ) => {
    try {
      // const url = `${apiUrl}?${queryParams}`;
      // const editMachineRes = await axios({
      //   url: url, // Include the ID as a query parameter
      //   method: 'GET',
      //   responseType: 'blob', // Important to handle binary data
      // });

    } catch (err) {
    }
  }

  const commonSwitch = async (newItem: any, apiUrl: string, url: string) => {
    try {
      setLoading(true)
      const response: any = await service.makeAPICall({
        methodName: service.Methods.PUT,
        apiUrl,
        body: newItem,
      })
      if (response?.apiStatus) {
        // fetchData(url)
        message.success(response?.apiMessage)
        const statusChangeRes = await getQueryFetch(filterDataRedux, url)
        // dispatch(filterData(statusChangeRes || []))
        manageSearch(statusChangeRes || [])
        dispatch(addCloseModal('switch'))
        return response
      }

      let errorMessages = ''
      if (Array.isArray(response?.apiErrorData)) {
        errorMessages = response?.apiErrorData
          .map((errorObject: any) => Object.values(errorObject).join(' '))
          .join(' ')
      } else if (typeof response?.data?.apiErrorData === 'string') {
        errorMessages = response?.data?.apiErrorData
      }
      else if (typeof response?.apiErrorData === 'string') {
        dispatch(addCloseModal('switch'))
        errorMessages = response?.apiErrorData
      }
      message.error(errorMessages || 'Something went wrong.')
      return response
    } catch (err) {
    }
  }
  const getExport = async (apiUrl: string, filterExport?: any, method?: string, fromImport: boolean = false) => {
    try {
      setLoading(true)
      const params = new URLSearchParams();
      for (const key in filterExport) {
        if (Array.isArray(filterExport[key])) {
          filterExport[key].forEach((value) => {
            params.append(key, value); // Append each array element
          });
        } else if (filterExport[key] !== undefined && filterExport[key] !== null && filterExport[key] !== "") { //check for undefined, null and empty string.
          params.append(key, filterExport[key]);
        }
      }
      const queryString = params.toString();
      const urlWithParams = queryString && apiUrl?.includes('planning-logs/planning') ? `${API_URL.base}${apiUrl}/${filterExport?.planningLogId}` :
        queryString ? `${API_URL.base}${apiUrl}?${queryString}` : `${API_URL.base}${apiUrl}`
      const response = fromImport ? await axios({
        url: `${API_URL.base}${apiUrl}`,
        data: filterExport,
        method: method ? method : 'POST',
        responseType: 'blob',
      })
        : await axios({
          url: urlWithParams,
          method: method ? method : 'POST',
          responseType: 'blob',
        })
      if (response?.data) {
        message.success("The file has been exported successfully.")
        return response
      } else {
        message.error("Something went wrong")
      }
    } catch (err: any) {
      message.error(`${err?.response?.data?.message || 'Something went wrong'}`)
      return err
    }
  }

  const loginApiData = async (
    newItem: any,
    apiUrl: string,
  ) => {
    try {
      setLoading(true)

      const response: any = await service.makeAPICall({
        methodName: service.Methods.POST,
        apiUrl,
        body: newItem,
      })
      if (response) {
        return response
      } else {
      }

    } catch (err) {
    }
  }


  const commanUserRoleManagement = async (key: any, url?: any) => {
    try {
      setLoading(true)
      const response: any = await service.makeAPICall({
        methodName: service.Methods.GET,
        apiUrl: url,
      })
      if (response?.apiStatus) {
        dispatch(reduxSliceData({ key: key, data: response?.apiData || [] }))
        dispatch(reduxSliceData({ key: 'userRoleFilterData', data: response?.apiData || [] }))
      }

    } catch (err) {
      console.error('commanUserRoleManagement', err)
    }
  }



  return {
    loading,
    listData,
    getListData,
    fetchData,
    getItemById,
    addData,
    loginApiData,
    updateData,
    deleteItem,
    commonAPI,
    getQueryFetch,
    getShopData,
    updateShopData,
    importFile,
    fileDownload,
    commonSwitch,
    getExport,
    addProductionPlanning,
    importPartFile,
    updateDowntimeStatus,
    commanUserRoleManagement,
    getDashboardListData,
    getFilesDownload
  }
}

export default useFetchData
