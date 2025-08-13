import dayjs from "dayjs";
export const OPPORTUNITY_DATA = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    key: `${i + 1}`,
    leadId: `Opportunity-${1000 + i}`,
    status: i % 2 === 0 ? 'Active' : 'Inactive',
    jobTitle: i % 3 === 0 ? 'Software Engineer' : 'Product Manager',
    organizationName: ['ABC Company', 'TechCorp', 'Retailify'][i % 3],
    leadTitle: `Opportunity for Project ${i + 1}`,
    name: `User ${i + 1}`,
    age: 22 + (i % 15),
    annualRevenue: 1000000 * (i + 1),
    territory: ['North', 'South', 'East', 'West'][i % 4],
    noOfEmployees: 10 + i * 5,
    industry: ['tech', 'retail', 'manufacturing'][i % 3],
    city: ['New York', 'Los Angeles', 'Chicago', 'Houston'][i % 4],
}));


export const DUMMY_OPPORTUNITY_ITEMS = Array.from({ length: 10 }, (_, i) => {
    const qty = Math.floor(Math.random() * 500 + 1);
    const rate = parseFloat((Math.random() * 500 + 100).toFixed(2));
    return {
        key: `${i + 1}`,
        no: `${i + 1}`,
        itemCode: `ITEM-${2025}-${(i + 1).toString().padStart(4, '0')}`,
        qty,
        rateINR: rate,
        amountINR: parseFloat((qty * rate).toFixed(2)),
    };
});


// DUMMY_PROSPECT_ITEMS
export const DUMMY_PROSPECT_ITEMS = Array.from({ length: 15 }, (_, i) => ({
    key: `PR${(i + 1).toString().padStart(3, '0')}`,
    id: `PR${(i + 1).toString().padStart(3, '0')}`,
    companyName: `Company ${i + 1}`,
    industry: ['Technology', 'Manufacturing', 'Retail', 'Finance', 'Healthcare'][i % 5],
    territory: ['North America', 'Europe', 'Asia', 'South America', 'Africa'][i % 5],
    filter: ['Active', 'New', 'Qualified', 'Contacted'][i % 4],
    createdOn: `2023-${(i % 12 + 1).toString().padStart(2, '0')}-15`,
    status: ['Active', 'New', 'Qualified', 'Contacted'][i % 4],
    owner: ['Alice Johnson', 'Bob Williams', 'Charlie Brown', 'Diana Prince', 'Eve Adams'][i % 5],
}));

// DUMMY_PROSPECT_LEADS (for the Leads tab in Prospect details)
export const DUMMY_PROSPECT_LEADS = Array.from({ length: 10 }, (_, i) => ({
    key: `L${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    leadName: `Lead ${i + 1}`,
    email: `lead${i + 1}@example.com`,
    mobileNo: `90000${(1000 + i).toString()}`,
    leadOwner: ['Alice Johnson', 'Bob Williams'][i % 2],
    status: ['New Lead', 'Contacted', 'Qualified'][i % 3],
}));


// DUMMY_PROSPECT_OPPORTUNITIES (for the Opportunities tab in Prospect details)
export const DUMMY_PROSPECT_OPPORTUNITIES = Array.from({ length: 10 }, (_, i) => ({
    key: `OPP${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    opportunity: `Opportunity ${i + 1}`,
    amount: `$${(10000 * (i + 1)).toLocaleString()}`,
    stage: ['Discovery', 'Proposal', 'Negotiation', 'Closed Won'][i % 4],
    dealOwner: ['Alice Johnson', 'Bob Williams'][i % 2],
    probability: `${40 + i * 5}%`,
    closing: `2024-${((i % 12) + 1).toString().padStart(2, '0')}-30`,
}));

export const DUMMY_LEAD_LISTING_DATA = Array.from({ length: 20 }, (_, i) => ({
    key: `${i + 1}`,
    id: i + 1,
    // leadId: `LEAD-${1000 + i}`,
    name: `User ${i + 1}`,
    product: ['CNC Machine', 'Lathe', '3D Printer', 'Laser Cutter'][i % 4],
    sourceType: ['Website', 'Referral', 'Trade Show', 'Cold Call'][i % 4],
    status: ['Negotiation', 'Qualified', 'Won', 'Lost'][i % 4],
    assignTo: ['Mark', 'John', 'Sarah', 'Emma'][i % 4],
    // jobTitle: i % 2 === 0 ? 'Software Engineer' : 'Product Manager',
    // leadTitle: `Lead for Project ${i + 1}`,
    // organizationName: i % 3 === 0 ? 'TechCorp' : i % 3 === 1 ? 'Retailify' : 'BuildSmart',
    // age: 25 + (i % 10),
    // annualRevenue: 1_000_000 * (i + 1),
    // territory: ['North', 'South', 'East', 'West'][i % 4],
    // noOfEmployees: 10 + (i % 5) * 10,
    // industry: ['Tech', 'Retail', 'Manufacturing', 'Finance'][i % 4],
    // city: ['New York', 'Los Angeles', 'Chicago', 'Houston'][i % 4],
}));


export const DUMMY_APPOINTMENT_ITEMS = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    id: `APP${(i + 1).toString().padStart(3, '0')}`,
    scheduledTime: dayjs().add(i, 'day').hour(10 + i).minute(30), // Future times
    status: ['Scheduled', 'Completed', 'Cancelled', 'Rescheduled'][i % 4],
    customerName: `Customer ${i + 1}`,
    email: `customer${i + 1}@example.com`,
    appointmentWith: ['Sales Team', 'Support Team', 'Management'][i % 3],
    lastUpdated: dayjs().add(i, 'day').hour(10 + i).minute(30), // Future times
}));

