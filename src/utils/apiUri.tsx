const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
const baseUrlForSubscription = process.env.NEXT_PUBLIC_BASE_URL_SUBSCRIPTION;
const API_URL = {
  base: baseUrl,
  baseForSubscription: baseUrlForSubscription,
  refreshToken: {
    token: 'auth-user/refresh-token'
  },
  login: {
    listing: 'auth-user/Login',
    updatePassword: 'auth-user/change-password',
    resetPassword: 'auth-user/reset-password',
    forgotPassword: 'auth-user/forgot-password',
    adminChangePassword: 'auth-user/adminchange-password'
  },
  user: {
    listing: 'auth-user/GetAllUsers',
    update: 'auth-user/UpdateRegisterUser',
    delete: 'auth-user',
    changePassword: 'auth-user/change-password',
    import: 'auth-user/import'
  },
  dashboard: {
    quickStats: 'dashboard/production-planning-statistics',
    workcenterStatistics: 'dashboard/workcenter-type-statistics',
    downtimestatistics: 'dashboard/downtime-distribution-statistics',
    categorytatistics: 'dashboard/workcenter-category-statistics',
    monthlyQcCount: 'dashboard/monthly-qc-count',


  },
  roles: {
    listing: 'roles',
    add: 'roles',
    update: 'roles',
    delete: 'roles'
  },
  rolePermissions: {
    listing: 'role-permissions',
    getFormPermission: 'role-permissions/GetFormPermission',
    update: 'role-permissions/UpdateFormPermission',
    getFormId: 'role-permissions/GetFormWisePermission'
  },
  groupName: {
    listing: 'form-groups',
  },
  formfields: {
    listing: 'form-fields'
  },
  forms: {
    listing: 'forms'
  },

  register: {
    register: 'auth-user/Register',
  },
  machine: {
    listing: 'machines',
    add: 'machines',
    update: 'machines',
    getbyid: 'machines',
    import: 'machines/import',
    export: 'machines/export',
    history: 'machines/history',
  },

  machineShop: {
    listing: 'machine-shops',
    add: 'machine-shops',
    update: 'machine-shops',
    getbyid: 'machine-shops',
    import: 'machine-shops/import',
    export: 'machine-shops/export',
    history: 'machine-shops/history',
  },
  lineList: {
    listing: 'lines',
    add: 'lines',
    update: 'lines',
    getbyid: 'lines',
    import: 'lines/import',
    export: 'lines/export',
    history: 'lines/history',
  },
  cell: {
    listing: 'cells',
    add: 'cells',
    update: 'cells',
    getbyid: 'cells',
    delete: 'cells',
    import: 'cells/import',
    export: 'cells/export',
    getunitwisecell: 'cells/getunitwisecell',
    history: 'cells/history',
  },

  maincategories: {
    listing: 'machine-main-categories',
    add: 'machine-main-categories',
    update: 'machine-main-categories',
    getbyid: 'machine-main-categories',
    export: 'machine-main-categories/export',
    history: 'machine-main-categories/history',
    import: 'machine-main-categories/import',
  },
  managesubcategory: {
    listing: 'machine-sub-categories',
    add: 'machine-sub-categories',
    update: 'machine-sub-categories',
    getbyid: 'machine-sub-categories',
    export: 'machine-sub-categories/export',
    history: 'machine-sub-categories/history',
    import: 'machine-sub-categories/import',
  },
  manageworkcenter: {
    listing: 'work-centers',
    hmiListing: 'hmi/hmiworkcenters',
    add: 'work-centers',
    update: 'work-centers',
    getbyid: 'work-centers',
    import: 'work-centers/import',
    export: 'work-centers/export',
    getUnitWiseWorkCenters: 'work-centers/GetUnitWiseWorkCenters',
    history: 'work-centers/history',

  },
  machineMake: {
    listing: 'machine-makes',
    add: 'machine-makes',
    update: 'machine-makes',
    getbyid: 'machine-makes',
    export: 'machine-makes/export',
    history: 'machine-makes/history',
    import: 'machine-makes/import',
  },
  machineModel: {
    listing: 'machine-model',
    add: 'machine-model',
    update: 'machine-model',
    getbyid: 'machine-model',
    import: 'machine-model/import',
    export: 'machine-model/export',
    history: 'machine-model/history',

  },
  manageMakeMachine: {
    listing: 'MachineMakes/GetMachineMakes',
    add: '',
    update: '',
    getbyid: '',
  },
  dispatchTo: {
    listing: 'dispatch-tos',
    add: 'dispatch-tos',
    update: 'dispatch-tos',
    getbyid: 'dispatch-tos',
    export: 'dispatch-tos/export',
    import: 'dispatch-tos/import',
  },
  downTimeReason: {
    listing: 'downtime-category-reasons',
    add: 'downtime-category-reasons',
    update: 'downtime-category-reasons',
    getbyid: 'downtime-category-reasons',
    import: 'downtime-category-reasons/import',
    export: 'downtime-category-reasons/export',
    enabledisableworkcenter: 'downtime-category-reasons/enabledisableworkcenter',
    history: 'downtime-category-reasons/history',

  },
  workCenterdownTimeReason: {
    listing: 'work-centers/downtime-reasons',
    add: 'work-centers/downtime-reasons',
    update: 'work-centers/downtime-reasons',
    getbyid: 'work-centers/downtime-reasons',
    export: 'work-centers/downtime-reasons/export',
    history: 'work-centers/downtime-reasons/history',
    import: 'work-centers/import',
  },

  downTimeCategory: {
    listing: 'downtime-categories',
    add: 'downtime-categories',
    update: 'downtime-categories',
    getbyid: 'downtime-categories',
    export: 'downtime-categories/export',
    history: 'downtime-categories/history',
    import: 'downtime-categories/import',
  },
  unPlannedprdReasons: {
    listing: 'unplanned-production-reasons',
    add: 'unplanned-production-reasons',
    update: 'unplanned-production-reasons',
    getbyid: 'unplanned-production-reasons',
    export: 'unplanned-production-reasons/export',
    history: 'unplanned-production-reasons/history',
    import: 'unplanned-production-reasons/import',
  },

  interMediateProcesses: {
    listing: 'intermediate-processes',
    add: 'intermediate-processes',
    update: 'intermediate-processes',
    getbyid: 'intermediate-processes',
    export: 'intermediate-processes/export',
    history: 'intermediate-processes/history',
    import: 'intermediate-processes/import',
  },
  materialsCode: {
    listing: 'materials',
    add: 'materials',
    update: 'materials',
    getbyid: 'materials',
    export: 'materials/export',
    history: 'materials/history',
    import: 'materials/import',
  },

  supervisoursGroup: {
    listing: 'supervisor-groups',
    add: 'supervisor-groups',
    update: 'supervisor-groups',
    getbyid: 'supervisor-groups',
    export: 'supervisor-groups/export',
    history: 'supervisor-groups/history',
    import: 'supervisor-groups/import',
  },
  asstManagerMaster: {
    listing: 'employees',
    add: 'employees',
    update: 'employees',
    getbyid: 'employees',
    export: 'employees/export',
    history: 'employees/history',
    import: 'employees/import',
  },
  controllerMaster: {
    listing: 'machine-controllers',
    add: 'machine-controllers',
    update: 'machine-controllers',
    getbyid: 'machine-controllers',
    import: 'machine-controllers/import',
    export: 'machine-controllers/export',
    history: 'machine-controllers/history',
  },
  shiftmaster: {
    listing: 'Shifts/GetShifts',
    add: '',
    update: '',
    getbyid: '',
  },
  documentTypeMaster: {
    listing: 'document-types',
    add: 'document-types',
    update: 'document-types',
    getbyid: 'document-types',
    export: 'document-types/export',
    import: 'document-types/import',
  },
  holidays: {
    listing: 'holidays',
    add: 'holidays',
    update: 'holidays',
    getbyid: 'holidays',
    import: 'holidays/import',
    export: 'holidays/export',
    history: 'holidays/history',
  },
  hmiOffline: {
    listing: 'hmi/offline/production-orders',
    export: 'hmi/export/production',
    import: 'hmi/import',
    operationStatus: 'hmi/offline/update-po-operation-status'


  },
  manageMachine: {
    listing: 'machines',
    add: 'machines',
    update: 'machines',
    getbyid: 'machines',
    import: 'machines/import',
    export: 'machines/export',
    history: 'machines/history',
  },
  palletMaster: {
    listing: 'pallets',
    add: 'pallets',
    update: 'pallets',
    import: 'pallets/import',
    getbyid: 'pallets',
    history: 'pallets/history',
    export: 'pallets/export',
  },
  unitList: {
    listing: 'units',
    lookup: 'units/lookup',
    add: 'units',
    update: 'units',
    getbyid: 'units',
    import: 'units/import',
    export: 'units/export',
    history: 'units/history',
  },

  machineShopOf: {
    listing: 'machine-shop-ofs',
    add: 'machine-shop-ofs',
    update: 'machine-shop-ofs',
    import: 'machine-shop-ofs/import',
    getbyid: 'machine-shop-ofs',
    export: 'machine-shop-ofs/export',
    history: 'machine-shop-ofs/history',
  },
  weekoff: {
    listing: 'week-off',
    add: 'week-off',
    update: 'week-off',
    getbyid: 'week-off',
    history: 'week-off/history',
    export: 'week-off/export',
    import: 'week-off/import',
  },

  breakManagement: {
    listing: 'break-with-work-center-management/GetBreakWithWorkCenter',
    add: '',
    update: '',
    getbyid: '',
  },

  shiftManagement: {
    listing: 'shifts',
    add: 'shifts',
    update: 'shifts',
    getbyid: 'shifts',
    export: 'shifts/export',
    history: 'shifts/history',
    import: 'shifts/import',
  },
  specialWorking: {
    listing: 'special-working-days',
    add: 'special-working-days',
    update: 'special-working-days',
    getbyid: 'special-working-days',
    search: 'special-working-days/GetHolidaysAndWeekofs',
    export: 'special-working-days/export',
    history: 'special-working-days/history',
    import: 'special-working-days/import',
  },
  employees: {
    listing: 'employees',
    add: 'employees',
    update: 'employees',
    getbyid: 'employees',
    import: 'employees/import',
    export: 'employees/export',
    history: 'employees/history',
    customer: 'customers'
  },

  breakWithWorkCenterManagement: {
    listing: 'break-with-work-center-management/GetBreakWithWorkCenter',
    add: '',
    update: '',
    getbyid: '',
  },
  breakWithShiftManagement: {
    listing: 'breaks',
    add: 'breaks',
    update: 'breaks',
    getbyid: 'breaks',
    export: 'breaks/export',
    history: 'breaks/history',
    import: 'breaks/import',
  },
  dailyProductionMail: {
    listing: 'daily-production-mail-logs',
    add: 'daily-production-mail-logs',
    update: 'daily-production-mail-logs',
    getbyid: 'daily-production-mail-logs',
    export: 'daily-production-mail-logs/export',
    history: 'daily-production-mail-logs/history',
    import: 'daily-production-mail-logs/import',
  },
  common: {
    listing: 'common',
    donwloadTemplate: 'common/download-template',
    hmiTemplate: 'hmi/offline/export',
    downloadPlaygroud: 'common/download-scheduling',
    latestdownloadPlaygroud: 'files/playground',
    planningDownload: 'planning-logs/planning'
  },
  hmiBadgeList: {
    listing: 'hmibadges',
    add: 'hmibadges',
    update: 'hmibadges',
    getbyid: 'hmibadges',
    export: 'hmibadges/export',
    history: 'hmibadges/history',
    import: 'hmibadges/import',
  },
  badgeDocument: {
    listing: 'badge-documents',
    add: 'badge-documents',
    update: 'badge-documents',
    getbyid: 'badge-documents',
    file: 'badge-documents/File',
    export: 'badge-documents/export',
    history: 'badge-documents/history',
    import: 'badge-documents/import',
  },
  planningLogs: {
    listing: 'planning-logs/planninglogslist',
    add: 'planning-logs',
    update: 'planning-logs',
    getbyid: 'planning-logs',
    export: 'planning-logs/export',
    import: 'planning-logs/import',
  },
  workType: {
    listing: 'work-center-types',
    add: 'work-center-types',
    update: 'work-center-types',
    getbyid: 'work-center-types',
    export: 'work-center-types/export',
    history: 'work-center-types/history',
    import: 'work-center-types/import',
  },
  workcentergroups: {
    listing: 'work-center-groups',
    add: 'work-center-groups',
    update: 'work-center-groups',
    getbyid: 'work-center-groups',
    export: 'work-center-groups/export',
    history: 'work-center-groups/history',
    import: 'work-center-groups/import',
  },
  machineparts: {
    listing: 'machine-parts',
    add: 'machine-parts',
    update: 'machine-parts',
    // update: 'machine-parts/updatepart',
    getbyid: 'machine-parts',
    expand: 'machine-parts/operations',
    import: 'machine-parts/import',
    export: 'machine-parts/export',
    uploadFile: 'machine-parts/uploadDrwaing',
    downloadFile: 'common/download-drawingfile',
    latestDownloadFile: 'files/drawings',
    partHistories: 'machine-parts/partHistories',
    history: 'machine-parts/partOperationHistories',
    exportMachinePartHistory: 'machine-parts/exportMachinePartsHistory',
    downloadFileHistory: 'files/machinePart',
  },
  productionOrder: {
    listing: 'production-orders',
    add: 'production-orders',

    import: 'production-orders/import',
    update: 'production-orders',
    getbyid: 'production-orders',
    expand: 'production-orders',
    statusUpdate: 'production-orders/update-status',
    split: 'production-orders/split',
    export: 'production-orders/export',
    moveToQueue: 'production-orders/move-to-queue',
    moveUnplannedtoqueue: 'production-orders/move-unplanned-to-queue',
    minibatches: 'production-orders/create-mini-batches',
    historylPanUrl: 'production-orders/primary-production-history',
    childHistoryUrl: 'production-orders/production-history'

  },
  shopPlanning: {
    listing: 'production-planning',
    add: 'production-planning/import',
    update: 'production-planning',
    getbyid: 'production-planning',
    expand: 'production-planning',
    bulkUpdate: 'production-planning/bulkqty-lotoperation',
    stopRunningOrder: 'production-orders/stop',
  },
  commonSwitch: {
    update: 'common/update-status',
  },
  batchTimeScheduling: {
    listing: 'batch-time-scheduling/getbatchtimeschedulingforshift',
    update: 'batch-time-scheduling/updatebatchtimeschedulingforshift',
    getbyid: 'batch-time-scheduling',
    schedulers: 'schedulers',
    StartAlgorithm: 'schedulers/StartAlgorithm',
    export: 'batch-time-scheduling/export',
    listingForTime: 'batch-time-scheduling/getbatchtimeschedulingfortime',
    listingForShift: 'batch-time-scheduling/getbatchtimeschedulingforshift',
    updateDefaultType: 'batch-time-scheduling/updatebatchtimeschedulingtype',
    addSchedulingTime: 'batch-time-scheduling/addbatchtimeschedulingfortime',
    updateSchedulingTime: 'batch-time-scheduling/updatebatchtimeschedulingfortime'

  },
  schedulers: {
    listing: 'schedulers',
  },

  schedulingPlayground: {
    add: 'schedulers/SequentialWorkflow',
    futurewithData: 'schedulers/analyze-future-productionorder',
    import: 'schedulers/import-future-productionorder',
    updateScheduler: 'schedulers/update-scheduler-batch-timing'
  },
  WorkCenterOperator: {
    listing: 'workcenter-operator',
    add: 'workcenter-operator',
    update: 'workcenter-operator',
    getbyid: 'workcenter-operator',
    expand: 'workcenter-operator',
    export: 'workcenter-operator/export',
    import: 'workcenter-operator/import',
  },
  additionalShift: {
    listing: 'additional-shifts',
    add: 'additional-shifts',
    update: 'additional-shifts',
    getbyid: 'additional-shifts',
    export: 'additional-shifts/export',
    history: 'additional-shifts/history',
    import: 'additional-shifts/import',
  },
  hmi: {
    listing: 'hmi/productions',
    productionsDetails: 'hmi/operation-queues',
    productionsDetailsQc: 'hmi/operation-queues-qc',
    receivedqty: 'hmi/received-qty',
    allocations: 'work-centers/allocations',
    downtimes: 'work-centers/down-times',
    addDowntime: 'hmi/down-work-center',
    remarks: 'production-orders/lots/remarks',
    import: 'hmi/import',
    partProgress: 'hmi/part-progress',
    operatorCheckinOut: "hmi/operator-checkin-out"
  },
  form:
  {
    listing: 'forms/GetAllFormsForMenu'
  },
  qualitychecks: {
    listing: 'quality-checks',
    getInfo: 'quality-checks/info',
    add: 'quality-checks/info',
    poNumberGet: 'quality-checks/getponumberlistbyworkcenterid'

  },
  shiftWiseProduction: {
    listing: 'kpi/production-shift-kpi',
    listingPowc: 'kpi/powc-schedule',
    workcenterDowntime: 'kpi/workcenter-downtime',
    listingPoExportReport: 'kpi/po-schedule-export',
    listingWcExportReport: 'kpi/wc-schedule-export',
    workcenterExportReport: 'kpi/workcenter-downtime-export',
    workcenterForType: 'kpi/workcenter-for-type',
    workcenterForTypeExport: 'kpi/workcenter-for-type-export',
    export: 'kpi/production-shift-export',
    qcDetailsReport: 'kpi/getallqcdetails',
    productionOrdersReport: 'kpi/getallorders',
    partProductionStatus: 'kpi/part-production-status',
    qcExportReport: 'kpi/qc-report-export',
    poExportReport: 'kpi/po-schedule-export',
    orderStatusReport: 'kpi/getactual-vs-scheduledata',
    childOrderStatusReport: 'kpi/getactual-vs-schedule-childdata',
    orderStatusExport: 'kpi/actual-vs-schedule-export',
    // orderStatusExport:'kpi/actual-vs-schedule-export'

  },
  preventiveMaintenance: {
    listing: 'preventive-maintenance',
    start: 'preventive-maintenance/start',
    finish: 'preventive-maintenance/finish',
    getbyid: 'preventive-maintenance/details',
    addFeedback: 'preventive-maintenance/add-feedback',
    startResolution: 'preventive-maintenance/start-resolution',
    finishResolution: 'preventive-maintenance/finish-resolution',
  },
  applicationConfig: {
    listing: 'application-config',
    update: 'application-config',
  },
  GanttChart: {
    listing: 'ganttchart',
  },
  subscription: {
    listing: 'SubScriptions/getcompanyallsubscription',
    companyListing: 'SubScriptions/getcompanysubscription',
    subscriptionListing: 'SubScriptions/getsubscriptiondetails',
    renewRequest: 'SubScriptions/create',
    createRequest: 'subscription/create',
    getPlans: 'subscription/GetPlans',
    enterKey: 'SubScriptions/updateofflinesubscriptionkey',
    import: 'SubScriptions/import'
  },
  lead: {
    listing: 'leads',
    add: 'leads',
    update: 'leads',
    getbyid: 'leads',
    export: 'leads/export',
    import: 'leads/import'
  },
  leadSource: {
    listing: 'lead-sources',
    add: 'lead-sources',
    update: 'lead-sources',
    getbyid: 'lead-sources',
    export: 'lead-sources/export',
    import: 'lead-sources/import'
  },
  leadStatus: {
    listing: 'lead-status',
    add: 'lead-status',
    update: 'lead-status',
    getbyid: 'lead-status',
    export: 'lead-status/export',
    import: 'lead-status/import',
    delete: 'lead-status'
  },
  leadType: {
    listing: 'lead-type',
    add: 'lead-type',
    update: 'lead-type',
    getbyid: 'lead-type',
    export: 'lead-type/export',
    import: 'lead-type/import',
    delete: 'lead-type'
  },
  marketSegment: {
    listing: 'market-segments',
    add: 'market-segments',
    update: 'market-segments',
    getbyid: 'market-segments',
    export: 'market-segments/export',
    import: 'market-segments/import',
    delete: 'market-segments'
  },
  processMasters: {
    listing: 'process-masters',
    add: 'process-masters',
    update: 'process-masters',
    getbyid: 'process-masters',
    export: 'process-masters/export',
    import: 'process-masters/import',
    delete: 'process-masters'
  },
  salesStages: {
    listing: 'sales-stages',
    add: 'sales-stages',
    update: 'sales-stages',
    getbyid: 'sales-stages',
    export: 'sales-stages/export',
    import: 'sales-stages/import',
    delete: 'sales-stages'
  },
  itemFamily: {
    listing: 'item-family',
    add: 'item-family',
    update: 'item-family',
    getbyid: 'item-family',
    export: 'item-family/export',
    import: 'item-family/import',
    delete: 'item-family'
  },
  itemPropertyMasters: {
    listing: 'item-property-masters',
    add: 'item-property-masters',
    update: 'item-property-masters',
    getbyid: 'item-property-masters',
    export: 'item-property-masters/export',
    import: 'item-property-masters/import',
    delete: 'item-property-masters'
  },
  itemSeries: {
    listing: 'item-series',
    add: 'item-series',
    update: 'item-series',
    getbyid: 'item-series',
    export: 'item-series/export',
    import: 'item-series/import',
    delete: 'item-series'
  },
  parameters: {
    listing: 'parameters',
    add: 'parameters',
    update: 'parameters',
    getbyid: 'parameters',
    export: 'parameters/export',
    import: 'parameters/import',
    delete: 'parameters'
  },
  itemType: {
    listing: 'item-type',
    add: 'item-type',
    update: 'item-type',
    getbyid: 'item-type',
    export: 'item-type/export',
    import: 'item-type/import',
    delete: 'item-type'
  },
  rawMaterials: {
    listing: 'raw-materials',
    add: 'raw-materials',
    update: 'raw-materials',
    getbyid: 'raw-materials',
    export: 'raw-materials/export',
    import: 'raw-materials/import',
    delete: 'raw-materials'
  }
};

export default API_URL;
