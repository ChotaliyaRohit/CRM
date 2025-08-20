import { MODULES } from "./enums";

const CUSTOM_WIDTH_100 = 100;
const CUSTOM_WIDTH_150 = 150;
const MOBILE_NUMBER_MAX_LENGTH = 10;
const MOBILE_NUMBER_MIN_LENGTH = 8;
const ADD_CONTACT_MAX_LENGTH = 5;
const ADD_ADDRESS_MAX_LENGTH = 5;
const genderOptions = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

const leadOwnerOptions = [
  { value: 'owner1', label: 'Lead Owner A' },
  { value: 'owner2', label: 'Lead Owner B' },
];

const leadStatusOptions = [
  { value: 'new', label: 'New Lead' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'qualified', label: 'Qualified' },
  { value: 'lead', label: 'Lead' }, // Based on your image
];

const requirementTypeOptions = [
  { value: 'catelog', label: 'Catelog' },
  { value: 'jobWork', label: 'Job Work' },
  { value: 'makeToOrder', label: 'Make To Order' },
];

const assignToOptions = [
  { value: 'mahesh', label: 'Mahesh' },
  { value: 'John', label: 'John Deo' },
  { value: 'Mark', label: 'Mark Wood' },
];
const leadTempratureOptions = [
  { value: 'cold', label: 'Cold Lead' },
  { value: 'warm', label: 'Warm Lead' },
  { value: 'hot', label: 'Hot Lead' },
];
const countryOptions = [
  { value: 'india', label: 'India' },
  { value: 'usa', label: 'USA' },
  { value: 'aus', label: 'Australia' },
];
const followUpOptions = [
  { value: "pricing", label: "Pricing" },
  { value: "closure", label: "Closure" },
  { value: "classification", label: "Classification" },
          ]



const leadTypeOptions = [
  { value: 'cold', label: 'Cold Lead' },
  { value: 'warm', label: 'Warm Lead' },
  { value: 'hot', label: 'Hot Lead' },
];

const requestTypeOptions = [
  { value: 'demo', label: 'Demo Request' },
  { value: 'info', label: 'Information Request' },
  { value: 'quote', label: 'Quote Request' },
];

const salutationOptions = [
  { value: 'mr', label: 'Mr.' },
  { value: 'ms', label: 'Ms.' },
  { value: 'mrs', label: 'Mrs.' },
  { value: 'dr', label: 'Dr.' },
];

const industryOptions = [
  { value: 'manufacturing', label: 'Manufacturing' },
  { value: 'retail', label: 'Retail' },
  { value: 'tech', label: 'Technology' },
];

const marketSegmentOptions = [
  { value: 'smb', label: 'SMB' },
  { value: 'enterprise', label: 'Enterprise' },
  { value: 'mid-market', label: 'Mid-Market' },
];

const qualificationStatusOptions = [ // New options based on image_f632bc.png
  { value: 'qualified', label: 'Qualified' },
  { value: 'unqualified', label: 'Unqualified' },
  { value: 'pending', label: 'Pending Qualification' },
];

const printLanguageOptions = [ // New options based on image_f632bc.png
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Spanish' },
  { value: 'fr', label: 'French' },
];


export const LEAD_SOURCE_TYPES = [
  { name: "Website", id: "0" },
  { name: "Email", id: "1" },
  { name: "Phone", id: "2" },
  { name: "Social Media", id: "3" },
  { name: "Other", id: "4" },
];
const salesStageOptions = [
  { value: 'prospecting', label: 'Prospecting' },
  { value: 'qualifying', label: 'Qualifying' },
  { value: 'negotiation', label: 'Negotiation' },
  { value: 'closed_won', label: 'Closed Won' },
  { value: 'closed_lost', label: 'Closed Lost' },
];
const commonOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' },
  { value: 'option4', label: 'Option 4' },
];

const opportunityTypeOptions = [
  { value: 'new_business', label: 'New Business' },
  { value: 'existing_customer', label: 'Existing Customer' },
];

const sourceOptions = [
  { value: 'web', label: 'Web' },
  { value: 'referral', label: 'Referral' },
  { value: 'event', label: 'Event' },
];