// DUMMY_CONTRACT_ITEMS (for the listing page)
export const DUMMY_CONTRACT_ITEMS = Array.from({ length: 10 }, (_, i) => ({
    key: `CON${(i + 1).toString().padStart(3, '0')}`,
    id: `CON${(i + 1).toString().padStart(3, '0')}`,
    partyName: `Party Name ${i + 1}`,
    documentName: `Document ${i + 1} for Party ${i + 1}`,
    status: ['Active', 'Expired', 'Draft', 'Signed'][i % 4],
    fulfillmentStatus: ['Fulfilled', 'Partially Fulfilled', 'Pending'][i % 3],
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`,
    assignedTo: `User ${i % 3 + 1}`
}));

// DUMMY_FULFILLMENT_TERMS (for the nested table in Contract details)
export const DUMMY_FULFILLMENT_TERMS = Array.from({ length: 3 }, (_, i) => ({
    key: `FT${(i + 1)}`,
    no: i + 1,
    fulfilled: i % 2 === 0, // Alternating true/false
    requirement: `Requirement for term ${i + 1}`,
    notes: `Notes for term ${i + 1}.`
}));

export const DUMMY_CONTACT_ITEMS = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    id: `CON00${i + 1}`,
    fullName: `Contact Person ${i + 1}`,
    emailAddress: `contact${i + 1}@example.com`,
    status: i % 2 === 0 ? 'Active' : 'Inactive',
    phone: `98765${String(10000 + i * 1111).slice(-5)}`
}));
export const DUMMY_EMAIL_IDS = Array.from({ length: 2 }, (_, i) => ({
    key: `${i + 1}`,
    no: i + 1,
    email: i === 0 ? 'ayushi@example.com' : 'sam@mailinator.com',
    isPrimary: i === 0 // First one is primary
}));
export const DUMMY_LINK_REFERENCES = Array.from({ length: 2 }, (_, i) => ({
    key: `${i + 1}`,
    no: i + 1,
    linkDocumentType: `Document Type ${i + 1}`,
    linkName: `Link Name ${i + 1}`,
    linkTitle: `Link Title ${i + 1}`
}));

export const DUMMY_LEAD_SOURCE_ITEMS = Array.from({ length: 10 }, (_, i) => ({
    key: `${i + 1}`,
    id: `LS00${i + 1}`,
    name: `Source ${i + 1}`,
    displayOrder: i + 1,
    description: `Description for source ${i + 1}.`,
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`
}))

export const DUMMY_SALES_STAGE_ITEMS = Array.from({ length: 8 }, (_, i) => ({
    key: `${i + 1}`,
    id: `SS00${i + 1}`,
    stageName: `Stage ${i + 1}`,
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`,
    description: `Description for stage ${i + 1}.`
}))

export const DUMMY_OPPORTUNITY_TYPE_ITEMS = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    id: `OT00${i + 1}`,
    name: `Opportunity Type ${i + 1}`,
    description: `Description for opportunity type ${i + 1}.`,
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`
}))
export const DUMMY_LEAD_TYPE_ITEMS = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    id: `OT00${i + 1}`,
    family: `Family ${i + 1}`,
    name: `Series ${i + 1}`,
    category: `Category ${i + 1}`,
    specifications: `Specifications for ${i + 1}.`,
    description: `Description ${i + 1}.`,
    displayOrder: i + 1,
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`
}));
export const DUMMY_LEAD_STATUS_ITEMS = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    id: `OT00${i + 1}`,
    name: `Lead Status ${i + 1}`,
    status: i % 2 === 0 ? 'Active' : 'Inactive',
    description: `Description for lead status ${i + 1}.`,
    displayOrder: i + 1,
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`
}));
export const DUMMY_INDUSTRY_TYPE_ITEMS = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    id: `OT00${i + 1}`,
    name: `Industry Type ${i + 1}`,
    description: `Description for industry type ${i + 1}.`,
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`
}))
export const DUMMY_MARKET_SEGMENT_ITEMS = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    id: `MS00${i + 1}`,
    segmentName: `Market Segment ${i + 1}`,
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`
}))
// src/dummyData.ts

