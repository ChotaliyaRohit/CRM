import React, { useEffect, useMemo, useRef, useState } from 'react'
import {
  Form,
  Button,
  DatePicker,
  Flex,
  TimePicker,
  Select,
  message,
  Input,
} from 'antd/es'
import { useDispatch, useSelector } from 'react-redux'
import { debounce } from 'lodash'

import useFetchData from '@/utils/api/customFetchData'
import InputBox from '@/component/commons/commonInput/Input'
import SelectBox from '@/component/commons/selectbox/selectbox'
import { refreshIcon, searchIcon } from '@/utils/icons/icons'
import { usePathname } from 'next/navigation'
import { SPACE_REGEXP } from '@/utils/regExp'
import service from '../service/service'
import { reduxSliceData, exportFilterData, filterData, pagination } from '@/redux/features/reduxData'

interface FilterProps {
  data: any
  setFilterData?: any
  url?: string
  searchData?: any
  exportUrl?: any
  setTableKey?: any
}

const Filter: React.FC<FilterProps> = ({ setTableKey, data, url, searchData }: any) => {
  const usePathName = usePathname();

  const activeTab = useSelector((state: any) => state.currentActiveTab)

  const tableData = useSelector((state: any) => state.tableData)
  const { machinePlanningData, hmiOfflineData, isAdded = false, filterDataMachineshopPlanning = null, fromDashboard = null } = useSelector(
    (state: any) => state.reduxData
  )
  const { getQueryFetch, getShopData, fetchData }: any = useFetchData()
  const pathname = usePathname();

  const dispatch = useDispatch()
  const [isButtonDisabled, setIsButtonDisabled] = useState(true)

  const [searchKeyword, setSearchKeyword] = useState('')
  const [filteredData, setFilteredData] = useState([])
  const [datas, setDatas] = useState(data)
  const [selectedDateType, setSelectedDateType] = useState<string | null>(null);
  const [selectedDateRange, setSelectedDateRange] = useState<any>(null);
  const commonPagination = useSelector((state: any) => state.pagination)
  // Initialize the form instance
  const [form] = Form.useForm()

  const onFinish = async (data: any) => {
    dispatch(reduxSliceData({ key: 'machinePlanningData', data: data }));

    const queryParams: any = Object.fromEntries(
      Object.entries(data).filter(([_, value]) => value !== undefined && value !== '' && value !== null),
    )
    const hasValue = Object.values(data).some((value) => {
      if (Array.isArray(value)) {
        return value.some(
          (item) => item !== undefined && item !== null && item !== ''
        );
      }
      return value !== undefined && value !== null && value !== '';
    });
    if (!hasValue) {
      // if (!isWarningShown) {
      message.warning('Please enter data in at least one field before searching');
      //   setIsWarningShown(true);
      // }
      return
    }


    try {
      const queryParam = {
        ...queryParams,
        ...(queryParams?.hasOwnProperty('startDate') ||
          queryParams?.hasOwnProperty('endDate')
          ? {
            startDate: queryParams?.endDate?.[0]
              ? queryParams?.endDate[0].format('YYYY-MM-DD')
              : '',
            endDate: queryParams?.endDate?.[1]
              ? queryParams?.endDate?.[1].format('YYYY-MM-DD')
              : '',
          }
          : {}),
        ...(queryParams.hasOwnProperty('dateTimeRange') ? {
          startDate: queryParams?.dateTimeRange?.[0]
            ? queryParams?.dateTimeRange?.[0]?.format('YYYY-MM-DD HH:mm:ss')
            : '',
          endDate: queryParams?.dateTimeRange?.[1]
            ? queryParams?.dateTimeRange?.[1]?.format('YYYY-MM-DD HH:mm:ss')
            : '',
        } : {}),

        ...(queryParams.empType === 'Supervisor' ? { supervisor: true } : {}),
        ...(queryParams.empType === 'Operator' ? { isOperator: true } : {}),
        ...(queryParams.empType === 'AssistantManager' ? { assistantManager: true }
          : {}),
      }


      // return 
      dispatch(exportFilterData(queryParams))
      if (usePathName === '/manage-planning-log') {
        const body = {
          "pageIndex": 1,
          "pageSize": 10,
          "userName": queryParam.createdBy,
          "startDate": queryParam.startDate,
          "endDate": queryParam.endDate,
          "callType": queryParam.callType,

        }
        const getManagePlanningLogData = await getShopData(body, url);
        if (getManagePlanningLogData != null) {
          dispatch(reduxSliceData({ key: 'planningLogFilter', data: body }));
          dispatch(reduxSliceData({ key: 'getManagePlanningLog', data: getManagePlanningLogData }));
        } else {
          dispatch(reduxSliceData({ key: 'planningLogFilter', data: null }));
        }

      }

      else {
        const dataFilter = await getQueryFetch(queryParam, url);
        const dataArray: any = Array.isArray(dataFilter)
          ? dataFilter
          : dataFilter
            ? [dataFilter]
            : []

        dispatch(filterData(dataArray))
      }
    } catch (error) {
      console.error('Error fetching data:', error)
    }
  }

  const debouncedSearch = useMemo(
    () =>
      debounce((keyword) => {
        const results = searchData?.filter(
          (item: any) =>
            item?.partNo?.toLowerCase().includes(keyword.toLowerCase()) ||
            item?.partName?.toLowerCase().includes(keyword.toLowerCase()),
        )
        setFilteredData(results)
      }, 300),
    [searchData],
  )
  useEffect(() => {
    if (fromDashboard && fromDashboard?.filteredDate && pathname === '/machine-shop-planning') {
      const { startDate = null, endDate = null } = fromDashboard?.filteredDate ? fromDashboard?.filteredDate : {};
      form.setFieldsValue({ 'endDate': [startDate, endDate] });
      setSelectedDateRange([startDate, endDate]);
      setIsButtonDisabled(false)
    }
  }, [fromDashboard?.filteredDate, form, pathname]);
  useEffect(() => {
    if (searchKeyword) {
      debouncedSearch(searchKeyword)
    } else {
      setFilteredData(searchData)
    }
  }, [searchKeyword, debouncedSearch, searchData])

  const handleSearch = (value: any) => {
    setSearchKeyword(value)
  }

  useEffect(() => {
    if (
      machinePlanningData &&
      typeof machinePlanningData === 'object' &&
      Object.keys(machinePlanningData).length > 0 &&
      Object.values(machinePlanningData).some(value => value !== undefined && value !== "")
    ) {
      // && isButtonDisabled === true
      // if (usePathName === '/machine-shop-planning') {
      //   onFinish(machinePlanningData);
      // }
    }


  }, [activeTab, machinePlanningData]);


  const handleValuesChange = async (changedValues: any, allValues: any) => {

    const hasValue = Object.values(allValues).some((value) => {
      if (Array.isArray(value)) {
        return value.some(
          (item) => item !== undefined && item !== null && item !== ''
        );
      }
      return value !== undefined && value !== null && value !== '';
    });

    setIsButtonDisabled(!hasValue)
    if (!hasValue) {
      dispatch(exportFilterData([]));
      dispatch(filterData(tableData));
      dispatch(reduxSliceData({ key: 'isResetFilter', data: true }));
      if (usePathName == '/hmi-offline') {
        //COMMENTED FOR NOW::
        // dispatch(reduxSliceData({ key: 'filterHmiOfflineData', data: null }));
        dispatch(reduxSliceData({ key: 'updatedHmiOfflineData', data: hmiOfflineData }));
        return
      }
      else if (usePathName === '/machine-shop-planning') {
        dispatch(reduxSliceData({ key: 'filterDataMachineshopPlanning', data: {} }));
        dispatch(reduxSliceData({ key: 'machinePlanningData', data: {} }));

      }
      if (tableData?.length == 0) {
        await fetchData(url);
      }
      else if (hasValue === false) {
        if (url == "production-planning") {
          dispatch(reduxSliceData({ key: 'planningModalClose', data: true }))
        } else {
          await fetchData(url);
        }
      }

    } else {
      dispatch(reduxSliceData({ key: 'isResetFilter', data: false }));

    }
  };
  useEffect(() => {
    isAdded && handleReset(true);
  }, [isAdded]);

  const handleReset = (fromAddition = false) => {
    form.resetFields()
    if (usePathName == '/machine-shop-planning') {
      dispatch(reduxSliceData({ key: 'filterDataMachineshopPlanning', data: null }));
      dispatch(reduxSliceData({ key: 'planningModalClose', data: true }))
      setTableKey((prev: number) => prev + 1);
    }
    else if (usePathName == '/manage-planning-log') {
      dispatch(reduxSliceData({ key: 'planningLogFilter', data: null }));
      dispatch(reduxSliceData({ key: 'getManagePlanningLog', data: null }));
      dispatch(pagination({ pageSize: process.env.NEXT_PUBLIC_TABLE_PAGE, pageIndex: 1 }));
    }
    else if (usePathName == '/hmi-offline') {
      dispatch(reduxSliceData({ key: 'filterHmiOfflineData', data: null }));
      // dispatch(reduxSliceData({ key: 'updatedHmiOfflineData', data: hmiOfflineData }));
    } else {
      if (url === 'work-centers') {
        getQueryFetch(commonPagination, service?.API_URL?.manageworkcenter?.listing, true)
      }
      else {

        fetchData(url);
      }
    }
    setIsButtonDisabled(true) // Disable the search button after reset
    !fromAddition && dispatch(exportFilterData(tableData))
    dispatch(exportFilterData([]))
    dispatch(reduxSliceData({ key: 'machinePlanningData', data: undefined }));
    setSelectedDateRange(null);
    setSelectedDateType(null);
    dispatch(reduxSliceData({ key: 'isResetFilter', data: true }));
    dispatch(reduxSliceData({ key: 'isAdded', data: false }))

  }

  const validateInput = (_: any, value: any) => {
    if (!value || /^[0-9\-,]*$/.test(value)) {
      return Promise.resolve();
    }
    return Promise.reject(new Error('Only numbers, hyphens, and commas are allowed!'));
  };

  const handleInputChange = (e: any) => {
    const sanitizedValue = e.target.value.replace(/[^0-9\-,]/g, ''); // Remove invalid characters
    e.target.value = sanitizedValue; // Update the input value
  };


  useEffect(() => {
    const input: any = document.querySelector('.ant-select-selection-search-input');
    if (input) {
      input.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      if (input) {
        input.removeEventListener('keydown', handleKeyDown);
      }
    };
  }, []);

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === ' ') {
      e.preventDefault(); // Block space
    }
  };

  return (
    <Form
      form={form}
      layout="vertical"
      className="main-form"
      onFinish={onFinish}
      onValuesChange={handleValuesChange}
    >
      <div className={usePathName.includes('hmi-offline') ? "grid grid-cols-3 gap-4" : "grid grid-cols-4 gap-4"}>
        {datas?.map((item: any, index: any) => {
          return (
            <div className="ml-2 md:ml-0 sm:ml-0" key={index}>
              {item.type === 'text' && item.showSearch === true ? (
                <Form.Item
                  label={item.displayName}
                  name={item.name}
                  className="form-item select-search"
                  rules={[
                    {
                      validator: (_, value) =>
                        !value?.some((val: string) => /^\s/.test(val))
                          ? Promise.resolve()
                          : Promise.reject(new Error("Leading spaces are not allowed")),
                    },
                  ]}
                >
                  <Select
                    onChange={(value) => {
                      if (value?.length === 0) {
                        setFilteredData(searchData);
                      }
                      // setSearchKeyword('')
                    }}
                    allowClear
                    showSearch
                    placeholder="Search "
                    defaultActiveFirstOption
                    suffixIcon={null}
                    className="form-multi-select"
                    mode="multiple"
                    notFoundContent={null}
                    filterOption={false}
                    // searchValue={searchKeyword}
                    onSearch={(value) => {
                      const cleaned = value.replace(SPACE_REGEXP, '');
                      handleSearch(cleaned);
                    }}
                    // onMouseEnter={(e) => {
                    //     setFilteredData(searchData);
                    // }}
                    options={filteredData?.map((item: any) => ({
                      value: item.partId,
                      label: `${item.partNo} - ${item.partName}`,
                    }))}
                    onBlur={() => {
                      // Reset filtered data when the dropdown loses focus
                      setFilteredData(searchData);
                    }}

                  />
                </Form.Item>
              ) : item.type === 'number' ? (
                <Form.Item
                  label={item.displayName}
                  name={item.name}
                  className="form-item">
                  <Input
                    onKeyDown={(e) => {
                      if (e.key === ' ' || e.key === 'Spacebar') {
                        e.preventDefault();
                      }
                    }}
                    onPaste={(e) => {
                      e.preventDefault(); // Prevent default paste behavior
                      const pastedText = e.clipboardData.getData('text');
                      const sanitized = pastedText.replace(/[^0-9,\-]/g, ''); // Allow only 0-9, comma, hyphen
                      form.setFieldsValue({ [item.name]: sanitized });
                      setIsButtonDisabled(false)
                    }}
                    onChange={(e) => {
                      const sanitized = e.target.value.replace(/[^0-9,\-]/g, ''); // Remove anything not 0-9, comma, or hyphen
                      form.setFieldsValue({ [item.name]: sanitized });
                    }}
                    placeholder={item?.placeholder}
                  />
                </Form.Item>
              ) : item.type === 'text' && !item?.allowNumberWithText ? (
                <InputBox
                  label={item.displayName}
                  name={item.name}
                  inputPlaceholder={item.placeholder}
                  validateAsNumber={false}
                  validateAsString={false}
                  form={form}
                  setIsButtonDisabled={setIsButtonDisabled}
                />
              ) : item.type === 'text' && item?.allowNumberWithText ? (
                <InputBox
                  label={item.displayName}
                  name={item.name}
                  inputPlaceholder={item.placeholder}
                  validateAsNumber={false}
                  validateAsString={false}
                  rules={[{ validator: validateInput }]}
                />

              ) : item.type === 'date' ? (
                <Form.Item
                  label={item.displayName}
                  name={item.name}
                  className="form-item"
                >
                  <DatePicker
                    format="DD-MMM-YYYY"
                    className="date-picker"
                    placeholder={item?.placeholder}
                    showTime={item?.format}
                    disabled={item?.disable ? item?.disable : false}
                  />
                </Form.Item>
              ) : item.type === 'dateRange' ? (
                <Form.Item
                  label={item.displayName}
                  name={item.name}
                  className="form-item"
                  rules={selectedDateType && item.name == 'dateTimeRange' ? [{ required: true, message: `Please select a date range.` }] : []}
                >
                  <DatePicker.RangePicker
                    format={!item?.format ? "DD-MMM-YYYY" : "DD-MMM-YYYY HH:mm:ss"}
                    className="date-picker"
                    placeholder={
                      item?.placeholder
                        ? item?.placeholder
                        : ['Start Date', 'End Date']
                    }
                    showTime={item?.format}
                    disabled={item?.disable ? item?.disable : false}
                    onChange={(dates) => {
                      form.setFieldsValue({ [item.name]: dates })
                      if (item.name == 'dateTimeRange') {
                        dates ? setSelectedDateRange(dates) : setSelectedDateRange(null);
                        form.validateFields(['dateTypes']);
                      }
                    }}
                  />
                </Form.Item>
              ) : item.type === 'time' ? (
                <Form.Item
                  label={item.displayName}
                  name={item.name}
                  className="form-item"
                >
                  <TimePicker className="date-picker" />
                </Form.Item>
              ) : item.type === 'selectbox' ? (
                <SelectBox
                  selectDefaultValue={item.name == 'dateTypes' ? null : "ALL"}
                  label={item.displayName}
                  name={item.name}
                  keyField={item.keyField}
                  valueField={item.valueField}
                  mode={false}
                  selectOptions={item.options}
                  selectPlaceholder={item.placeholder}
                  handleMultiSelectChange={(value: any) => {
                    form.setFieldsValue({ [item.name]: value })
                    if (item.name == 'dateTypes') {
                      value ? setSelectedDateType(value) : setSelectedDateType(null);
                      form.validateFields(['dateTimeRange']); // Trigger validation for 'dateRange'
                    }
                  }}
                  rules={selectedDateRange && item.name == 'dateTypes' ? [{ required: true, message: `Please select date type.` }] : []}
                />
              ) : null}
            </div>
          )
        })}
      </div>
      <div className="mt-[20px]">
        <Flex className="gap-4">
          <Button
            type="primary"
            htmlType="submit"
            // className={`btn-main ${isButtonDisabled ? 'disable-btn' : ''}`}
            className="btn-main"
          // disabled={isButtonDisabled}
          >
            {searchIcon} Search{' '}
          </Button>
          <Button
            type="primary"
            htmlType="button"
            className="btn-main"
            onClick={() => handleReset(false)}
            disabled={isButtonDisabled}
          >
            {refreshIcon} Reset{' '}
          </Button>
        </Flex>
      </div>
    </Form>
  )
}

export default Filter
