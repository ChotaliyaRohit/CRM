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
    listing: 'machine',
    add: 'machine',
    update: 'machine',
    getbyid: 'machine',
    import: 'machine/import',
    export: 'machine/export',
    history: 'machine/history',
    delete: 'machine',
  },


  common: {
    listing: 'common',
    donwloadTemplate: 'common/download-template',
    hmiTemplate: 'hmi/offline/export',
    downloadPlaygroud: 'common/download-scheduling',
    latestdownloadPlaygroud: 'files/playground',
    planningDownload: 'planning-logs/planning'
  },
  lead: {
    listing: 'leads',
    add: 'leads',
    update: 'leads',
    getbyid: 'leads',
    export: 'leads/export',
    import: 'leads/import',
    delete: 'leads',
    details: 'leads',
    contact: 'leads/contacts',
    image: 'leads/attachments'
  },
  leadSource: {
    listing: 'lead-sources',
    add: 'lead-sources',
    update: 'lead-sources',
    getbyid: 'lead-sources',
    export: 'lead-sources/export',
    import: 'lead-sources/import',
    delete: 'lead-sources'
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
  },
  processRecipes: {
    listing: 'process-recipes',
    add: 'process-recipes',
    update: 'process-recipes',
    getbyid: 'process-recipes',
    export: 'process-recipes/export',
    import: 'process-recipes/import',
    delete: 'process-recipes'
  },
  leadSourceAttribute: {
    listing: 'lead-source-attribute',
    add: 'lead-source-attribute',
    update: 'lead-source-attribute',
    getbyid: 'lead-source-attribute',
    export: 'lead-source-attribute/export',
    import: 'lead-source-attribute/import',
    delete: 'lead-source-attribute'
  },
  instrument: {
    listing: 'instruments',
    add: 'instruments',
    update: 'instruments',
    getbyid: 'instruments',
    export: 'instruments/export',
    import: 'instruments/import',
    delete: 'instruments'
  },
  materialGrade: {
    listing: 'material-grades',
    add: 'material-grades',
    update: 'material-grades',
    getbyid: 'material-grades',
    export: 'material-grades/export',
    import: 'material-grades/import',
    delete: 'material-grades'
  },
  suppliers: {
    listing: 'suppliers',
    add: 'suppliers',
    update: 'suppliers',
    getbyid: 'suppliers',
    export: 'suppliers/export',
    import: 'suppliers/import',
    delete: 'suppliers'
  },
  requirementType: {
    listing: 'requirement-type',
    add: 'requirement-type',
    update: 'requirement-type',
    getbyid: 'requirement-type',
    export: 'requirement-type/export',
    import: 'requirement-type/import',
    delete: 'requirement-type'
  },
  opportunityTypes: {
    listing: 'opportunity-types',
    add: 'opportunity-types',
    update: 'opportunity-types',
    getbyid: 'opportunity-types',
    export: 'opportunity-types/export',
    import: 'opportunity-types/import',
    delete: 'opportunity-types'
  },
  industries: {
    listing: 'industries',
    add: 'industries',
    update: 'industries',
    getbyid: 'industries',
    export: 'industries/export',
    import: 'industries/import',
    delete: 'industries'
  },
  departments: {
    listing: 'departments',
    add: 'departments',
    update: 'departments',
    getbyid: 'departments',
    export: 'departments/export',
    import: 'departments/import',
    delete: 'departments'
  },

};

export default API_URL;