// DUMMY_CAMPAIGN_ITEMS (for the listing page)
export const DUMMY_CAMPAIGN_ITEMS = Array.from({ length: 10 }, (_, i) => ({
    key: `CAMP${(i + 1).toString().padStart(3, '0')}`,
    id: `CAMP${(i + 1).toString().padStart(3, '0')}`,
    campaignName: `Campaign ${i + 1}`,
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`
}))
export const DUMMY_EMAIL_CAMPAIGN_ITEMS = Array.from({ length: 10 }, (_, i) => ({
    key: `CAMP${(i + 1).toString().padStart(3, '0')}`,
    id: `CAMP${(i + 1).toString().padStart(3, '0')}`,
    campaignName: `Campaign ${i + 1}`,
    recipient: `Customer ${i + 1}`,
    emailCampaignFor: ['Sales Team', 'Support Team', 'Management'][i % 3],
    startDate: dayjs().add(i, 'day').hour(10 + i).minute(30), // Future times
}))

export const DUMMY_CAMPAIGN_SCHEDULES = Array.from({ length: 3 }, (_, i) => ({
    key: `SCH${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    emailTemplate: ['Welcome Email', 'Follow-up Email', 'Discount Offer'][i],
    sendAfterDays: [0, 3, 7][i]
}))
// src/dummyData.ts

// DUMMY_NEWSLETTER_ITEMS (for the listing page)
export const DUMMY_NEWSLETTER_ITEMS = [
    { key: '1', id: 'NL001', subject: 'Monthly Update - June 2024', senderEmail: 'info@company.com', audience: 'All Subscribers', lastUpdated: '1d' },
    { key: '2', id: 'NL002', subject: 'Special Offer This Week!', senderEmail: 'sales@company.com', audience: 'Customers', lastUpdated: '3d' },
    { key: '3', id: 'NL003', subject: 'Product News Digest', senderEmail: 'news@company.com', audience: 'Leads & Prospects', lastUpdated: '1w' },
];

// DUMMY_NEWSLETTER_AUDIENCE (for the nested table in Newsletter details)
export const DUMMY_NEWSLETTER_AUDIENCE = [
    { key: 'AUD001', no: 1, emailGroup: 'All Customers', totalSubscribers: 1500 },
    { key: 'AUD002', no: 2, emailGroup: 'Website Leads', totalSubscribers: 500 },
];

// DUMMY_NEWSLETTER_ATTACHMENTS (for the nested table in Newsletter details)
export const DUMMY_NEWSLETTER_ATTACHMENTS = [
    { key: 'ATT001', no: 1, attachmentName: 'Product_Catalog_2024.pdf' },
    { key: 'ATT002', no: 2, attachmentName: 'Whitepaper_Q2_2024.docx' },
];
// src/dummyData.ts

// DUMMY_CONTRACT_TEMPLATE_ITEMS (for the listing page)
export const DUMMY_CONTRACT_TEMPLATE_ITEMS = [
    { key: '1', id: 'CTPL001', title: 'Standard Sales Contract V1', lastUpdated: '5d' },
    { key: '2', id: 'CTPL002', title: 'Service Level Agreement (SLA) Base', lastUpdated: '2d' },
    { key: '3', id: 'CTPL003', title: 'NDA Template - General', lastUpdated: '1w' },
    { key: '4', id: 'CTPL004', title: 'Partnership Agreement Draft', lastUpdated: '3d' },
];

// DUMMY_TEMPLATE_FULFILLMENT_TERMS (for the nested table in Contract Template details)
export const DUMMY_TEMPLATE_FULFILLMENT_TERMS = [
    { key: 'TFT001', no: 1, fulfilled: false, notes: 'Client signature required.' },
    { key: 'TFT002', no: 2, fulfilled: true, notes: 'Internal approval completed.' },
];
// src/dummyData.ts

// DUMMY_CUSTOMER_ITEMS (for the listing page)
export const DUMMY_CUSTOMER_ITEMS = Array.from({ length: 3 }, (_, i) => ({
    key: `CUST${(i + 1).toString().padStart(3, '0')}`,
    id: `CUST${(i + 1).toString().padStart(3, '0')}`,
    name: `Customer ${i + 1}`,
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`,
    fax: '555-0101',
    numberOfEmployees: 100,
    industry: 'Technology',
    marketSegment: 'Enterprise',
    customerType: 'Premium',
    colorCode: '#FF0000',
    annualRevenue: 1000000

}))

// [
//     {
//         key: '1',
//         id: 'CUST001',
//         name: 'Smart Innovations Inc.',
//         annualRevenue: 1000000,
//         fax: '555-0101',
//         numberOfEmployees: 100,
//         industry: 'Technology',
//         marketSegment: 'Enterprise',
//         customerType: 'Premium',
//         colorCode: '#FF0000', // Red
//     },
//     {
//         key: '2',
//         id: 'CUST002',
//         name: 'Tech Solutions LLC',
//         annualRevenue: 500000,
//         fax: '555-0202',
//         numberOfEmployees: 50,
//         industry: 'Consulting',
//         marketSegment: 'SMB',
//         customerType: 'Royal',
//         colorCode: '#00FF00', // Green
//     },
//     {
//         key: '3',
//         id: 'CUST003',
//         name: 'Global Manufacturing Co.',
//         annualRevenue: 5000000,
//         fax: '555-0303',
//         numberOfEmployees: 500,
//         industry: 'Manufacturing',
//         marketSegment: 'Enterprise',
//         customerType: 'Premium',
//         colorCode: '#0000FF', // Blue
//     },
//     {
//         key: '4',
//         id: 'CUST004',
//         name: 'Future Retail Group',
//         annualRevenue: 750000,
//         fax: '555-0404',
//         numberOfEmployees: 75,
//         industry: 'Retail',
//         marketSegment: 'SMB',
//         customerType: 'Premium',
//         colorCode: '#FFFF00', // Yellow
//     },
// ];


// DUMMY_CUSTOMER_CREDIT_LIMITS (for Credit Limit & Payment Terms table)
export const DUMMY_CUSTOMER_CREDIT_LIMITS = [
    { key: 'CL001', no: 1, company: 'Smart', creditLimit: 50000, bypassCreditLimitCheck: false },
    { key: 'CL002', no: 2, company: 'Global', creditLimit: 100000, bypassCreditLimitCheck: true },
];

// DUMMY_CUSTOMER_DEFAULT_ACCOUNTS (for Default Accounts table)
export const DUMMY_CUSTOMER_DEFAULT_ACCOUNTS = [
    { key: 'DA001', no: 1, company: 'Smart', defaultAccount: 'Sales - Default' },
    { key: 'DA002', no: 2, company: 'Global', defaultAccount: 'Services - Default' },
];

// DUMMY_CUSTOMER_SALES_TEAM (for Sales Team table)
export const DUMMY_CUSTOMER_SALES_TEAM = [
    { key: 'ST001', no: 1, salesPerson: 'John Doe', contribution: 0.50, netTotal: 50000, commissionRate: 0.05, incentives: 2500 },
    { key: 'ST002', no: 2, salesPerson: 'Jane Smith', contribution: 0.30, netTotal: 30000, commissionRate: 0.03, incentives: 900 },
];

// DUMMY_CUSTOMER_PORTAL_USERS (for Customer Portal Users table)
export const DUMMY_CUSTOMER_PORTAL_USERS = [
    { key: 'PU001', no: 1, user: 'portaluser1@example.com' },
    { key: 'PU002', no: 2, user: 'portaluser2@example.com' },
];
export const DUMMY_CUSTOMER_CREDIT_LIMIT = [
    { key: 'CL1', no: 1, company: 'Smart', creditLimit: '0.00', bypassCreditCheck: false },
    { key: 'CL2', no: 2, company: 'Smart', creditLimit: '0.00', bypassCreditCheck: false },
];


// DUMMY_QUOTATION_ITEMS (for the listing page)
export const DUMMY_QUOTATION_ITEMS = Array.from({ length: 10 }, (_, i) => ({
    key: `QUO${(i + 1).toString().padStart(3, '0')}`,
    id: `QUO${(i + 1).toString().padStart(3, '0')}`,
    title: `Quotation ${i + 1}`,
    quotationTo: `Customer ${i + 1}`,
    party: `Party ${i + 1}`,
    date: `2024-06-${(i + 1).toString().padStart(2, '0')}`,
    orderType: `Order Type ${i + 1}`,
    lastUpdated: `2d`
}))


export const DUMMY_QUOTATION_PRODUCTS = Array.from({ length: 12 }, (_, i) => ({
    key: `QP${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    itemCode: ['WEB-BASIC', 'CMS-PRO'][i % 2],
    quantity: 1,
    rate: [27000, 46000][i % 2],
    amount: [27000, 46000][i % 2],
}))


export const DUMMY_QUOTATION_TAXES_CHARGES = Array.from({ length: 12 }, (_, i) => ({
    key: `QTC${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    type: ['Sales Tax', 'Shipping Charges'][i % 2],
    accountHead: ['GST Payable', 'Shipping Charges'][i % 2],
    taxRate: [0.18, 0.10][i % 2],
    amount: [12000, 10000][i % 2],
    total: [14160, 11000][i % 2],
}))


export const DUMMY_QUOTATION_PAYMENT_SCHEDULE = Array.from({ length: 12 }, (_, i) => ({
    key: `QPS${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    paymentTerm: ['Advance', 'Completion'][i % 2],
    description: ['50% upfront', 'Remaining 50% on completion'][i % 2],
    dueDate: ['2024-06-20', '2024-07-15'][i % 2],
    invoicePortion: [0.50, 0.50][i % 2],
    paymentAmount: [36500, 36500][i % 2],
}))

export const DUMMY_SALES_ORDER_ITEMS = Array.from({ length: 10 }, (_, i) => ({
    key: `SO${(i + 1).toString().padStart(3, '0')}`,
    id: `SO${(i + 1).toString().padStart(3, '0')}`,
    itemCode: `IC-${(i + 1).toString().padStart(3, '0')}`,
    quotationReferenceNo: `QN-${(i + 1).toString().padStart(3, '0')}`,
    customerName: `Customer ${(i + 1)}`,
    totalQtyRequired: (i + 1) * 100,
    deliverySchedule: `2025-07-10`,
    currency: i % 2 === 0 ? 'INR' : 'Euro',
    paymentTerms: i % 2 === 0 ? 'Net 30 days' : 'Net 60 days',
    specialInstructions: 'To be packed carefully',
    dispatchWarehouse: `Warehouse-${(i % 4) + 1}AHM`
}));


export const DUMMY_SALES_ORDER_PRODUCTS = Array.from({ length: 12 }, (_, i) => ({
    key: `SOP${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    itemCode: ['ITEM-001', 'ITEM-002'][i % 2],
    deliveryDate: ['2024-06-20', '2024-06-22'][i % 2],
    quantity: [10, 5][i % 2],
    rate: [100, 250][i % 2],
    amount: [1000, 1250][i % 2],
}))

export const DUMMY_SALES_ORDER_TAXES_CHARGES = Array.from({ length: 12 }, (_, i) => ({
    key: `SOTC${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    type: ['Sales Tax', 'Shipping Charges'][i % 2],
    accountHead: ['GST Payable', 'Shipping Charges'][i % 2],
    taxRate: [0.05, 0.10][i % 2],
    amount: [50, 100][i % 2],
    total: [1050, 1100][i % 2],
}))

export const DUMMY_SALES_ORDER_PAYMENT_SCHEDULE = Array.from({ length: 12 }, (_, i) => ({
    key: `SOPS${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    paymentTerm: ['Advance', 'Completion'][i % 2],
    description: ['50% upfront', 'Remaining 50% on completion'][i % 2],
    dueDate: ['2024-06-20', '2024-07-15'][i % 2],
    invoicePortion: [0.50, 0.50][i % 2],
    paymentAmount: [1125, 1125][i % 2],
}))

export const DUMMY_SALES_ORDER_SALES_TEAM = Array.from({ length: 12 }, (_, i) => ({
    key: `SOST${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    salesPerson: 'John Doe',
    contribution: 0.7,
    netTotal: 1575,
    commissionRate: 0.05,
    incentives: 78.75
}))
// src/dummyData.ts

// --- Sales Partner Dummy Data ---
export const DUMMY_SALES_PARTNER_ITEMS = Array.from({ length: 10 }, (_, i) => ({
    key: `SP${(i + 1).toString().padStart(3, '0')}`,
    id: `SP${(i + 1).toString().padStart(3, '0')}`,
    title: `Sales Partner ${i + 1}`,
    customer: `Customer ${i + 1}`,
    company: `Company ${i + 1}`,
    status: ['Active', 'Inactive'][i % 2],
    lastUpdated: `1d`
}))



export const DUMMY_SALES_PARTNER_TARGETS = Array.from({ length: 10 }, (_, i) => ({
    key: `SPT${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    itemGroup: ['Electronics', 'Software'][i % 2],
    fiscalYear: '2024',
    targetQty: [100, 50][i % 2],
    targetAmount: [500000, 750000][i % 2],
    targetDistribution: [0.60, 0.40][i % 2],
}))


// --- Sales Person Dummy Data ---
export const DUMMY_SALES_PERSON_ITEMS = Array.from({ length: 10 }, (_, i) => ({
    key: `SPR${(i + 1).toString().padStart(3, '0')}`,
    id: `SPR${(i + 1).toString().padStart(3, '0')}`,
    status: ['Enabled', 'Disabled'][i % 2],
    salesPersonName: `Sales Person ${i + 1}`,
    parentSalesPerson: ['John Doe', 'Alice Johnson'][i % 2],
    isGroup: i % 2 === 0,
    lastUpdated: `1d`

}))


export const DUMMY_SALES_PERSON_TARGETS = Array.from({ length: 10 }, (_, i) => ({
    key: `SPRT${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    itemGroup: ['Electronics', 'Services'][i % 2],
    fiscalYear: '2024',
    targetQty: [200, 10][i % 2],
    targetAmount: [1000000, 250000][i % 2],
    targetDistribution: [0.75, 0.25][i % 2],
}))
// src/dummyData.ts

// DUMMY_DEALER_ITEMS (for the listing page)
export const DUMMY_DEALER_ITEMS = Array.from({ length: 10 }, (_, i) => ({
    key: `DLR${(i + 1).toString().padStart(3, '0')}`,
    id: `DLR${(i + 1).toString().padStart(3, '0')}`,
    dealerName: `Dealer ${i + 1}`,
    dealerGroup: ['Premium', 'Standard'][i % 2],
    territory: ['South India', 'West India'][i % 2],
    lastUpdated: `1w`
}))
//  [
// { key: '1', id: 'DLR001', dealerName: 'AutoCorp Dealers', dealerGroup: 'Premium', territory: 'South India', lastUpdated: '1w' },
// { key: '2', id: 'DLR002', dealerName: 'City Motors Hub', dealerGroup: 'Standard', territory: 'West India', lastUpdated: '3d' },
// { key: '3', id: 'DLR003', dealerName: 'East Coast Autos', dealerGroup: 'Premium', territory: 'East India', lastUpdated: '2w' },
// ];

// DUMMY_DEALER_CREDIT_LIMITS (for Credit Limit & Payment Terms table in Accounting tab)
export const DUMMY_DEALER_CREDIT_LIMITS = Array.from({ length: 12 }, (_, i) => ({
    key: `DCL${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    company: ['AutoCorp', 'City Motors'][i % 2],
    creditLimit: [75000, 120000][i % 2],
    bypassCreditLimitCheck: [false, true][i % 2],
}))
// [
// { key: 'DCL001', no: 1, company: 'AutoCorp', creditLimit: 75000, bypassCreditLimitCheck: false },
// { key: 'DCL002', no: 2, company: 'City Motors', creditLimit: 120000, bypassCreditLimitCheck: true },
// ];

// DUMMY_DEALER_DEFAULT_ACCOUNTS (for Default Accounts table in Accounting tab)
export const DUMMY_DEALER_DEFAULT_ACCOUNTS = Array.from({ length: 12 }, (_, i) => ({
    key: `DDA${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    company: ['AutoCorp', 'City Motors'][i % 2],
    defaultAccount: ['Dealer - Sales Default', 'Dealer - Service Default'][i % 2],
}))
//  [
// { key: 'DDA001', no: 1, company: 'AutoCorp', defaultAccount: 'Dealer - Sales Default' },
// { key: 'DDA002', no: 2, company: 'City Motors', defaultAccount: 'Dealer - Service Default' },
// ];

// DUMMY_DEALER_SALES_TEAM (for Sales Team table in Sales Team tab)
export const DUMMY_DEALER_SALES_TEAM = Array.from({ length: 12 }, (_, i) => ({
    key: `DST${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    salesPerson: ['Ravi Kumar', 'Priya Sharma'][i % 2],
    contribution: [0.60, 0.40][i % 2],
    netTotal: [60000, 40000][i % 2],
    commissionRate: [0.04, 0.035][i % 2],
    incentives: [2400, 1400][i % 2],
}))
//  [
// { key: 'DST001', no: 1, salesPerson: 'Ravi Kumar', contribution: 0.60, netTotal: 60000, commissionRate: 0.04, incentives: 2400 },
// { key: 'DST002', no: 2, salesPerson: 'Priya Sharma', contribution: 0.40, netTotal: 40000, commissionRate: 0.035, incentives: 1400 },
// ];

// DUMMY_DEALER_PORTAL_USERS (for Dealer Portal Users table in Portal Users tab)
export const DUMMY_DEALER_PORTAL_USERS = Array.from({ length: 12 }, (_, i) => ({
    key: `DPU${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    user: ['dealeruser1@example.com', 'dealeruser2@example.com'][i % 2],
}))
// src/dummyData.ts

// DUMMY_TERRITORY_ITEMS (for the listing page)
export const DUMMY_TERRITORY_ITEMS = Array.from({ length: 12 }, (_, i) => ({
    key: `TR${(i + 1).toString().padStart(3, '0')}`,
    id: `TR${(i + 1).toString().padStart(3, '0')}`,
    territoryName: `Territory ${i + 1}`,
    parentTerritory: ['All Territories', 'North Region'][i % 2],
    isGroup: [false, true][i % 2],
    territoryManager: ['Manager A', 'Manager B'][i % 2],
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`
}))

export const DUMMY_TERRITORY_TARGETS = Array.from({ length: 12 }, (_, i) => ({
    key: `TT${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    itemGroup: ['Electronics', 'Home Appliances'][i % 2],
    fiscalYear: '2024',
    targetQty: [500, 200][i % 2],
    targetAmount: [1000000, 750000][i % 2],
    targetDistribution: [0.50, 0.25][i % 2],
}))
export const DUMMY_EMAIL_GROUP_ITEMS = Array.from({ length: 10 }, (_, i) => ({
    key: `CAMP${(i + 1).toString().padStart(3, '0')}`,
    id: `CAMP${(i + 1).toString().padStart(3, '0')}`,
    groupName: `Campaign ${i + 1}`,
    recipient: `Customer ${i + 1}`,
    emailGroupFor: ['Sales Team', 'Support Team', 'Management'][i % 3],
    startDate: dayjs().add(i, 'day').hour(10 + i).minute(30), // Future times
}))

export const DUMMY_CUSTOMER_GROUP_ITEMS = Array.from({ length: 10 }, (_, i) => ({
    key: `CG${(i + 1).toString().padStart(3, '0')}`,
    id: `CG${(i + 1).toString().padStart(3, '0')}`,
    customerGroupName: `Customer Group ${i + 1}`,
    parentCustomerGroup: ['All Customer Groups', 'Government'][i % 2],
    isGroup: [false, true][i % 2],
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`
}))
export const DUMMY_CUSTOMER_GROUP_CREDIT_LIMITS = Array.from({ length: 10 }, (_, i) => ({
    key: `CGCL${(i + 1).toString().padStart(3, '0')}`,
    no: i + 1,
    company: ['Company A', 'Company B'][i % 2],
    creditLimit: [50000, 100000][i % 2],
    bypassCreditLimitCheck: [false, true][i % 2],
}))

export const DUMMY_ROLLER_TYPE_ITEMS = Array.from({ length: 13 }, (_, i) => ({
    key: `${i + 1}`,
    srNo: i + 1,
    code: `RT00${i + 1}`,
    name: `Roller Type ${i + 1}`,
    description: `Description for Roller Type ${i + 1}`,
    active: [true, false][i % 2],
}))

export const DUMMY_MATERIAL_GRADE_ITEMS = Array.from({ length: 3 }, (_, i) => ({
    key: `${i + 1}`,
    srNo: i + 1,
    materialGradeId: `MG00${i + 1}`,
    gradeName: `EN${i + 8}`,
    description: `General purpose steel for shafts and axles.`,
}))

export const DUMMY_CUSTOMER_MASTER_ITEMS = Array.from({ length: 3 }, (_, i) => ({
    key: `${i + 1}`,
    srNo: i + 1,
    name: `Customer ${i + 1}`,
    gstin: `GSTIN${i + 1}`,
    address: `Address ${i + 1}`,
    contactPerson: `Contact Person ${i + 1}`,
    emailId: `customer${i + 1}@example.com`,
    phoneNumber: `123456789${i + 1}`,
    customerType: ['Domestic', 'OEM', 'Export'][i % 3],
    colorCode: ['Green', 'Red', 'Blue'][i % 3],
}))

export const DUMMY_DEPARTMENT_MASTER_ITEMS = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    srNo: i + 1,
    departmentName: `Department ${i + 1}`,
    departmentCode: `D${(i + 1).toString().padStart(2, '0')}`,
    hodSupervisor: `HOD${(i + 1).toString().padStart(2, '0')}`,
    departmentChecker: `Checker${(i + 1).toString().padStart(2, '0')}`,
}))
// src/dummyData.ts

// --- Raw Material Specification Dummy Data ---
export const DUMMY_RAW_MATERIAL_SPECIFICATION_ITEMS = [
    { key: '1', srNo: 1, itemCode: 'TP-08-S2100-SKF', customerName: 'John', supplier: 'By Customer', materialGrade: 'EN8', returnRemainingMaterial: true, returnScrapMaterial: false },
    { key: '2', srNo: 2, itemCode: 'TP-08-S2100-SKF', customerName: 'Mark', supplier: 'Approved Supplier', materialGrade: 'EN10', returnRemainingMaterial: false, returnScrapMaterial: true },
    { key: '3', srNo: 3, itemCode: 'TP-09-A3000-XYZ', customerName: 'Jane', supplier: 'Vendor A', materialGrade: 'SS304', returnRemainingMaterial: true, returnScrapMaterial: true },
];

// --- Input Material Attributes Dummy Data ---
export const DUMMY_INPUT_MATERIAL_ATTRIBUTES_ITEMS = [
    { key: '1', srNo: 1, inputMaterial: 'Steel Coil', primaryAttribute: 'Coil Id', additionalAttribute1: 'Heat No', additionalAttribute2: 'Wire Size', additionalAttribute3: 'Coil Weight' },
    { key: '2', srNo: 2, inputMaterial: 'Steel Sheet', primaryAttribute: 'Sheet ID', additionalAttribute1: 'Sheet thickness', additionalAttribute2: 'Surface condition', additionalAttribute3: 'Temper' },
    { key: '3', srNo: 3, inputMaterial: 'Aluminum Bar', primaryAttribute: 'Bar Length', additionalAttribute1: 'Diameter', additionalAttribute2: 'Alloy Type', additionalAttribute3: 'Finish' },
];

export const DUMMY_RFQ_ITEMS =
    Array.from({ length: 3 }, (_, i) => ({
        key: `${i + 1}`,
        srNo: i + 1,
        rfqId: `RFQ00${i + 1}`,
        opportunityId: `OP-00${i + 1}`,
        itemCode: `IC-00${i + 1}`,
        deliveryScheduled: `25-07-2025`,
        requestedQuantity: 100,
        quotationValidityDays: 90,
        quoteSubmissionDate: `09-07-2025`,
        paymentTerms: `Net 30 days`,
        totalCost: 50000,
        status: `Hold`,
        documents: ['doc1.pdf', 'doc2.pdf'],
    }))


// --- Department Dummy Data ---
export const DUMMY_DEPARTMENTS = Array.from({ length: 5 }, (_, i) => ({
    key: `DEP${(i + 1).toString().padStart(3, '0')}`,
    id: `DEP${(i + 1).toString().padStart(3, '0')}`,
    departmentName: `Department ${i + 1}`,
    departmentCode: `D${(i + 1).toString().padStart(2, '0')}`,
    departmentHOD: `HOD${(i + 1).toString().padStart(2, '0')}`,
    departmentChecker: `Checker${(i + 1).toString().padStart(2, '0')}`,
    lastUpdated: '2024-07-28',
}))

// --- Machine Dummy Data ---
export const DUMMY_MACHINES = Array.from({ length: 10 }, (_, i) => ({
    key: `M-${(1 + i).toString().padStart(3, '0')}`,
    machineId: `M-${(1 + i).toString().padStart(3, '0')}`,
    machineName: i % 3 === 0 ? 'Rough Grinder 2 mm' : (i % 3 === 1 ? 'Heating Machine' : '1000-C Furnace'),
    mainCategory: i % 2 === 0 ? 'Machining' : 'Heat Treatment',
    subCategory: i % 2 === 0 ? 'CNC Turning' : 'Induction Hardening',
    department: 'Heading',
    process: 'Heading',
    status: i % 2 === 0,
}));

// src/dummyData.ts

// ... (previous dummy data)

export const DUMMY_CUSTOMER_TYPES = Array.from({ length: 12 }, (_, i) => ({
    key: `CUST00${(i + 1).toString().padStart(3, '0')}`,
    id: i + 1,
    customerType: `Customer Type ${(i + 1)}`,
    description: `Description for Customer Type ${(i + 1)}`,
    discountPercentage: i % 2 === 0 ? 10 : null,

}))
// src/dummyData.ts

// ... (previous dummy data)

export const DUMMY_PROCESSES = Array.from({ length: 12 }, (_, i) => ({
    key: `PROC00${(i + 1).toString().padStart(3, '0')}`,
    id: i + 1,
    processName: `Process ${(i + 1)}`,
    description: `Description for Process ${(i + 1)}`,
    status: i % 2 === 0,

}))

export const DUMMY_PARAMETER = Array.from({ length: 12 }, (_, i) => ({
    key: `PARA00${(i + 1).toString().padStart(3, '0')}`,
    id: i + 1,
    parameterName: `Parameter ${(i + 1)}`,
    description: `Description for Parameter ${(i + 1)}`,
    instrument: `Instrument ${(i + 1)}`,
    status: i % 2 === 0,

}))
export const DUMMY_INSTRUMEENT = Array.from({ length: 12 }, (_, i) => ({
    key: `INST00${(i + 1).toString().padStart(3, '0')}`,
    id: i + 1,
    instrumentName: `Instrument ${(i + 1)}`,
    description: `Description for Instrument ${(i + 1)}`,
    status: i % 2 === 0,

}))
export const PROCESS_RECIPE = Array.from({ length: 12 }, (_, i) => ({
    key: `PRRE00${(i + 1).toString().padStart(3, '0')}`,
    id: i + 1,
    itemCode: `TP-08-5210${(i + 1)}-SKF `,
    materialGrade: `EN${(i + 1)}`,
    totalLoss: `${(i + 1)}`,
    status: i % 2 === 0,

}))


export const DUMMY_ATTRIBUTES = Array.from({ length: 12 }, (_, i) => ({
    key: `ATTR00${(i + 1).toString().padStart(3, '0')}`,
    id: i + 1,
    attributeName: `Attribute ${(i + 1)}`,
    attributeValue: `Value for Attribute ${(i + 1)}`,
}))

export const DUMMY_VARIANTS = Array.from({ length: 12 }, (_, i) => ({
    key: `VAR00${(i + 1).toString().padStart(3, '0')}`,
    id: i + 1,
    productName: `Product ${(i + 1)}`,
    attributeName: `Attribute ${(i + 1)}`,
    variantName: `Variant ${(i + 1)}`,
    variantSpecificCost: 10000,
    description: `Description for Variant ${(i + 1)}`,
}))
export const DUMMY_CATEGORIES = [
    {
        key: 'CAT001',
        id: 1,
        categoryName: 'Capacity',
    },
    {
        key: 'CAT002',
        id: 2,
        categoryName: 'Turret',
    },
];
export const DUMMY_DISCOUNTS = Array.from({ length: 10 }, (_, i) => ({
    key: `DISC00${(i + 1).toString().padStart(3, '0')}`,
    id: i + 1,
    name: `Discount ${(i + 1)}`,
    discountType: ['percentage', 'fixed'][i % 2],
    discountPercentage: i % 2 === 0 ? 10 : null,
    discountFixedAmount: i % 2 === 0 ? null : 100,
    minimumOrderQty: i % 2 === 0 ? 10 : null,
    autoApply: i % 2 === 0,
}))


export const DUMMY_PRICING = Array.from({ length: 10 }, (_, i) => ({
    key: `PRIC00${(i + 1).toString().padStart(3, '0')}`,
    id: i + 1,
    customerGroup: `Customer Group ${(i + 1)}`,
    productCode: `PRD-${(i + 1).toString().padStart(3, '0')}`,
    price: 1000,
    lastUpdated: `2025-08-${(i + 1).toString().padStart(2, '0')}`,
}))

export const DUMMY_CUSTOMER_SPECIFICATION_OPTIONS = Array.from({ length: 10 }, (_, i) => ({
    key: `CSO00${(i + 1).toString().padStart(3, '0')}`,
    itemCode: `CSO00${(i + 1).toString().padStart(3, '0')}`,
    id: i + 1,
    qty: 10,
    rateINR: 1250.5,
    amountINR: 12505,
}))



export const DUMMY_CUSTOMER_TYPE_PRICING = Array.from({ length: 10 }, (_, i) => ({
    key: `CTPR00${(i + 1).toString().padStart(3, '0')}`,
    id: i + 1,
    customerType: `Customer Type ${(i + 1)}`,
    discount: 10.5,
    effectiveFrom: '2025-08-01',
    effectiveTo: '2025-12-31',
    discountPercentage: i % 2 === 0 ? 10 : null,

    applyAll: true,
}))



export const DUMMY_ITEM_MASTER_DATA = Array.from({ length: 10 }, (_, i) => ({
    key: `IC-${100 + i}`,
    itemCode: `IC-${100 + i}`,
    itemFamily: i % 2 === 0 ? 'CNC Turning Centers' : 'CNC Vertical Centers',
    itemSeries: `P${(400 + i).toString().padStart(3, '0')}FCxxC`,
    itemName: `${(40 + i).toString().padStart(2, '0')} Chip`,
    itemSource: i % 2 === 0 ? 'Purchase' : 'Job Work',
    itemType: i % 3 === 0 ? 'Finished Good' : (i % 3 === 1 ? 'Semi - Finished Good' : 'Raw Material'),
    materialGrade: i % 2 === 0 ? 'EC-001' : 'EX-41G',
    salesUOM: i % 2 === 0 ? 'mm' : 'pieces',
    defaultWarehouse: `WC-${(1 + i).toString().padStart(3, '0')}`,
}));

export const DUMMY_PROPERTY_DATA = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    no: i + 1,
    propertyName: i % 2 === 0 ? 'Height' : 'Weight',
    value: i % 2 === 0 ? `${25 + i} cm` : `${25 + i} kg`,
}));

export const DUMMY_SPECIFICATION_CATEGORY_ITEMS = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    id: `OT00${i + 1}`,
    specificationCategory: `Specification Category ${i + 1}`,
    description: `Description for opportunity type ${i + 1}.`,
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`
}))
export const DUMMY_ITEM_SPECIFICATION_ITEMS = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    id: `OT00${i + 1}`,
    itemSpecification: `Item Specification ${i + 1}`,
    specificationCategory: `Specification Category ${i + 1}`,
    description: `Description for opportunity type ${i + 1}.`,
    lastUpdated: `2024-06-${(i + 1).toString().padStart(2, '0')} ${10 + i}:00 AM`
}))


export const DUMMY_MOCK_PROCESSES = Array.from({ length: 2 }, (_, i) => ({
    key: `${i + 1}`,
    machine: "MC-001",
    processName: i === 0 ? "Wire Draw" : "Heading",
    eligibleLoss: i === 0 ? 0 : 5,
    parameters: i === 0
        ? Array.from({ length: 3 }, (_, j) => ({
            name: ["Big OD", "Mid OD", "Small OD"][j],
            uom: "mm",
            ucl: 12,
            lcl: 10,
            deviationAllowed: "Yes",
            description: "Allowed as per machine",
        }))
        : [
            {
                name: "Big OD",
                uom: "mm",
                ucl: 12,
                lcl: 10,
                deviationAllowed: "No",
                description: "-",
            },
        ],
}));

const machineLabels = ["MC-001", "MC-002"];

export const DUMMY_MACHINE_OPTIONS = Array.from({ length: machineLabels.length }, (_, i) => ({
    value: machineLabels[i],
    label: machineLabels[i],
}));


const processLabels = ["Wire Draw", "Heading"];

export const DUMMY_PROCESS_OPTIONS = Array.from({ length: processLabels.length }, (_, i) => ({
    value: processLabels[i],
    label: processLabels[i],
}));
export const DUMMY_REQUIREMENT_TYPE_DATA = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    requirementType: `Requirement Type ${(i + 1)}`,
}));


export const DUMMY_PRODUCT_DATA = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    no: i + 1,
    product: `MAT-MR-2025-000${(i + 1)}`,
    qty: `${(i + 1) * 10} `,
    expectedDeliveryDate: `${(i + 1).toString().padStart(2, '0')}-08-2025`,
    description: `Description for Product ${(i + 1)}`,
}));
export const DUMMY_OPPORTUNITY_PRODUCT_DATA = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    no: i + 1,
    product: `MAT-MR-2025-000${(i + 1)}`,
    productModal: `Product Modal ${(i + 1)}`,
    qty: `${(i + 1) * 10} `,
    expectedDeliveryDate: `${(i + 1).toString().padStart(2, '0')}-08-2025`,
    description: `Description for Product ${(i + 1)}`,
}));