const currencyOptions = [
  { value: 'inr', label: 'INR' },
  { value: 'usd', label: 'USD' },
  { value: 'eur', label: 'EUR' },
];

const languageOptions = [
  { value: 'english', label: 'English' },
  { value: 'hindi', label: 'Hindi' },
  { value: 'gujarati', label: 'Gujarati' },
];


const sourceTypeOptions =  [
          { value: "Website", label: "Website" },
          { value: "Referral", label: "Referral" },
          { value: "Trade Show", label: "Trade Show" },
          { value: "Cold Call", label: "Cold Call" },
        ];

const statusOptions = [
  { value: 'open', label: 'Open' },
  { value: 'closed', label: 'Closed' },
  { value: 'on_hold', label: 'On Hold' },
];



const MaterialRequestListingData = Array.from({ length: 1 }, (_, i) => ({
  key: `${i + 1}`,
  title: `Purchase Request for Item ${i + 1}`,
  status: i % 3 === 0 ? 'Draft' : i % 3 === 1 ? 'Submitted' : 'Approved',
  purpose: 'Purchase',
  requiredBy: `30-05-2025`,
  warehouse: i % 2 === 0 ? 'Stores-S' : 'Stores-P',
  id: `MAT-MR-2025-${String(i + 1).padStart(4, '0')}`,
  daysAgo: `${Math.floor(Math.random() * 10)}d`,
}));
const ItemGroupListingData = [
  {
    key: '1',
    id: 'Consumable',
    itemGroupName: 'Consumable',
    parentItemGroup: 'All Item Group',
    isGroup: false,
  },
  {
    key: '2',
    id: 'Sub Assemblies',
    itemGroupName: 'Sub Assemblies',
    parentItemGroup: 'All Item Group',
    isGroup: false,
  },
  {
    key: '3',
    id: 'Services',
    itemGroupName: 'Services',
    parentItemGroup: 'All Item Group',
    isGroup: false,
  },
  {
    key: '4',
    id: 'All Item Group',
    itemGroupName: 'All Item Group',
    parentItemGroup: 'All Item Group',
    isGroup: true,
  },
];
// Example for timeZoneOptions
const timeZoneOptions = [
  { value: 'Asia/Kolkata', label: 'Asia/Kolkata' },
  { value: 'America/New_York', label: 'America/New York' },
  { value: 'Europe/London', label: 'Europe/London' },
];
const ListViewMenu = {
  items: [
    { key: '1', label: 'Dashboard View' },
    { key: '2', label: 'Report View' },
    { key: '3', label: 'Kanban View' },
    { key: '4', label: 'Image View' },
  ],
};
const DefaultConditions = [
  { label: 'Equals', value: 'equals' },
  { label: 'Contains', value: 'contains' },
  { label: 'Starts With', value: 'startsWith' },
  { label: 'Greater Than', value: 'greaterThan' }, // Example additional condition
  { label: 'Less Than', value: 'lessThan' },   // Example additional condition
];

