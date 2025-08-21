import dayjs from 'dayjs'
import { message } from 'antd/es'
import Link from 'next/link'
import {
  BuyingIcons,
  CategorieIcon,
  DashboardIcons,
} from '../icons/icons'
import service from '@/component/commons/service/service'


export const setCookie = (name: string, value: string, days?: number): void => {
  let expires = ''
  if (days) {
    const date = new Date()
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000)
    expires = `; expires=${date.toUTCString()}`
  }
  document.cookie = `${name}=${value}${expires}; path=/; localhost` // Simplified concatenation
}
export const isResetTokenAvailable = (searchParams: any) => {
  const pp = searchParams?.get('c');
  return pp;

}
export const onlyAllowNumber = (evt: string): string => {
  const numValue = evt.replace(/[^0-9.]/g, '')
  return numValue
}
export const formatDateTime = (dateTime: string | null | undefined) => {
  if (!dateTime) {
    return ''
  }
  return dayjs(dateTime).format('DD-MMM-YYYY HH:mm:ss')
}

export const extractTime = (datetime: string) => {
  return dayjs(datetime).format('HH:mm:ss')
}
export const formatDate = (dateString: string): string | null => {
  if (!dateString) {
    return null;
  }
  const date = new Date(dateString)
  const year = date.getFullYear()
  const month = `0${date.getMonth() + 1}`.slice(-2) // Add leading zero
  const day = `0${date.getDate()}`.slice(-2) // Add leading zero
  return `${year}-${month}-${day}`
}

export const CurrentDate = (date: any) => {
  const d = new Date(date)
  const year = d.getFullYear()
  const month = `0${d.getMonth() + 1}`.slice(-2) // Add 1 to month since getMonth() is zero-based
  const day = `0${d.getDate()}`.slice(-2)

  return `${year}-${month}-${day}`
}