export const DUMMY_JOB_DATA = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    no: i + 1,
    product: `MAT-MR-2025-000${(i + 1)}`,
    specification: `MAT-MR-2025-000${(i + 1)}`,
    qty: `${(i + 1) * 10} `,
    expectedDeliveryDate: `${(i + 1).toString().padStart(2, '0')}-08-2025`,
    description: `Description for Product ${(i + 1)}`,
}));
export const DUMMY_PRODUCT_IMAGE_DATA = Array.from({ length: 2 }, (_, i) => ({
    key: `${i + 1}`,
    no: i + 1,
    attachmentName: `Product ${(i + 1)} Attachment`,
    description: `Description for Product ${(i + 1)}`,
}));

export const DUMMY_PARAMETERS_DATA = Array.from({ length: 17 }, (_, i) => ({
    key: `P-${i + 1}`,
    srNo: i + 1,
    parameterName: ['Big OD', 'Mid OD', 'Taper Variation', 'Z.H. Ovality', 'Length', 'Face Runout', 'Radius Runout (RCD & RCR)', 'Dimention Runout', 'Indiameter Dimention', 'Height', 'Hole Depth', 'Hardness (HRC)', 'Width', 'Face Radius', 'Face Ra', 'OD Profile', 'OD Ra'][i],
    uom: i % 2 === 0 ? 'mm' : 'mm',
    instrument: `Instrument-${(i % 3) + 1}`,
    description: i % 2 === 0 ? 'Be careful while using the instrument' : 'Check with supervisor',
    actions: '',
}));