const DefaultFields: { [key: string]: { label: string; value: string }[] } = {
  [MODULES.LEAD]: [
    { label: 'ID', value: 'id' },
    { label: 'Job Title', value: 'jobTitle' },
    { label: 'Status', value: 'status' },
    { label: 'Organization Name', value: 'organizationName' },
    { label: 'Territory', value: 'territory' },
    { label: 'Title', value: 'title' },
  ],
  [MODULES.OPPORTUNITY]: [
    { label: 'ID', value: 'id' },
    { label: 'Opportunity From', value: 'opportunityFrom' },
    { label: 'Party', value: 'party' },
    { label: 'Status', value: 'status' },
    { label: 'Title', value: 'title' },
  ],
  [MODULES.PROSPECT]: [
    { label: 'ID', value: 'id' },
    { label: 'Company Name', value: 'companyName' },
    { label: 'Industry', value: 'industry' },
    { label: 'Territory', value: 'territory' },
  ],
  [MODULES.COMPANY]: [
    { label: 'ID', value: 'id' },
    { label: 'Company Name', value: 'companyName' },
    { label: 'Country', value: 'country' },
    { label: 'Status', value: 'status' },
  ],
  [MODULES.APPOINTMENT]: [
    { label: 'ID', value: 'id' },
    // { label: 'Status', value: 'status' },
    // { label: 'Customer Name', value: 'customerName' },
    // { label: 'Scheduled Date', value: 'scheduledDate' },
    // { label: 'Appointment With', value: 'appointmentWith' },
  ],
  [MODULES.CONTRACT]: [
    { label: 'ID', value: 'id' },
    { label: 'Party Name', value: 'partyName' },
    { label: 'Status', value: 'status' },
    { label: 'Fulfillment Status', value: 'fulfillmentStatus' },
    { label: 'Document Name', value: 'documentName' },
    // { label: 'Start Date', value: 'startDate' },
    // { label: 'End Date', value: 'endDate' },
  ],
  [MODULES.CONTACT]: [
    { label: 'ID', value: 'id' },
    { label: 'Full Name', value: 'fullName' },
    // { label: 'Email Address', value: 'emailAddress' },
    { label: 'Status', value: 'status' },
    // { label: 'Phone', value: 'phone' },
    // { label: 'Job Title', value: 'jobTitle' }, // From Contact form details
    // { label: 'Company Name', value: 'companyName' }, // From Contact form details
    // { label: 'Department', value: 'department' }, // From Contact form details
  ],
  [MODULES.LEAD_SOURCE]: [
    { label: 'ID', value: 'id' },
    { label: 'Source Name', value: 'sourceName' },
    { label: 'Last Updated', value: 'lastUpdated' },
  ],
  [MODULES.SALES_STAGE]: [
    { label: 'ID', value: 'id' },
    { label: 'Stage Name', value: 'stageName' },
    { label: 'Last Updated', value: 'lastUpdated' },
  ], [MODULES.OPPORTUNITY_TYPE]: [
    { label: 'ID', value: 'id' },
    { label: 'Name', value: 'name' },
    { label: 'Description', value: 'description' },
    { label: 'Last Updated', value: 'lastUpdated' },
  ], [MODULES.LEAD_TYPE]: [
    { label: 'ID', value: 'id' },
    { label: 'Name', value: 'name' },
    { label: 'Description', value: 'description' },
    { label: 'Last Updated', value: 'lastUpdated' },
  ],
  [MODULES.LEAD_STATUS]: [
    { label: 'ID', value: 'id' },
    { label: 'Name', value: 'name' },
    { label: 'Description', value: 'description' },
    { label: 'Last Updated', value: 'lastUpdated' },
  ],
  [MODULES.MARKET_SEGMENT]: [ // NEW: Market Segment fields
    { label: 'ID', value: 'id' },
    { label: 'Market Segment', value: 'segmentName' },
    { label: 'Last Updated', value: 'lastUpdated' },
  ],
  [MODULES.CAMPAIGN]: [
    { label: 'ID', value: 'id' },
    { label: 'Campaign Name', value: 'campaignName' },
    { label: 'Last Updated', value: 'lastUpdated' },
  ],
  [MODULES.EMAIL_CAMPAIGN]: [
    { label: 'ID', value: 'id' },
    { label: 'Campaign Name', value: 'campaignName' },
    { label: 'Email Campaign For', value: 'emailCampaignFor' },
  ], [MODULES.NEWS_LETTER]: [
    { label: 'ID', value: 'id' },
    { label: 'Subject', value: 'subject' },
    { label: 'Sender Email', value: 'senderEmail' },
    { label: 'Audience', value: 'audience' },
    { label: 'Last Updated', value: 'lastUpdated' },
  ],
  [MODULES.CONTRACT_TEMPLATE]: [
    { label: 'ID', value: 'id' },
    { label: 'Title', value: 'title' },
    { label: 'Last Updated', value: 'lastUpdated' },
  ],
  [MODULES.CUSTOMER]: [
    { label: 'ID', value: 'id' },
    { label: 'Customer Name', value: 'customerName' },
    { label: 'Customer Type', value: 'customerType' },
    { label: 'Customer Group', value: 'customerGroup' },
    { label: 'Territory', value: 'territory' },
    { label: 'Account Manager', value: 'accountManager' },
    { label: 'Market Segment', value: 'marketSegment' },
    { label: 'Industry', value: 'industry' },
    { label: 'Website', value: 'website' },
    { label: 'GSTIN / UIN', value: 'gstinUin' },
    { label: 'GST Category', value: 'gstCategory' },
    { label: 'PAN', value: 'pan' },
    { label: 'Tax ID', value: 'taxId' },
    { label: 'Loyalty Program', value: 'loyaltyProgram' },
  ],
  [MODULES.QUOTATION]: [
    { label: 'ID', value: 'id' },
    { label: 'Title', value: 'title' },
    { label: 'Quotation To', value: 'quotationTo' },
    { label: 'Party', value: 'party' },
    { label: 'Date', value: 'date' },
    { label: 'Order Type', value: 'orderType' },
    { label: 'Status', value: 'status' },
    { label: 'Campaign', value: 'campaign' },
    { label: 'Territory', value: 'territory' },
    { label: 'Source', value: 'source' },
  ],
  [MODULES.SALES_ORDER]: [
    { label: 'ID', value: 'id' },
    { label: 'Customer', value: 'customer' },
    { label: 'Customer Name', value: 'customerName' },
    { label: 'Date', value: 'date' },
    { label: 'Delivery Status', value: 'deliveryStatus' },
    { label: 'Billing Status', value: 'billingStatus' },
    { label: 'Company', value: 'company' },
    { label: 'Status', value: 'status' },
    { label: 'Campaign', value: 'campaign' },
    { label: 'Source', value: 'source' },
  ],
  [MODULES.SALES_PARTNER]: [
    { label: 'ID', value: 'id' },
    { label: 'Title', value: 'title' },
    { label: 'Sales Partner Name', value: 'salesPartnerName' },
    { label: 'Partner Type', value: 'partnerType' },
    { label: 'Territory', value: 'territory' },
    { label: 'Status', value: 'status' },
  ],
  [MODULES.SALES_PERSON]: [
    { label: 'ID', value: 'id' },
    { label: 'Sales Person Name', value: 'salesPersonName' },
    { label: 'Status', value: 'status' },
    { label: 'Employee', value: 'employee' },
    { label: 'Parent Sales Person', value: 'parentSalesPerson' },
    { label: 'Is Group', value: 'isGroup' },
    { label: 'Is Enabled', value: 'isEnabled' },
  ],
  [MODULES.DEALER]: [
    { label: 'ID', value: 'id' },
    { label: 'Dealer Name', value: 'dealerName' },
    { label: 'Customer Type', value: 'customerType' },
    { label: 'Dealer Group', value: 'dealerGroup' },
    { label: 'Territory', value: 'territory' },
    { label: 'Account Manager', value: 'accountManager' },
    { label: 'Market Segment', value: 'marketSegment' },
    { label: 'Industry', value: 'industry' },
    { label: 'Website', value: 'website' },
    { label: 'GSTIN / UIN', value: 'gstinUin' },
    { label: 'GST Category', value: 'gstCategory' },
    { label: 'PAN', value: 'pan' },
    { label: 'Tax ID', value: 'taxId' },
    { label: 'Loyalty Program', value: 'loyaltyProgram' },
    { label: 'Is Internal Dealer', value: 'isInternalDealer' },
  ], [MODULES.TERRITORY]: [
    { label: 'ID', value: 'id' },
    { label: 'Territory Name', value: 'territoryName' },
    { label: 'Parent Territory', value: 'parentTerritory' },
    { label: 'Is Group', value: 'isGroup' },
    { label: 'Territory Manager', value: 'territoryManager' },
  ], [MODULES.EMAIL_GROUOP]: [
    { label: 'ID', value: 'id' },
    { label: 'Email Group Name', value: 'territoryName' },
    { label: 'Is Group', value: 'isGroup' },
    { label: 'Territory Manager', value: 'territoryManager' },
  ],
  [MODULES.CUSTOMER_GROUP]: [
    { label: 'ID', value: 'id' },
    { label: 'Customer Group Name', value: 'customerGroupName' },
    { label: 'Parent Customer Group', value: 'parentCustomerGroup' },
    { label: 'Is Group', value: 'isGroup' },
    { label: 'Default Price List', value: 'defaultPriceList' },
    { label: 'Default Payment Terms Template', value: 'defaultPaymentTermsTemplate' },
  ], [MODULES.ROLLER_TYPE]: [
    { label: 'Code', value: 'code' },
    { label: 'Name', value: 'name' },
    { label: 'Description', value: 'description' },
    { label: 'Active', value: 'active' },
  ],
  [MODULES.MATERIAL_GRADE]: [
    { label: 'Material Grade ID', value: 'materialGradeId' },
    { label: 'Grade Name', value: 'gradeName' },
    { label: 'Description', value: 'description' },
  ],
  [MODULES.CUSTOMER_MASTER]: [
    { label: 'Name', value: 'name' },
    { label: 'GSTIN', value: 'gstin' },
    { label: 'Address', value: 'address' },
    { label: 'Contact Person', value: 'contactPerson' },
    { label: 'Email Id', value: 'emailId' },
    { label: 'Phone Number', value: 'phoneNumber' },
    { label: 'Customer Type', value: 'customerType' },
    { label: 'Color Code', value: 'colorCode' },
  ],
  [MODULES.DEPARTMENT]: [
    { label: 'Department Name', value: 'departmentName' },
    { label: 'Department Code', value: 'departmentCode' },
    { label: 'HOD/Supervisor', value: 'hodSupervisor' },
    { label: 'Department Checker', value: 'departmentChecker' },
    { label: 'Locations', value: 'locations' },
    { label: 'Shifts', value: 'shifts' },
  ],
  [MODULES.RAW_MATERIAL_SPECIFICATION]: [
    { label: 'Item Code', value: 'itemCode' },
    { label: 'Customer Name', value: 'customerName' },
    { label: 'Supplier', value: 'supplier' },
    { label: 'Material Grade', value: 'materialGrade' },
    { label: 'Return Remaining Material', value: 'returnRemainingMaterial' },
    { label: 'Return Scrap Material', value: 'returnScrapMaterial' },
  ],
  [MODULES.INPUT_MATERIAL_ATTRIBUTES]: [
    { label: 'Input Material', value: 'inputMaterial' },
    { label: 'Primary Attribute', value: 'primaryAttribute' },
    { label: 'Additional Attribute-1', value: 'additionalAttribute1' },
    { label: 'Additional Attribute-2', value: 'additionalAttribute2' },
    { label: 'Additional Attribute-3', value: 'additionalAttribute3' },
    // Add more if you expect more dynamic attributes in the list view
  ],
  [MODULES.RFQ]: [
    { label: 'RFQ ID', value: 'rfqId' },
    { label: 'Opportunity ID', value: 'opportunityId' },
    { label: 'Item Code', value: 'itemCode' },
    { label: 'Delivery Scheduled', value: 'deliveryScheduled' },
    { label: 'Quotation Validity (Days)', value: 'quotationValidityDays' },
    { label: 'Status', value: 'status' },
    { label: 'Quote submission date', value: 'quoteSubmissionDate' },
    { label: 'Requested Quantity', value: 'requestedQuantity' },
    { label: 'Trial lot cost (INR)', value: 'trialLotCost' },
    { label: 'Payment terms', value: 'paymentTerms' },
    { label: 'Total Cost (INR)', value: 'totalCost' },
    { label: 'Documents', value: 'documents' },
  ], [MODULES.CUSTOMER_TYPE]: [
    { label: 'ID', value: 'id' },
    { label: 'Customer Type', value: 'customerType' },
    { label: 'Description', value: 'description' },
  ], [MODULES.PROCESS_MASTER]: [
    { label: 'Process Name', value: 'processName' },
    { label: 'Description', value: 'description' },
  ],
  [MODULES.ATTRIBUTE]: [
    { label: 'ID', value: 'id' },
    { label: 'Attribute Name', value: 'attributeName' },
    { label: 'Attribute Value', value: 'attributeValue' },
  ],
  [MODULES.VARIANT]: [
    { label: 'ID', value: 'id' },
    { label: 'Product Name', value: 'productName' },
    { label: 'Attribute Name', value: 'attributeName' },
    { label: 'Variant Name', value: 'variantName' },
  ],

  [MODULES.CATEGORY]: [
    { label: "ID", value: "id" },
    { label: "Category Name", value: "categoryName" },
  ],
   [MODULES.SPECIFICATION_CATEGORY]: [
    { label: 'Specification Category', value: 'specificationNategory' },
    { label: 'Description', value: 'description' },
  ],
   [MODULES.ITEM_SPECIFICATION]: [
    { label: 'Specification Category', value: 'specificationNategory' },
    { label: 'Item Specification', value: 'itemSpecification' },
    { label: 'Description', value: 'description' },
  ],
  [MODULES.REQUIREMENT_TYPE]: [
    { label: 'ID', value: 'id' },
    { label: 'Requirement Type', value: 'requirementType' },
  ],
  [MODULES.SUPPLIER]: [
    { label: 'ID', value: 'id' },
    { label: 'Supplier Name', value: 'supplierName' },
    { label: 'Raw Material', value: 'rawMaterial' },
    { label: 'Material Grade', value: 'materialGrade' },
  ],
    [MODULES.CHILD_SALES_ORDER]: [
    { label: 'ID', value: 'id' },
    { label: 'Child SO Number', value: 'childSoNumber' },
    { label: 'Parent SO Number', value: 'parentSoNumber' },
    { label: 'Customer Name', value: 'customerName' },
    { label: 'Order Qty', value: 'totalQtyRequired' },
    { label: 'Requested Date', value: 'requestedDate' },
    { label: 'Scheduled Date', value: 'scheduleDate' },
    { label: 'Attachments', value: 'attachments' },
    { label: 'Status', value: 'status' },

  ],
};

