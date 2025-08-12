export enum ORDER_STATUS {
    HOLD = "Hold",
    PENDING = "Pending",
    COMPLETED = "Completed",
    CANCELLED = "Cancelled",
    REJECTED = "Rejected",
    ACCEPTED = "Accepted",
    PLAN = "Plan",
    QUEUE = "Queue",
}
export enum BATCH_TIMING_TYPES {
    SCHEDULER_ON_TIME = 'Scheduler On Time',
    SCHEDULER_ON_SHIFT = 'Scheduler On Shift',
}
export enum HISTORY_TYPES {
    IS_PLANNING_HISTORY = 'IsPlanningHistory',
    IS_PART_HISTORY = 'IsPartHistory'
}
export enum COMMON_TEXTS {
    FEEDBACK = 'Feedback',
    RESOLUTION = 'Resolution',
    START = 'Start',
    FINISH = 'Finish',
    RESOLUTION_COMPLETED = 'Resolution Completed',
    VIEW_DETAILS = 'View Details',
}

export enum MAINTENANCE_FILTERS {
    UNIT_ID = 'unitId',
    MACHINE_SHOP_ID = 'machineShopId',
    WORK_CENTER_ID = 'workCenterId',
    LINE_ID = 'lineId',
    CELL_ID = 'cellId',
    MAIN_CATEGORY_ID = 'mainCategoryId',
}
export enum MODAL_KEYS {
    DELETE_MODAL = "deleteModal",
    SWITCH_MODAL = "switch",
    HISTORY_MODAL = "historyModal",
    SALES_STATUS_MODAL = "salesStatusModal",
    CHANGE_ASSIGNEE_MODAL = "changeAssigneeModal",
    ADD_ATTACHMENT_MODAL = "addAttachmentModal",
    SHOW_REQUEST_MODAL = "showRequestModal",
    RENEW_REQUEST_MODAL = "renewRequestModal",
}

export enum DASHBOARD_MODULES {
    QUICK_STATES = "Quick Statistics",
    WORK_CENTER_TYPES = "Work Center Types",
    DOWNTIME_DISTRIBUTION = "Downtime Distribution"
}
export enum SCHEDULE_STATUS {
    OnTime = 'OnTime',
    NotStarted = 'NotStarted',
    Delayed = 'Delayed',
}
export enum COMMON_TEXTS {
    SAVE = "Save",
    DELETE = "delete",
    CANCEL = "Cancel",
    CONFIRM = "Confirm",
    VIEW_OPPORTUNITY = "View Opportunity",
    ADD = "add",
    EDIT = "edit",
    VIEW = "view",
    LIKE = "like",
}
export enum MODULES {
    LEAD = "lead",
    LEAD_DETAILS = "lead-details",
    OPPORTUNITY = "opportunity",
    LEAD_SOURCE = "lead-source",
    LEAD_CONTACT = "Lead Contact",
    LEAD_STATUS = "lead-status",
    COMPANY_MASTER = "Company",
    PROSPECT = "prospect", // Add this line
    COMPANY = "company", // Add this line
    APPOINTMENT = "appointment", // Add this line
    CONTRACT = "contract", // Add this line,
    CONTACT = "contact", // Add this new module
    SALES_STAGE = "sales-stage", // Add this new module
    OPPORTUNITY_TYPE = "opportunity-type", // Add this new module
    LEAD_TYPE = "lead-type", // Add this new module
    MARKET_SEGMENT = "market-segment", // Add this new module
    CAMPAIGN = "campaign", // Add this new module
    EMAIL_CAMPAIGN = "email-campaign",
    NEWS_LETTER = "newsletter",
    CONTRACT_TEMPLATE = "contract-template", // Add this new module
    CUSTOMER = "customer", // Add this new module
    QUOTATION = "quotation", // Add this new module
    SALES_ORDER = "sales-order", // Add this new module
    SALES_PARTNER = "sales-partner", // Add this new module
    SALES_PERSON = "sales-person",   // Add this new module
    DEALER = "dealer", // Add this new module
    TERRITORY = "territory", // Add this new module
    EMAIL_GROUOP = "email-group", // Add this new module
    CUSTOMER_GROUP = "customer-group", // Add this new module
    ROLLER_TYPE = "roller-type",     // Add this new module
    MATERIAL_GRADE = "material-grade", // Add this new module
    CUSTOMER_MASTER = "customer-master", // Add this new module
    DEPARTMENT = "department", // Add this new module}
    RAW_MATERIAL_SPECIFICATION = "raw-material-specification", // Add this new module
    INPUT_MATERIAL_ATTRIBUTES = "input-material-attributes",
    INDUSTRY_TYPE = "industry",
    ITEM_TYPE = "item-type",
    ITEM_PROPERTY = "item-property",
    RAW_MATERIAL = "raw-material",
    RFQ = "rfq",
    ITEM_FAMILY = "item-family",
    ITEM_SERIES = "item-series",
    MACHINE = "machine",
    CUSTOMER_TYPE = "customer-type",
    PROCESS_MASTER = "process",
    PARAMETER_MASTER = "parameter",
    INSTRUMEENT_MASTER = "instrument",
    PROCESS_RECIPE_MASTER = "process-recipe",
    ATTRIBUTE = "lead-source-attribute",
    VARIANT = "variant",
    CATEGORY = "category",
    DISCOUNT = 'discount',
    PRICING = 'pricing',
    STOCKITEM = 'item',
    SPECIFICATION_CATEGORY = 'specification-category',
    ITEM_SPECIFICATION = 'item-specification',
    REQUIREMENT_TYPE = 'requirement-type',
    DEPARTMENT_WITH_RAW_MATERIAL = 'department-with-raw-material',
    SUPPLIER = 'supplier',
    SUPPLIER_DETAILS = "supplier-details",
    CATALOG = "catalog",
    CHILD_SALES_ORDER = "child-sales-order"

}
export enum ALL_TABS {
    LEAD = 1,
    OPPORTUNITY = 2,
}