export const DUMMY_DEPARTMENT_WITH_RAW_MATERIAL_DATA = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    department: `Department ${(i + 1)}`,
    description: `Description for Department ${(i + 1)}`,
    process: `Process ${(i + 1)}`,
    rawMaterial: `Raw Material ${(i + 1)}`,
    grade: `Grade ${(i + 1)}`,
    frequency: `Frequency ${(i + 1)}`,
    uom: `UOM ${(i + 1)}`
}))

export const DUMMY_SUPPLIER_DATA = Array.from({ length: 2 }, (_, i) => ({
    key: `${i + 1}`,
    supplierName: i + 1,
    rawMaterial: `Raw Material ${(i + 1)}`,
    materialGrade: `Material Grade ${(i + 1)}`,
}));

export const DUMMY_SUPPLIER_RAW_MATERIAL_DATA = Array.from({ length: 2 }, (_, i) => ({
    key: `${i + 1}`,
    rawMaterial: `Raw Material ${(i + 1)}`,
    grade: `A`,
    uom: `KG`,
    rate: `${(i + 100)}`,
}));


const catalogItems = [
    { productName: 'DX 60 x DX 100', variants: 'DX 60 / DX 100' },
    { productName: 'DX 80 x DX 120', variants: 'DX 80 / DX 120' },
    { productName: 'DX 70 x DX 110', variants: 'DX 70 / DX 110' },
];