const uomData = [
  {
    id: "Meter",
    status: "Enabled",
    uomName: "Meter",
    daysAgo: "2d",
  },
  {
    id: "CM",
    status: "Disabled",
    uomName: "Centimeter",
    daysAgo: "3d",
  },
];
const CRM_MODULE_VALIDATION_MAP: any = {
  [MODULES.OPPORTUNITY]: 'isOpportunityDetailsData',
  [MODULES.PROSPECT]: 'isProspectDetailsData',
  [MODULES.SUPPLIER]: 'isSupplierDetailsData',
};
const ruleForNumber = [
  {
    pattern: /^[0-9]*$/,
    message: 'Only numeric characters are allowed',
  },
]

export {
  // *******************************Buying Module Start*********************************
  MaterialRequestListingData,
  // *******************************Buying Module END*********************************
  genderOptions,
  leadOwnerOptions,
  leadStatusOptions,
  leadTypeOptions,
  requestTypeOptions,
  salutationOptions,
  industryOptions,
  marketSegmentOptions,
  qualificationStatusOptions,
  printLanguageOptions,
  CUSTOM_WIDTH_100,
  CUSTOM_WIDTH_150,
  commonOptions,
  salesStageOptions,
  opportunityTypeOptions,
  sourceOptions,
  currencyOptions,
  languageOptions,
  statusOptions,
  ItemGroupListingData,
  ListViewMenu,
  DefaultFields,
  DefaultConditions,
  timeZoneOptions,
  uomData,
  CRM_MODULE_VALIDATION_MAP,
  MOBILE_NUMBER_MAX_LENGTH,
  MOBILE_NUMBER_MIN_LENGTH,
  ADD_ADDRESS_MAX_LENGTH,
  ADD_CONTACT_MAX_LENGTH,
  ruleForNumber,
  requirementTypeOptions,
  assignToOptions,
  leadTempratureOptions,
  countryOptions,
  followUpOptions,
  sourceTypeOptions
}