export const trimValues = (obj: any) => {
  const trimmedObj: any = {}
  for (const key in obj) {
    if (typeof obj[key] === 'string') {
      trimmedObj[key] = obj[key].trim()
    } else if (
      typeof obj[key] === 'object' &&
      obj[key] !== null &&
      !Array.isArray(obj[key])
    ) {
      trimmedObj[key] = trimValues(obj[key]) // Recursively trim nested objects
    } else {
      trimmedObj[key] = obj[key]
    }
  }
  return trimmedObj
}
export const getCookie = (name: string): string | null => {
  const nameEQ = `${name}=`
  if (typeof document !== 'undefined') {
    const ca = document.cookie.split(';')
    for (let i = 0; i < ca.length; i += 1) {
      let c = ca[i]
      while (c.charAt(0) === ' ') c = c.substring(1)
      if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length)
    }
  }
  return null
}
export const clearCookie = (name: string): void => {
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`
}

export const formatPathname = (pathname: any) => {
  return pathname
    .replace(/^\/+/, '') // Remove leading slashes
    .replace(/-/g, ' ') // Replace all hyphens with spaces
    .split(' ')
    .map((word: any) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export function convertDateTime(dateTimeString: any) {
  const date = new Date(dateTimeString)
  const day = date.getDate().toString().padStart(2, '0')
  const month = (date.getMonth() + 1).toString().padStart(2, '0') // Months are 0-based
  const year = date.getFullYear()
  const hours = date.getHours()
  const minutes = date.getMinutes().toString().padStart(2, '0')

  // Determine AM/PM
  const amPm = hours >= 12 ? 'PM' : 'AM'
  const displayHours = hours % 12 || 12 // Convert 24-hour time to 12-hour format

  // Format the date and time
  return `${day}/${month}/${year} ${displayHours}:${minutes} ${amPm}`
}


export const commonSorter = (key: string) => (a: any, b: any) => {
  const valueA = a[key] ? String(a[key]) : ''
  const valueB = b[key] ? String(b[key]) : ''
  return valueA.localeCompare(valueB)
}

export const formatTime = (dateString: string): string => {
  const date = new Date(dateString)

  const hours = date.getUTCHours()
  const minutes = date.getUTCMinutes()

  // Convert hours to 12-hour format
  const period = hours >= 12 ? 'PM' : 'AM'
  const formattedHours = hours % 12 || 12 // Convert 0 to 12 for 12 AM/PM
  const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes

  return `${formattedHours}:${formattedMinutes} ${period}`
}

export const ActiveDataGet = (data: any, id: any, name: any) => {
  return data
    ?.filter((cell: any) => cell?.status === true)
    .map((cell: any) => ({
      [id]: cell[id],
      [name]: cell[name],
    }))
}

export const convertPathToTitle = (path: any) => {
  const parts = path.replace(/^\//, '').split('-')
  const title = parts
    .map((part: any) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ')
  return title
}
export const capitalizeFirstLetter = (string: string) => {
  return string?.charAt(0).toUpperCase() + string?.slice(1)
}

export const convertNumericStringsToNumbers = (obj: any) => {
  const newObj = Array.isArray(obj) ? [] : { ...obj }

  for (const key in newObj) {
    if (typeof newObj[key] === 'object' && newObj[key] !== null) {
      // Skip File objects
      if (newObj[key] instanceof File) continue
      newObj[key] = convertNumericStringsToNumbers(newObj[key]) // Recursively copy and convert
    } else if (
      !isNaN(newObj[key]) &&
      newObj[key] !== null &&
      newObj[key] !== ''
    ) {
      if (
        key === 'programName' ||
        key === 'partNo' ||
        key === 'operationName' ||
        key === 'drawingNo'
      ) {
        newObj[key] = newObj[key].toString()
      } else {
        newObj[key] = Number(newObj[key])
      }
    }
  }

  return newObj // Return the new object

  // for (const key in obj) {
  //   if (typeof obj[key] === 'object' && obj[key] !== null) {
  //     // Skip File objects
  //     if (obj[key] instanceof File) continue;
  //     convertNumericStringsToNumbers(obj[key]);
  //   } else if (!isNaN(obj[key]) && obj[key] !== null && obj[key] !== '') {
  //     if (key === 'programName' || key === 'partNo' ||key === 'operationName' || key === 'drawingNo' ) {
  //       obj[key] = obj[key].toString();
  //     } else {
  //       obj[key] = Number(obj[key]);
  //     }
  //   }
  // }
}

export const partPreProcessesArray = (arr: any) => {
  if (!Array.isArray(arr)) return []

  const allFieldsEmpty = arr.every((obj: any) => {
    if (obj && typeof obj === 'object') {
      return Object.values(obj).every(
        (value) => value === '' || value === undefined,
      )
    }
    return false
  })

  if (allFieldsEmpty) return []

  return arr.map((obj: any) => {
    const { preProcessName, functionName, ...rest } = obj
    return rest
  })
}

export const transformData = (data: any) => {
  const ensureArray = Array.isArray(data) ? data : [data]
  return ensureArray.map((part) => (
    {
      ...part,
      cellId: part.cellId ? part.cellId : null,
      partOperations: part?.partOperations?.filter((operation: any) => !isNaN(operation?.operationLabel))?.map((operation: any) => ({
        ...operation,
        operationLabel: Number(operation?.operationLabel),
        // drawingFile: operation?.drawingFile ? operation?.drawingFile : '',
        drawingFile: null,
        partOperationWorkCenters: operation?.partOperationWorkCenters?.map(
          (workCenter: any) => ({
            ...workCenter,
            // poWorkCenterId: 0,
            partOperationId: operation?.partOperationId ? operation?.partOperationId : 0,
            fixtureSetupTime: workCenter.fixtureSetupTime || 0,
            toolSetupTime: workCenter.toolSetupTime || 0,
            partLoadingTime: workCenter.partLoadingTime || 0,
            partUnloadingTime: workCenter.partUnloadingTime || 0,
            fixtureUnloadingTime: workCenter.fixtureUnloadingTime || 0,
            transitTime: workCenter.transitTime || 0,
          }),
        ),
      })),

      partPreProcesses: partPreProcessesArray(part?.partPreProcesses),
    }))
}

export const transformedData = (data: any) => {
  return data?.length > 0 && data?.map((item: any, index: any) => ({
    key: index + 1,
    ...item,
  }))
}



const getTextFromLabel = (label: any): string => {
  if (typeof label === 'string') {
    return label
  }
  if (label?.props?.children) {
    return getTextFromLabel(label.props.children)
  }
  return ''
}

export const searchMenu = (menuItems: any, term: string): any => {
  const pp = menuItems
    ?.map((menuItem: any) => {
      const labelText = getTextFromLabel(menuItem.label)
      const titleMatch = labelText.toLowerCase().includes(term.toLowerCase())
      const childrenMatch = menuItem?.children?.[0]?.children
        ? searchMenu(menuItem.children?.[0].children as any, term)
        : []

      if (titleMatch || (childrenMatch && childrenMatch.length > 0)) {
        return {
          ...menuItem,
          children:
            childrenMatch.length > 0
              ? childrenMatch
              : menuItem?.children?.[0].children,
        }
      }
      return null
    })
    .filter(Boolean) as any

  return pp
}

export const getBase64 = (file: any) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result)
    reader.onerror = (error) => reject(error)
  })
}
export const validateNonNegativeInteger = (_: any, value: any) => {
  if (value === '') {
    return Promise.resolve() // Allow empty value
  }
  const isInteger = /^\d+$/.test(value)
  const isNegative = /^-/.test(value)
  if (!isInteger || isNegative) {
    return Promise.reject(
      new Error('The value must be a positive whole number greater than zero.'),
    )
  }
  return Promise.resolve()
}

export const validateNonNegative = (_: any, value: any) => {
  if (value === '' || value === undefined) {
    return Promise.resolve()
  }

  // const isInteger = /^\d+$/.test(value);
  const isInteger = Number.isInteger(Number(value))


  if (!isInteger || value <= 0) {
    // return Promise.reject(
    //   new Error('The value must be a positive whole number greater than zero.'),
    // )
  }
  return Promise.resolve()
}

export const dynamicMergeTime = (processTimes: any, times: any) => {
  if (!Array.isArray(processTimes) || processTimes.length === 0) {
    console.error('Invalid processTimes data')
    return [] // Return an empty array or handle the error as needed
  }

  const timeValues = processTimes[0] // Access the first object in the array
  return times.map((time: any) => {
    return {
      ...time,
      value: timeValues[time?.name] || 0,
      seqNo: timeValues?.seqNo || 1,
    }
  })
}

export const partWiseTimeCreate = (processTimesArray: any, seqNo: any, isBulkUpdateQty: any) => {
  const timeFields = [
    { name: 'fixtureSetupTime', display: 'Fixture Setup Time', status: false },
    { name: 'toolSetupTime', display: 'Tool Setup Time', status: false },
    { name: 'partLoadingTime', display: 'Part Loading Time', status: false },
    { name: 'cycleTime', display: 'Cycle Time', status: false },
    {
      name: 'partUnloadingTime',
      display: 'Part Unloading Time',
      status: false,
    },
    {
      name: 'fixtureUnloadingTime',
      display: 'Fixture Unloading Time',
      status: false,
    },
    { name: 'transitTime', display: 'Transit Time', status: false },
  ]

  const FilterTime = processTimesArray?.flatMap(({ seqNo, ...times }: any) =>
    timeFields
      .map(({ name, display }) => ({
        name,
        display,
        status: false,
        value: times[name],
        seqNo,
      })).filter((item) => {
        if (isBulkUpdateQty) {
          return (
            item.value !== 0 &&
            (item.name === 'fixtureSetupTime' || item.name === 'toolSetupTime')
          );
        } else {
          return item.value !== 0;
        }
      })
  )

  return FilterTime?.filter((item: any) => item?.seqNo === seqNo)
}

export const fixtureUnloadingAvalableCheck = (processTimesArray: any) => {
  if (!Array.isArray(processTimesArray) || processTimesArray.length === 0) {
    return []; // Return an empty array if input is not valid
  }

  const seqNo = processTimesArray?.[0]?.seqNo;

  const timeFields = [
    {
      name: 'fixtureUnloadingTime',
      display: 'Fixture Unloading Time',
      status: false,
    },
  ];

  const FilterTime = processTimesArray
    ?.filter((item) => item && typeof item === 'object') // Ensure item is an object
    .flatMap(({ seqNo, ...times }: any) =>
      timeFields
        .map(({ name, display }) => ({
          name,
          display,
          status: false,
          value: times?.[name], // Safely access times[name]
          seqNo,
        }))
        .filter((item) => item?.value !== 0)
    );

  return FilterTime?.filter((item: any) => item?.seqNo === seqNo);
};



export const extractErrorMessages = (errorObject: any) => {
  let messages = ''

  if (typeof errorObject === 'object' && errorObject !== null) {
    Object.values(errorObject).forEach((value) => {
      if (typeof value === 'object') {
        messages += extractErrorMessages(value) // Recursively traverse nested objects
      } else if (typeof value === 'string') {
        messages += value + ' ' // Add error message
      }
    })
  }
  return messages
}



export const getTimeDifference = (startDateTime: any, endDateTime: any) => {
  const startDate: any = new Date(startDateTime);
  const endDate: any = new Date(endDateTime);

  if (endDateTime) {
    const differenceInMs = endDate - startDate
    const differenceInSeconds = Math.floor(differenceInMs / 1000)
    const minutes = Math.floor(differenceInSeconds / 60)
    const seconds = differenceInSeconds % 60
    return `${minutes}m:${seconds ? seconds : '00'}s`
  }
  else {
    return `00 m:00 s`
  }
}

export const generateExportFilename = (
  fileExportName: string,
  type: string,
) => {
  const currentDate = new Date()
  const day = String(currentDate.getDate()).padStart(2, '0')

  const month = String(currentDate.getMonth() + 1).padStart(2, '0') // Months are 0-based, so add 1
  const year = currentDate.getFullYear()
  const hours = String(currentDate.getHours()).padStart(2, '0')
  const minutes = String(currentDate.getMinutes()).padStart(2, '0')
  const seconds = String(currentDate.getSeconds()).padStart(2, '0')
  const milliseconds = String(currentDate.getMilliseconds()).padStart(4, '0') // Ensures 4-digit milliseconds

  const formattedDate = `${fileExportName}/${day}/${month}/${year} ${hours}:${minutes}:${seconds}.${milliseconds}.${type}`

  return formattedDate
}

// check path and redirect to current path
export const checkValidPath = (currentPath: string, sidebarMenu: any) => {
  if (Array.isArray(sidebarMenu)) {
    for (let menuItem of sidebarMenu) {
      if (menuItem?.forms) {
        for (let subItem of menuItem?.forms) {
          if (subItem?.formLink === currentPath) {
            return true // Return true if any subMenu link matches the current path
          }
        }
      }
    }
    return false // Return false if no match is found
  }
}

export const getCurrentDate = () => {
  const today = new Date()
  const options: any = { day: '2-digit', month: 'short', year: 'numeric' } // Format options
  return today.toLocaleDateString('en-GB', options).replace(',', '')
}


export const apiCallCommon = async (response: any, apiUri?: string) => {
  // Default message for error handling
  let errorMessages = ''
  // Extract the error data from the response object
  const apiErrorData = response?.data?.apiErrorData || response?.apiErrorData

  // Handle different formats of apiErrorData
  if (typeof apiErrorData === 'string') {
    errorMessages = apiErrorData
    message.error(errorMessages || 'An error occurred.')
  } else if (Array.isArray(apiErrorData)) {
    // Join array messages with a new line separator instead of a comma
    const errorList = apiErrorData.map((errorObject: any) => {
      const key = Object.keys(errorObject)[0]
      const value = Object.values(errorObject)[0]

      // If there is a key and value, format the message accordingly
      return key && value ? `${value}` : value
    })

    errorMessages = errorList.join('\n') // Join with a newline

    // Remove any remaining commas in the error messages (if any)
    errorMessages = apiUri && apiUri?.includes('work-centers') ? errorMessages : errorMessages.replace(/,/g, ' ')

    // Display the formatted error messages
    message.error(errorMessages)
  } else {
    message.error('An error occurred.')
  }
}

export const sidebarListArrayCreate = async (
  rolePermiListing: any,
  handleMenuItemClick: any,
) => {
  return await rolePermiListing.map((item: any) => ({
    key: `sub${item.formGroupId}`,
    label: item.formGroupName,
    icon: item.icon,
    children: [
      {
        key: `g${item.formGroupId}`,
        type: 'group',
        children: item?.forms?.map((subItem: any) => ({
          key: subItem?.formLink,
          label: (
            <Link href={subItem?.formLink} prefetch={false}>
              {subItem?.displayName}
            </Link>
          ),
          link: subItem.formLink,
          onClick: () => handleMenuItemClick(subItem?.formLink),
        })),
      },
    ],
  }))
}

export const mapWorkCenters = async (apiData: any[]) => {
  return apiData?.map((item: any) => ({
    workCenterId: item?.workCenterId,
    workCenterName: item?.workCenterName,
    unitName: item?.unitName,
    status: item?.status,
    machineMainCategory: item?.machineMainCategory
  }))
}


export const sidebarIcon = (name: string) => {
  switch (name) {
    case 'Master':
      return <CategorieIcon />
    case 'Dashboard':
      return <DashboardIcons />
    case 'Buying':
      return <BuyingIcons />
    case 'CRM':
      return <BuyingIcons />
    case 'Selling':
      return <BuyingIcons />
    case 'Stock':
      return <BuyingIcons />
    case 'Unit of measure':
      return <BuyingIcons />
    default:
      return null // Return null if no match
  }
}

export function convertToHoursAndMinutes(Minutes: number) {
  if (!Number.isFinite(Minutes)) {
    return { hours: 0, minutes: 0 };
  }
  const hours = Math.floor(Minutes / 60);
  const minutes = Minutes % 60;
  return { hours, minutes };
}

export function convertTimeToMinutes(timeString: any) {
  // Split the time string into hours, minutes, and seconds
  const [hours, minutes, seconds] = timeString.split(':').map(Number);
  // Convert hours to minutes and add the minutes portion
  const totalMinutes = hours * 60 + minutes;

  return totalMinutes;
}

export const parseApiErrorData = (apiErrorData: any) => {
  let flatErrorData: any[] = [];

  // Case 1: If apiErrorData is an array of strings like ["RowNumber 4: some error", ...]
  if (Array.isArray(apiErrorData)) {
    flatErrorData = apiErrorData.map((error: string, index: number) => {
      const [rowNumber, message] = error.split(":");
      return {
        key: index,
        rowNumber: rowNumber?.trim() || "Unknown Row",
        message: message?.trim() || "Unknown Error",
      };
    });
  }

  // Case 2: If apiErrorData is an object like { "RowNumber 2:": ["error 1", "error 2"] }
  else if (typeof apiErrorData === "object" && apiErrorData !== null) {
    flatErrorData = Object.entries(apiErrorData).flatMap(([rowNumber, messages]: [string, any], index) => {
      if (Array.isArray(messages)) {
        return messages.map((msg, i) => ({
          key: `${index}-${i}`,
          rowNumber: rowNumber?.trim() || "Unknown Row",
          message: msg?.trim() || "Unknown Error",
        }));
      }
      return [];
    });
  }

  return flatErrorData;
};
export const rolePermiListArray = (fieldPermissions: any, fieldName: any) => {
  return true
  const fieldMapping = new Map<string, string>([
    ['U', 'Update Form'],
    ['D', 'Delete Form'],
    ['I', 'Insert Form'],
    ['S', 'Show All Units'],
    ['UU', 'Update Units'],
    ['UMMC', 'Update Machine Main Category'],
    ['UWC', 'Update Work Center'],
    ['UDC', 'Update Downtime Category'],
    ['CPP', 'Change PO Priority'],
    ['PA', 'PO Accept'],
    ['PH', 'PO Hold'],
    ['PM', 'PO MoveOn'],
    ['PR', 'PO Reject'],
    ['PU', 'PO Unhold'],
    ['A', 'Analyze'],
    ['SF', 'Simulate'],
    ['CS', 'Change Status'],
    ['UO', 'Update Operation'],
    ['UC', 'Update Cell'],
    ['PS', 'PO Split'],
    ['UL', 'Update Line'],
    ['RS', 'Run Schedule'],
    ['HRQ', 'HMI Recevied Qty'],
    ['PQC', 'Perform QC'],
    ['RT', 'Running Tab'],
    ['UPT', 'Unplanned PO Tab'],
    ['QT', 'Queue Tab'],
    ['PT', 'Plan Tab'],
    ['CT', 'Completed Tab'],
    ['HT', 'Hold Tab'],
    ['PDT', 'Pending Tab'],
    ['REJT', 'Rejected Tab'],
    ['RT', 'Running Tab'],
    ['UAC', 'Update Algorithm Configuration'],
    ['dashboard', 'View Form'],
  ]);

  const fieldType = fieldMapping.get(fieldName);
  if (!fieldType) return false;

  return fieldPermissions?.some(
    (item: any) => item?.fieldName === fieldType && item?.status === true,
  );
};
export const formatModuleName = (moduleName: string = ""): string => {
  return moduleName
    .replace(/[-_]/g, " ")                // Replace - and _ with space
    .split(" ")                           // Split into words
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each
    .join(" ");                           // Join back into a string
}

export const validatePhoneNumber = (value: string) => {
  if (!value) return Promise.resolve();
  if (/^[0-9]*$/.test(value)) {
    return Promise.reject(new Error('Please enter a valid number.'));
  }
  const digitsOnly = value.replace(/[^0-9]/g, '');
  if (digitsOnly.length < 8) {
    return Promise.reject(new Error('Mobile number must be at least 8 digits.'));
  }
  if (digitsOnly.length > 16) {
    return Promise.reject(new Error('Mobile number cannot exceed 16 digits.'));
  }
  return Promise.resolve();
};
export const extractAndShowErrors = (error: any, defaultMsg: string) => {
  const errorData = error?.response?.data;

  // Handle `apiErrorData` like { "fieldName": ["error 1", "error 2"] }
  if (errorData?.apiErrorData && typeof errorData.apiErrorData === 'object') {
    const allMessages = Object.values(errorData.apiErrorData)
      .flat()
      .filter((msg) => typeof msg === 'string');

    if (allMessages.length > 0) {
      allMessages.forEach((msg: string) => message.error(msg));
      return;
    }
  }

  // If there's a generic message
  if (errorData?.apiMessage) {
    message.error(errorData.apiMessage);
    return;
  }

  // Fallback
  message.error(defaultMsg);
};

export const getApiUrlTabWise = (activeTabKey: string): string => {
  switch (activeTabKey) {
    case "lead-details":
      return service.API_URL.lead.details;
    case "lead-contacts":
      return service.API_URL.lead.contact;
    case "lead-image":
      return service.API_URL.lead.image;
    // case "supplier-contacts":
    //     return service.API_URL.supplier.contact;
    // case "catalog-product-details":
    //     return service.API_URL.catalogProduct.details;
    // case "catalog-product-key-features":
    //     return service.API_URL.catalogProduct.keyFeatures;
    // case "lead-contacts":
    //     return service.API_URL.lead.contacts;
    default:
      console.warn(`No API URL found for tab key: ${activeTabKey}`);
      return '';
  }
};
export const formatLeadDetailsPayload = (values: any, id: any, organizaionId: any) => {
  return {
    leadId: id,
    series: values.
      series,
    leadTypeId: values.leadTypeId,
    leadSourceAttributeId: values.leadSourceAttributeId,
    leadOwnerId: values.leadOwnerId,
    leadSourceId: values.leadSourceId,
    leadStatusId: values.leadStatusId,
    description: values.description,
    requirementTypes: ['catalog'],
    //  values.requirementTypes,
    // Array.isArray(values.requirementTypes)
    //   ? values.requirementTypes.join(", ")
    //   : values.requirementTypes,
    assignTo: values.assignTo ?? null,
    leadTemperature: values.leadTemperature,
    expectedClosingDate: values.expectedClosingDate,
    isActive: values.isActive,
    organization: {
      organizationId: organizaionId,
      name: values.name,
      annualRevenue: values.annualRevenue,
      noOfEmployees: values.noOfEmployees,
      fax: values.fax,
      industryId: values.industryId,
      marketSegmentId: values.marketSegmentId,
      isActive: true
    }
  };
};