export const DUMMY_CATALOG_DATA = Array.from({ length: 12 }, (_, i) => {
    const item = catalogItems[i % catalogItems.length];
    return {
        key: `${i + 1}`,
        productName: item.productName,
        variants: item.variants,
        image: '', // Placeholder or actual image URL
    };
});

export const PRODUCT_DATA = {
    series: "DX Series",
    title: "DX 60 & DX 100",
    variants: "Variants: DX 60 / DX 100",
    description: `To fulfill meet the need of industry for smaller component Jyoti offers
  DX 60/ DX 100 from DX series. They offer perfect blend of precise, power
  and perfect automation. The Monoblock slant bed structure permits higher
  dynamics and greater vibration damping resulting in high precision,
  metal cutting capacity and tool life. Linear tooling arrangement provides
  benefits of reduced cycle time by elimination of indexing time.
  Productivity enhancement can be possible with integration of Bar Feeder
  and Gantry loading options. These machines find its wide successful
  application for small sized disc type components.`,
    imageUrl: "/images/machine-image.png",
    actions: [
        { label: "Download Brochure" },
        { label: "Make an Enquiry" },
        { label: "Download General Catalog" },
    ],
};
export const PRODUCT_FEATURES_DATA = {
    price: 300000,
    availability: 5,
    minQty: 1,
    maxQty: 5,
    unit: "mm",
    deliveryTime: "3 Months",
    warranty: 10,
    manufacturer: "Jyoti",
    features: [
        "Single piece slant bed structure.",
        "3-axis in upper turret & 2-axis in lower turret.",
        "Main & secondary high torque electro-spindle.",
        "High rapid rate allow up to 30m/min.",
        "Complex part machining in single setup.",
        "High precision linear motion guideways.",
        "Linear Glass scale on all axis.",
        "High-speed electro spindle with C-axis and rigid headstock.",
        "Ergonomic designed.",
        "Hydraulic chucking for both spindles.",
        "Auto and manual coolant system.",
        "Electrical with quality devices & panel with A.C.",
        "Centralized & programmable lubrication.",
    ],
}
export const DUMMY_PROCESS_RECIPE_INNER_DATA = Array.from({ length: 2 }, (_, i) => ({
    key: `${i + 1}`,
    srNo: i + 1,
    machine: "MC-001",
    processName: i === 0 ? "Wire Draw" : "Heading",
    eligibleLoss: i === 0 ? 0 : 5,
    parameters: Array.from({ length: 3 }, (_, j) => ({
        key: `${j + 1}`,
        parameterName: ["Big OD", "Mid OD", "Small OD"][j],
        uom: ["mm", "mm", "mm"][j],
        ucl: [12, 12, 12][j],
        lcl: [10, 10, 10][j],
        deviationAllowed: "Yes",
    })),
    description: "Allowed as per machine",

}))


  export const DUMMY_CHILD_SALES_ORDER_ITEMS = Array.from({ length: 10 }, (_, i) => ({
    key: `SO${(i + 1).toString().padStart(3, '0')}`,
    id: `SO${(i + 1).toString().padStart(3, '0')}`,
    childSoNumber: `IC-${(i + 1).toString().padStart(3, '0')}`,
    parentSoNumber: `QN-${(i + 1).toString().padStart(3, '0')}`,
    customerName: `Customer ${(i + 1)}`,
    totalQtyRequired: (i + 1) * 100,
    requestedDate: `2025-07-10`,
    scheduleDate: `2025-07-10`,
    attachments: 'text.pdf',
    status: ['Active', 'Inactive'][i % 2],
}));

export const DUMMY_MAKE_TO_ORDER_DATA = Array.from({ length: 5 }, (_, i) => ({
    key: `${i + 1}`,
    no: i + 1,
    product: `MAT-MR-2025-000${(i + 1)}`,
    specification: `MAT-MR-2025-000${(i + 1)}`,
    qty: `${(i + 1) * 10} `,
    expectedDeliveryDate: `${(i + 1).toString().padStart(2, '0')}-08-2025`,
    description: `Description for Product ${(i + 1)}`,
}));