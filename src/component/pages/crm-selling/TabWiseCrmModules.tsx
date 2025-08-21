// src/component/pages/TabWiseCrmModules.tsx
import { OpportunityItemColumns } from "@/component/columns/crm-selling/OpportunityItemColumns";
import { ProspectLeadColumns, ProspectOpportunityColumns } from "@/component/columns/crm-selling/ProspectColumn";
import CommonFormForTab from "@/component/commons/commonForm/CommonFormForTab";
import FilterModal from "@/component/commons/modal/FilterModal";
import CommonTableComponent from "@/component/commons/tableComponent/CommonTableComponent";
import AppointmentDetailsForm from "@/component/forms/crm-selling/AppointmentDetailsForm";
import CampaignDetailsForm from "@/component/forms/crm-selling/CampaignDetailsForm";
import ContractTemplateDetailsForm from "@/component/forms/crm-selling/ContractTemplateDetailsForm";
import EmailCampaignDetailsForm from "@/component/forms/crm-selling/EmailCampaignDetailsForm";
import LeadForm from "@/component/forms/crm-selling/LeadForm";
import NewsletterDetailsForm from "@/component/forms/crm-selling/NewsletterDetailsForm";
import OpportunityContactForm from "@/component/forms/crm-selling/OpportunityContactForm";
import OpportunityForm from "@/component/forms/crm-selling/OpportunityForm";
import OpportunityItemFields from "@/component/forms/crm-selling/OpportunityItemFields";
import ProspectOpportunityFields from "@/component/forms/crm-selling/ProspectOpportunityForm";
import ProspectOverviewForm from "@/component/forms/crm-selling/ProspectOverviewwForm";
import { DUMMY_CUSTOMER_PORTAL_USERS, DUMMY_CUSTOMER_GROUP_CREDIT_LIMITS, DUMMY_DEALER_CREDIT_LIMITS, DUMMY_DEALER_DEFAULT_ACCOUNTS, DUMMY_DEALER_PORTAL_USERS, DUMMY_DEALER_SALES_TEAM, DUMMY_OPPORTUNITY_ITEMS, DUMMY_PROSPECT_LEADS, DUMMY_PROSPECT_OPPORTUNITIES, DUMMY_QUOTATION_PAYMENT_SCHEDULE, DUMMY_QUOTATION_PRODUCTS, DUMMY_QUOTATION_TAXES_CHARGES, DUMMY_SALES_ORDER_PAYMENT_SCHEDULE, DUMMY_SALES_ORDER_PRODUCTS, DUMMY_SALES_ORDER_SALES_TEAM, DUMMY_SALES_ORDER_TAXES_CHARGES, DUMMY_SALES_PARTNER_TARGETS, DUMMY_SALES_PERSON_TARGETS, DUMMY_TERRITORY_TARGETS, DUMMY_PROPERTY_DATA, DUMMY_CUSTOMER_SPECIFICATION_OPTIONS, DUMMY_CUSTOMER_TYPE_PRICING, DUMMY_PRODUCT_DATA, DUMMY_JOB_DATA, DUMMY_OPPORTUNITY_PRODUCT_DATA, DUMMY_SUPPLIER_RAW_MATERIAL_DATA, DUMMY_MAKE_TO_ORDER_DATA } from "@/dummyData";
import { reduxSliceData, addOpenModal } from "@/redux/features/reduxData";
import { COMMON_TEXTS, MODULES } from "@/utils/enums";
import { Button, Card, Form, message, Tabs } from "antd/es";
import { useState, useEffect, act } from "react";
import { useDispatch, useSelector } from "react-redux";
import CustomerDetailsBasicForm from "@/component/forms/crm-selling/CustomerDetailsBasicForm";
import CustomerAddressContactForm from "@/component/forms/crm-selling/CustomerAddressContactForm";
import CustomerTaxForm from "@/component/forms/crm-selling/CustomerTaxForm";
import CustomerSettingsForm from "@/component/forms/crm-selling/CustomerSettingsForm";
import CustomerAccountingForm from "@/component/forms/crm-selling/CustomerAccountingForm";
import CustomerSalesTeamForm from "@/component/forms/crm-selling/CustomerSalesTeamForm";
import { PortalUserColumns } from "@/component/columns/crm-selling/CustomerColumns";
import { CustomerPortalUserColumns } from "@/component/columns/crm-selling/CustomerPortalUserColumns";
import QuotationAddressContactForm from "@/component/forms/crm-selling/QuotationAddressContactForm";
import QuotationDetailsForm from "@/component/forms/crm-selling/QuotationDetailsForm";
import QuotationMoreInfoForm from "@/component/forms/crm-selling/QuotationMoreInfoForm";
import QuotationTermsForm from "@/component/forms/crm-selling/QuotationTermsForm";
import SalesOrderDetailsForm from "@/component/forms/crm-selling/SalesOrderDetailsForm";
import SalesOrderMoreInfoForm from "@/component/forms/crm-selling/SalesOrderMoreInfoForm";
import SalesOrderTermsForm from "@/component/forms/crm-selling/SalesOrderTermsForm";
import SalesPartnerDetailsForm from "@/component/forms/crm-selling/SalesPartnerDetailsForm";
import SalesPersonDetailsForm from "@/component/forms/crm-selling/SalesPersonDetailsForm";
import DealerAccountingForm from "@/component/forms/crm-selling/DealerAccountingForm";
import DealerAddressContactForm from "@/component/forms/crm-selling/DealerAddressContactForm";
import DealerDetailsBasicForm from "@/component/forms/crm-selling/DealerDetailsBasicForm";
import DealerPortalUsersForm from "@/component/forms/crm-selling/DealerPortalUsersForm";
import DealerSalesTeamForm from "@/component/forms/crm-selling/DealerSalesTeamForm";
import DealerSettingsForm from "@/component/forms/crm-selling/DealerSettingsForm";
import DealerTaxForm from "@/component/forms/crm-selling/DealerTaxForm";
import ProspectAddressContactForm from "@/component/forms/crm-selling/ProspectAddressContactForm";
import TerritoryDetailsForm from "@/component/forms/crm-selling/TerritoryDetailsForm";
import EmailGroupDetailsForm from "@/component/forms/crm-selling/EmailGroupDetailsForm";
import CustomerGroupDetailsForm from "@/component/forms/crm-selling/CustomerGroupDetailsForm";
import MaterialGradeDetailsForm from "@/component/forms/crm-selling/MaterialGradeDetailsForm";
import RollerTypeDetailsForm from "@/component/forms/crm-selling/RollerTypeDetailsForm";
import CustomerMasterDetailsForm from "@/component/forms/crm-selling/CustomerMasterDetailsForm";
import DepartmentMasterDetailsForm from "@/component/forms/crm-selling/DepartmentMasterDetailsForm";
import InputMaterialAttributesDetailsForm from "@/component/forms/crm-selling/InputMaterialAttributesDetailsForm";
import RawMaterialSpecificationDetailsForm from "@/component/forms/crm-selling/RawMaterialSpecificationDetailsForm";
import { ShouldOtherTabsDisabled } from "@/utils/functions/ShouldOtherTabsDisabled";
import CustomerDetailsForm from "@/component/forms/crm-selling/CustomerDetailsForm";
import ItemMasterForm from "@/component/forms/crm-selling/stock-item/DetailsForm";
import ImageDetails from "@/component/forms/crm-selling/stock-item/ImageDetails";
import { PropertyColumns } from "@/component/columns/crm-selling/PropertyItemColumns";
import SaleItemForm from "@/component/forms/crm-selling/stock-item/SaleItemDetailsForm";
import SaleItemDetailsForm from "@/component/forms/crm-selling/stock-item/SaleItemDetailsForm";
import WarehouseDetailsForm from "@/component/forms/crm-selling/stock-item/WarehouseDetails";
import CostingDetailsForm from "@/component/forms/crm-selling/stock-item/CostingDetailsForm";

import { CustomerSpecificationColumns } from "@/component/columns/crm-selling/CustomerSpeciifcationColumns";
import PricingForm from "@/component/forms/crm-selling/PricingDetailsForm";
import { CustomerTypePricingColumns } from "@/component/columns/crm-selling/CustomerTypePricingColumns";
import LeadContactForm from "@/component/forms/crm-selling/LeadContactForm";
import { ProductDetailsColumns } from "@/component/columns/crm-selling/ProductDetailsColumns";
import LeadImageForm from "@/component/forms/crm-selling/LeadImageForm";
import { JobDetailsColumns } from "@/component/columns/crm-selling/JobDetailsColumns";
import OpportunitypImageForm from "@/component/forms/crm-selling/OpportunitypImageForm";
import { OpportunityProductDetailsColumns } from "@/component/columns/crm-selling/OpportunityProductDetailsColumns";
import { OpportunityJobDetailsColumns } from "@/component/columns/crm-selling/OpportunityJobDetailsColumns";
import ProductListItemFields from "@/component/forms/crm-selling/ProductListItemFields";
import OpportunityProductListItemFields from "@/component/forms/crm-selling/OpportunityProductListItemFields";
import SupplierForm from "@/component/forms/crm-selling/SupplierForm";
import SupplierContactForm from "@/component/forms/crm-selling/SupplierContactForm";
import { RawMaterialColumns } from "@/component/columns/crm-selling/SupplierRawMaterialColumns";
import ProductInformation from "@/component/forms/crm-selling/ProductInformation";
import ProductFeatures from "@/component/forms/crm-selling/ProductFeatures";
import CustomerAddressForm from "@/component/forms/crm-selling/CustomerAddressForm";
import CustomerContactForm from "@/component/forms/crm-selling/CustomerContactForm";
import { useParams, usePathname, useRouter } from "next/navigation";
import { useCrudOperations } from "@/utils/api/useCrudOperation";
import { MakeToOrderColumns } from "@/component/columns/crm-selling/MakeToOrderColumns";
import { formatLeadDetailsPayload, getApiUrlTabWise } from "@/utils/functions/commonFunction";
import Loader from "@/component/commons/loader/Loader";

export const TabWiseCrmModules = ({ fromModule, defaultKey }: any) => {
    const pathname = usePathname();
    const params = useParams();
    const { id = null } = useParams();
    const [loading, setLoading] = useState<boolean>(false);
    const [responseData, setResponseData] = useState<any>(null);
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([]);
    const [activeTabKey, setActiveTabKey] = useState<string>(defaultKey);
    const { updateItem, createItem, getById, getData } = useCrudOperations(getApiUrlTabWise(activeTabKey));
    const [leadForm] = Form.useForm();
    const [supplierForm] = Form.useForm();
    const [catalogForm] = Form.useForm();
    const [leadContactForm] = Form.useForm();
    const [leadImageForm] = Form.useForm();
    const [supplierContactForm] = Form.useForm();
    const [opportunityDetailsForm] = Form.useForm();
    const [opportunityContactForm] = Form.useForm();
    const [OpportunityImageForm] = Form.useForm();
    const [tableForm] = Form.useForm(); // For CrmTableForm modal
    const [appointmentDetailsForm] = Form.useForm();
    const [campaignDetailsForm] = Form.useForm();
    const [emailCampaignDetailsForm] = Form.useForm();
    // New form instances for Prospect module
    const [prospectOverviewForm] = Form.useForm();
    const [prospectAddressContactForm] = Form.useForm();
    const [newsLetterDetailsForm] = Form.useForm();
    const [contractTemplateDetailsForm] = Form.useForm();
    const [customerDetailsForm] = Form.useForm();
    const [customerContactForm] = Form.useForm();
    const [customerAddressForm] = Form.useForm();
    const [customerAddressContactForm] = Form.useForm();
    const [customerTaxForm] = Form.useForm();
    const [customerSettingsForm] = Form.useForm();
    const [customerAccountingForm] = Form.useForm();
    const [customerSalesTeamForm] = Form.useForm();
    const [customerPortalUserForm] = Form.useForm();
    // NEW: Quotation form instances
    const [quotationDetailsForm] = Form.useForm();
    const [quotationAddressContactForm] = Form.useForm();
    const [quotationTermsForm] = Form.useForm();
    const [quotationMoreInfoForm] = Form.useForm();
    // NEW: Quotation local table data states
    const [quotationItemsData, setQuotationItemsData] = useState<any[]>(DUMMY_QUOTATION_PRODUCTS);
    const [quotationTaxesAndChargesData, setQuotationTaxesAndChargesData] = useState<any[]>(DUMMY_QUOTATION_TAXES_CHARGES);
    const [quotationPaymentScheduleData, setQuotationPaymentScheduleData] = useState<any[]>(DUMMY_QUOTATION_PAYMENT_SCHEDULE);
    // NEW: Sales Order form instances & local table data states
    const [salesOrderDetailsForm] = Form.useForm();
    const [salesOrderTermsForm] = Form.useForm();
    const [salesOrderMoreInfoForm] = Form.useForm();
    const [salesOrderItemsData, setSalesOrderItemsData] = useState<any[]>(DUMMY_SALES_ORDER_PRODUCTS);
    const [salesOrderTaxesAndChargesData, setSalesOrderTaxesAndChargesData] = useState<any[]>(DUMMY_SALES_ORDER_TAXES_CHARGES);
    const [salesOrderPaymentScheduleData, setSalesOrderPaymentScheduleData] = useState<any[]>(DUMMY_SALES_ORDER_PAYMENT_SCHEDULE);
    const [salesOrderSalesTeamData, setSalesOrderSalesTeamData] = useState<any[]>(DUMMY_SALES_ORDER_SALES_TEAM);
    // NEW: Sales Partner form instances & local table data states
    const [salesPartnerDetailsForm] = Form.useForm();
    const [salesPartnerTargetsData, setSalesPartnerTargetsData] = useState<any[]>(DUMMY_SALES_PARTNER_TARGETS);

    // NEW: Sales Person form instances & local table data states
    const [salesPersonDetailsForm] = Form.useForm();
    const [salesPersonTargetsData, setSalesPersonTargetsData] = useState<any[]>(DUMMY_SALES_PERSON_TARGETS);
    // NEW: Dealer form instances & local table data states
    const [dealerDetailsBasicForm] = Form.useForm();
    const [dealerAddressContactForm] = Form.useForm();
    const [dealerTaxForm] = Form.useForm();
    const [dealerAccountingForm] = Form.useForm();
    const [dealerSalesTeamForm] = Form.useForm();
    const [dealerSettingsForm] = Form.useForm();
    const [dealerPortalUsersForm] = Form.useForm();

    const [dealerCreditLimitsData, setDealerCreditLimitsData] = useState<any[]>(DUMMY_DEALER_CREDIT_LIMITS);
    const [dealerDefaultAccountsData, setDealerDefaultAccountsData] = useState<any[]>(DUMMY_DEALER_DEFAULT_ACCOUNTS);
    const [dealerSalesTeamData, setDealerSalesTeamData] = useState<any[]>(DUMMY_DEALER_SALES_TEAM);
    const [dealerPortalUsersData, setDealerPortalUsersData] = useState<any[]>(DUMMY_DEALER_PORTAL_USERS);
    const [requirementType, setRequirementType] = useState<any[]>([]);
    const { currentPageMode = null, tabWiseData } = useSelector((state: any) => state.reduxData);
    const [territoryDetailsForm] = Form.useForm();
    const [territoryTargetsData, setTerritoryTargetsData] = useState<any[]>(DUMMY_TERRITORY_TARGETS);
    const [emailGroupForm] = Form.useForm();
    // NEW: Customer Group form instances & local table data states
    const [customerGroupDetailsForm] = Form.useForm();
    const [customerGroupCreditLimitsData, setCustomerGroupCreditLimitsData] = useState<any[]>(DUMMY_CUSTOMER_GROUP_CREDIT_LIMITS);
    const [rollerTypeDetailsForm] = Form.useForm();

    // NEW: Material Grade form instances
    const [materialGradeDetailsForm] = Form.useForm();
    const [customerMasterDetailsForm] = Form.useForm();
    const [departmentMasterDetailsForm] = Form.useForm();
    const [rawMaterialSpecificationDetailsForm] = Form.useForm();


    // NEW: Input Material Attributes form instances
    const [inputMaterialAttributesDetailsForm] = Form.useForm();
    const [pricingDetailsForm] = Form.useForm();
    const [itemForm] = Form.useForm();
    const [itemImageForm] = Form.useForm();
    const [salesItemForm] = Form.useForm();
    const [itemWarehouseForm] = Form.useForm();
    const [itemCostingForm] = Form.useForm();

    const dispatch = useDispatch(); // Ensure useDispatch is defined here


    const formInstancesMap: { [key: string]: any } = {
        "lead-details": leadForm,
        "supplier-details": supplierForm,
        "supplier-contacts": supplierContactForm,
        "catalog-product-details": catalogForm,
        "catalog-product-key-features": catalogForm,
        "lead-contacts": leadContactForm,
        "lead-image": leadImageForm,
        "opportunity-image": OpportunityImageForm,
        "opportunity-details": opportunityDetailsForm,
        "opportunity-contacts": opportunityContactForm,
        "prospect-overview": prospectOverviewForm,
        "prospect-address-contact": prospectAddressContactForm,
        "appointment-details": appointmentDetailsForm,
        "campaign-details": campaignDetailsForm,
        "email-campaign-details": emailCampaignDetailsForm,
        "newsletter-details": newsLetterDetailsForm,
        'contract-template-details': contractTemplateDetailsForm,
        "customer-details": customerDetailsForm,
        "customer-address": customerAddressForm,
        "customer-contact": customerContactForm,
        "customer-address-contact": customerAddressContactForm, // NEW: Add customerAddressContactForm
        "customer-tax": customerTaxForm, // NEW: Add customerTaxForm
        "customer-settings": customerSettingsForm, // NEW: Add customerSettingsForm
        "customer-accounting": customerAccountingForm, // NEW: Add customerAccountingForm
        "customer-sales-team": customerSalesTeamForm, // NEW: Add customerSalesTeamForm
        // "customer-portal-users": customerPortalUserForm, // NEW: Add customerPortalUserForm
        "quotation-details": quotationDetailsForm,
        "quotation-address-contact": quotationAddressContactForm,
        "quotation-terms": quotationTermsForm,
        "quotation-more-info": quotationMoreInfoForm,
        "sales-order-details": salesOrderDetailsForm,
        "sales-order-terms": salesOrderTermsForm,
        "sales-order-more-info": salesOrderMoreInfoForm,
        "sales-partner-details": salesPartnerDetailsForm, // NEW
        "sales-person-details": salesPersonDetailsForm,
        "dealer-details": dealerDetailsBasicForm,
        "dealer-address-contact": dealerAddressContactForm,
        "dealer-tax": dealerTaxForm,
        "dealer-accounting": dealerAccountingForm,
        "dealer-sales-team": dealerSalesTeamForm,
        "dealer-settings": dealerSettingsForm,
        "dealer-portal-users": dealerPortalUsersForm,
        "territory-details": territoryDetailsForm,
        "email-group-details": emailGroupForm,
        "customer-group-details": customerGroupDetailsForm,
        "roller-type-details": rollerTypeDetailsForm,     // NEW
        "material-grade-details": materialGradeDetailsForm, // NEW
        "customer-master-details": customerMasterDetailsForm, // NEW
        "department-master-details": departmentMasterDetailsForm, // NEW};
        "raw-material-specification-details": rawMaterialSpecificationDetailsForm, // NEW
        "input-material-attributes-details": inputMaterialAttributesDetailsForm,   // NEW
        "pricing-details": pricingDetailsForm,
        "item-details": itemForm,   // NEW
        "item-image-details": itemImageForm,   // NEW
        "sales-item-details": salesItemForm,   // NEW
        "warehouse-details": itemWarehouseForm,   // NEW
        "costing-details": itemCostingForm,   // NEW

    }
    const salesTypeTabs: any = {
        [MODULES.LEAD]: [
            { key: "lead-details", tab: "Details", hasForm: true, component: LeadForm },
            { key: "lead-image", tab: "Image", hasForm: true, component: LeadImageForm },
            { key: "lead-contacts", tab: "Contacts", hasForm: true, component: LeadContactForm },
            { key: "lead-product-list", tab: "Product List", hasForm: false, data: DUMMY_PRODUCT_DATA, columns: ProductDetailsColumns() },
            { key: "lead-job-list", tab: "Job Work List", hasForm: false, data: DUMMY_JOB_DATA, columns: JobDetailsColumns() },
            { key: "lead-make-to-order-list", tab: "Make To Order", hasForm: false, data: DUMMY_MAKE_TO_ORDER_DATA, columns: MakeToOrderColumns() },
        ],

        [MODULES.SUPPLIER]: [
            { key: "supplier-details", tab: "Details", hasForm: true, component: SupplierForm },
            { key: "supplier-contacts", tab: "Address and Contact", hasForm: true, component: SupplierContactForm },
            { key: "supplier-raw-material-list", tab: "Raw Material", hasForm: false, data: DUMMY_SUPPLIER_RAW_MATERIAL_DATA, columns: RawMaterialColumns() },
        ],
        [MODULES.CATALOG]: [
            { key: "catalog-product-details", tab: "Product Information", hasForm: true, component: ProductInformation },
            { key: "catalog-product-key-features", tab: "Key Features", hasForm: true, component: ProductFeatures },
        ],
        [MODULES.STOCKITEM]: [
            { key: "item-details", tab: "Details", hasForm: true, component: ItemMasterForm },
            { key: "item-image-details", tab: "Images", hasForm: true, component: ImageDetails },
            // { key: "properties-items", tab: "Specification", hasForm: false, data: DUMMY_PROPERTY_DATA, columns: PropertyColumns() },
            { key: "sales-item-details", tab: "Sales Price", hasForm: true, component: SaleItemDetailsForm },
            { key: "warehouse-details", tab: "Warehouse", hasForm: true, component: WarehouseDetailsForm },
            { key: "costing-details", tab: "Costing", hasForm: true, component: CostingDetailsForm },
        ],
        [MODULES.OPPORTUNITY]: [
            { key: "opportunity-details", tab: "Details", hasForm: true, component: OpportunityForm },
            { key: "opportunity-contacts", tab: "Contacts", hasForm: true, component: OpportunityContactForm },
            { key: "opportunity-image", tab: "Image", hasForm: true, component: OpportunitypImageForm },
            { key: "opportunity-items", tab: "Items", hasForm: false, data: DUMMY_OPPORTUNITY_ITEMS, columns: OpportunityItemColumns() },
            { key: "opportunity-product-list", tab: "Product List", hasForm: false, data: DUMMY_OPPORTUNITY_PRODUCT_DATA, columns: OpportunityProductDetailsColumns() },
            { key: "opportunity-job-list", tab: "Job Work List", hasForm: false, data: DUMMY_JOB_DATA, columns: OpportunityJobDetailsColumns() },
        ],
        [MODULES.PROSPECT]: [
            { key: "prospect-overview", tab: "Overview", hasForm: true, component: ProspectOverviewForm },
            { key: "prospect-address-contact", tab: "Address & Contact", hasForm: true, component: ProspectAddressContactForm },
            { key: "prospect-leads", tab: "Leads", hasForm: false, data: DUMMY_PROSPECT_LEADS, columns: ProspectLeadColumns(), isInline: true },
            { key: "prospect-opportunities", tab: "Opportunities", hasForm: false, data: DUMMY_PROSPECT_OPPORTUNITIES, columns: ProspectOpportunityColumns() },
        ],
        [MODULES.APPOINTMENT]: [
            { key: "appointment-details", tab: "Details", hasForm: true, component: AppointmentDetailsForm },
        ],
        [MODULES.CAMPAIGN]: [
            { key: "campaign-details", tab: "Details", hasForm: true, component: CampaignDetailsForm },
        ],
        [MODULES.EMAIL_CAMPAIGN]: [
            { key: "email-campaign-details", tab: "Details", hasForm: true, component: EmailCampaignDetailsForm },
        ],
        [MODULES.NEWS_LETTER]: [ // Corrected module name from NEWS_LETTER to NEWSLETTER as per enums.ts
            { key: "newsletter-details", tab: "Details", hasForm: true, component: NewsletterDetailsForm },
        ],
        [MODULES.CONTRACT_TEMPLATE]: [
            { key: "contract-template-details", tab: "Details", hasForm: true, component: ContractTemplateDetailsForm },
        ],
        [MODULES.CUSTOMER]: [ // NEW: Customer module tabs
            { key: "customer-details", tab: "Details", hasForm: true, component: CustomerDetailsForm },
            { key: "customer-address", tab: "Address", hasForm: true, component: CustomerAddressForm },
            { key: "customer-contact", tab: "Contact", hasForm: true, component: CustomerContactForm },
            // { key: "customer-details", tab: "Details", hasForm: true, component: CustomerDetailsBasicForm },
            // { key: "customer-address-contact", tab: "Address & Contact", hasForm: true, component: CustomerAddressContactForm }, // Reusing CustomerDetailsForm for now, could be separate
            // { key: "customer-tax", tab: "Tax", hasForm: true, component: CustomerTaxForm }, // Reusing CustomerDetailsForm

            // { key: "customer-accounting", tab: "Accounting", hasForm: true, component: CustomerAccountingForm },

            // { key: "customer-sales-team", tab: "Sales Team", hasForm: true, component: CustomerSalesTeamForm },
            // { key: "customer-settings", tab: "Settings", hasForm: true, component: CustomerSettingsForm }, // Reusing CustomerDetailsForm
            // {
            //     key: "customer-portal-users", tab: "Portal Users", isInline: true, hasForm: false, data: DUMMY_CUSTOMER_PORTAL_USERS, columns: CustomerPortalUserColumns()
            // },
        ],
        [MODULES.QUOTATION]: [ // NEW: Quotation module tabs
            {
                key: "quotation-details", tab: "Details", hasForm: true, component: QuotationDetailsForm,
                // Nested tables for this form will be managed by QuotationDetailsForm directly via useState.
                // We pass the data states and setters to the component for initialization.
                initialTableData: {
                    items: quotationItemsData,
                    taxesAndCharges: quotationTaxesAndChargesData,
                },
                setInitialTableData: {
                    setItems: setQuotationItemsData,
                    setTaxesAndCharges: setQuotationTaxesAndChargesData,
                }
            },
            { key: "quotation-address-contact", tab: "Address and Contact", hasForm: true, component: QuotationAddressContactForm },
            {
                key: "quotation-terms", tab: "Terms", hasForm: true, component: QuotationTermsForm,
                initialTableData: {
                    paymentSchedule: quotationPaymentScheduleData,
                },
                setInitialTableData: {
                    setPaymentSchedule: setQuotationPaymentScheduleData,
                }
            },
            { key: "quotation-more-info", tab: "More Info", hasForm: true, component: QuotationMoreInfoForm },
        ],
        [MODULES.SALES_ORDER]: [ // NEW: Sales Order module tabs
            {
                key: "sales-order-details", tab: "Details", hasForm: true, component: SalesOrderDetailsForm,
                initialTableData: {
                    items: salesOrderItemsData,
                    taxesAndCharges: salesOrderTaxesAndChargesData,
                },
                setInitialTableData: {
                    setItems: setSalesOrderItemsData,
                    setTaxesAndCharges: setSalesOrderTaxesAndChargesData,
                }
            },
            {
                key: "sales-order-terms", tab: "Terms", hasForm: true, component: SalesOrderTermsForm,
                initialTableData: {
                    paymentSchedule: salesOrderPaymentScheduleData,
                },
                setInitialTableData: {
                    setPaymentSchedule: setSalesOrderPaymentScheduleData,
                }
            },
            {
                key: "sales-order-more-info", tab: "More Info", hasForm: true, component: SalesOrderMoreInfoForm,
                initialTableData: {
                    salesTeam: salesOrderSalesTeamData,
                },
                setInitialTableData: {
                    setSalesTeam: setSalesOrderSalesTeamData,
                }
            },
        ], [MODULES.SALES_PARTNER]: [ // NEW: Sales Partner module tabs
            {
                key: "sales-partner-details", tab: "Details", hasForm: true, component: SalesPartnerDetailsForm,
                initialTableData: {
                    salesPartnerTargets: salesPartnerTargetsData,
                },
                setInitialTableData: {
                    setSalesPartnerTargets: setSalesPartnerTargetsData,
                }
            },
        ],
        [MODULES.SALES_PERSON]: [ // NEW: Sales Person module tabs
            {
                key: "sales-person-details", tab: "Details", hasForm: true, component: SalesPersonDetailsForm,
                initialTableData: {
                    salesPersonTargets: salesPersonTargetsData,
                },
                setInitialTableData: {
                    setSalesPersonTargets: setSalesPersonTargetsData,
                }
            },
        ],
        [MODULES.DEALER]: [ // NEW: Dealer module tabs (similar to Customer)
            { key: "dealer-details", tab: "Details", hasForm: true, component: DealerDetailsBasicForm },
            { key: "dealer-address-contact", tab: "Address & Contact", hasForm: true, component: DealerAddressContactForm },
            { key: "dealer-tax", tab: "Tax", hasForm: true, component: DealerTaxForm },
            {
                key: "dealer-accounting", tab: "Accounting", hasForm: true, component: DealerAccountingForm,
                initialTableData: { // Pass table data to the accounting form
                    creditLimits: dealerCreditLimitsData,
                    defaultAccounts: dealerDefaultAccountsData,
                },
                setInitialTableData: { // Pass setters to the accounting form
                    setCreditLimits: setDealerCreditLimitsData,
                    setDefaultAccounts: setDealerDefaultAccountsData,
                }
            },
            // {
            //     key: "dealer-sales-team", tab: "Sales Team", hasForm: true, component: DealerSalesTeamForm,
            //     initialTableData: {
            //         salesTeam: dealerSalesTeamData,
            //     },
            //     setInitialTableData: {
            //         setSalesTeam: setDealerSalesTeamData,
            //     }
            // },
            // { key: "dealer-settings", tab: "Settings", hasForm: true, component: DealerSettingsForm },
            // {
            //     key: "dealer-portal-users", tab: "Portal Users", hasForm: true, component: DealerPortalUsersForm,
            //     initialTableData: {
            //         portalUsers: dealerPortalUsersData,
            //     },
            //     setInitialTableData: {
            //         setPortalUsers: setDealerPortalUsersData,
            //     }
            // },
        ], [MODULES.TERRITORY]: [ // NEW: Territory module tabs
            {
                key: "territory-details", tab: "Details", hasForm: true, component: TerritoryDetailsForm,
                initialTableData: {
                    territoryTargets: territoryTargetsData,
                },
                setInitialTableData: {
                    setTerritoryTargets: setTerritoryTargetsData,
                }
            },
        ], [MODULES.EMAIL_GROUOP]: [
            { key: "email-group-details", tab: "Details", hasForm: true, component: EmailGroupDetailsForm },
        ],
        [MODULES.CUSTOMER_GROUP]: [ // NEW: Customer Group module tabs
            {
                key: "customer-group-details", tab: "Details", hasForm: true, component: CustomerGroupDetailsForm,
                initialTableData: {
                    creditLimits: customerGroupCreditLimitsData,
                },
                setInitialTableData: {
                    setCreditLimits: setCustomerGroupCreditLimitsData,
                }
            },
        ],
        [MODULES.ROLLER_TYPE]: [ // NEW: Roller Type module tabs
            // { key: "roller-type-details", tab: "Details", hasForm: true, component: CustomerGroupDetailsForm },
            { key: "roller-type-details", tab: "Details", hasForm: true, component: RollerTypeDetailsForm },
        ],
        [MODULES.MATERIAL_GRADE]: [ // NEW: Material Grade module tabs
            { key: "material-grade-details", tab: "Details", hasForm: true, component: MaterialGradeDetailsForm },
        ],
        [MODULES.CUSTOMER_MASTER]: [ // NEW: Customer module tabs
            { key: "customer-details", tab: "Details", hasForm: true, component: CustomerDetailsBasicForm },
            { key: "customer-address-contact", tab: "Address & Contact", hasForm: true, component: CustomerAddressContactForm }, // Reusing CustomerDetailsForm for now, could be separate

        ],

        // [ // NEW: Customer Master module tabs
        //     { key: "customer-master-details", tab: "Details", hasForm: true, component: CustomerMasterDetailsForm },
        // ],
        [MODULES.DEPARTMENT]: [ // NEW: Department Master module tabs
            { key: "department-master-details", tab: "Details", hasForm: true, component: DepartmentMasterDetailsForm },
        ],
        [MODULES.RAW_MATERIAL_SPECIFICATION]: [ // NEW: Raw Material Specification module tabs
            { key: "raw-material-specification-details", tab: "Details", hasForm: true, component: RawMaterialSpecificationDetailsForm },
        ],
        [MODULES.INPUT_MATERIAL_ATTRIBUTES]: [   // NEW: Input Material Attributes module tabs
            { key: "input-material-attributes-details", tab: "Details", hasForm: true, component: InputMaterialAttributesDetailsForm },
        ],
        [MODULES.PRICING]: [
            { key: "pricing-details", tab: "Details", hasForm: true, component: PricingForm },
            // { key: "opportunity-contacts", tab: "Contacts", hasForm: true, component: OpportunityContactForm },
            { key: "customer-specific-pricing", tab: "Customer Specific Pricing", hasForm: false, data: DUMMY_CUSTOMER_SPECIFICATION_OPTIONS, columns: CustomerSpecificationColumns() },
            { key: "customer-type-pricing", tab: "Customer Type Pricing", hasForm: false, data: DUMMY_CUSTOMER_TYPE_PRICING, columns: CustomerTypePricingColumns() },
        ],
    };
    const tabsToRender = salesTypeTabs[fromModule] || [];
    const filteredTabs = tabsToRender.filter((tab: any) => {
        if (tab.key === "lead-product-list" && !requirementType.includes("catelog")) {
            return false;
        }
        if (tab.key === "lead-make-to-order-list" && !requirementType.includes("makeToOrder")) {
            return false;
        }
        if (tab.key === "lead-job-list" && !requirementType.includes("jobWork")) {
            return false;
        }
        if (tab.key === "opportunity-product-list" && !requirementType.includes("catelog")) {
            return false;
        }
        if (tab.key === "opportunity-job-list" && !requirementType.includes("jobWork")) {
            return false;
        }
        return true; // keep all others
    });

    useEffect(() => {

        let mode = null;
        if (pathname.includes('edit') || params?.type === 'edit') mode = 'edit';
        if (pathname.includes('view') || params?.type === 'view') mode = 'view';
        if (pathname.includes('add')) mode = 'add';
        let currentPath = mode ? '/' + pathname?.split('/')?.[1] : pathname
        console.log(currentPath, 'currentPath');
        dispatch(reduxSliceData({ key: 'currentPageMode', data: mode }));
    }, [pathname, params?.type]);
    useEffect(() => {
        setActiveTabKey(defaultKey);
    }, [defaultKey]); // Depend on defaultKey to reset when it changes

    useEffect(() => {
        if (activeTabKey) {
            const currentForm = formInstancesMap[activeTabKey];
            if (currentForm) {
                currentForm?.resetFields();
                currentForm?.setFields([]); // Explicitly clear validation errors
            }
        }
    }, [activeTabKey, formInstancesMap]);

    const currentForm = activeTabKey && formInstancesMap[activeTabKey];

    const onFinish = async (values: any, validationRequired: boolean = true) => {
        try {

            validationRequired && await currentForm.validateFields();
            if (currentPageMode === COMMON_TEXTS.EDIT && id) {
                const requestBody = ['lead-details'].includes(activeTabKey) ? formatLeadDetailsPayload(values, id, responseData?.organizationId) : values
                let response = await updateItem(id as string, requestBody);
                if (response?.apiStatus) {
                    // setActiveTabKey(defaultKey);
                    fetchData()
                }
            } else {
                const requestBody = ['lead-details'].includes(activeTabKey) ? formatLeadDetailsPayload(values, 0, 0) : values
                let response = await createItem(requestBody);
                if (response?.apiStatus) {
                    activeTabKey.includes('details') && dispatch(reduxSliceData({ key: 'isLeadDetailsData', data: true })); // Update redux state with new data
                    // setActiveTabKey(defaultKey);
                    dispatch(reduxSliceData({ key: 'idAfterCreation', data: response?.apiData })); // Set mode to view after creation
                    fetchData(response?.apiData)
                } else {
                    dispatch(reduxSliceData({ key: 'idAfterCreation', data: null })); // Reset idAfterCreation on failure
                }
            }
            // Redirect to listing page
            // router.push(`/${currentModule}`);
        } catch (error) {
            console.error('Error saving data:', error);
        }
    };

    const fetchData = async (fromId = id) => {
        setLoading(true);
        try {
            if (fromId) {
                const data = ["lead-image", "lead-contacts"].includes(activeTabKey) ? await getData(getApiUrlTabWise(activeTabKey), { leadId: fromId }) : await getById(fromId as string);
                if (!data) return
                ["lead-details"].includes(activeTabKey) ? setResponseData({ ...data?.lead, ...data?.organizaion }) : setResponseData(data);
                dispatch(reduxSliceData({ key: 'tabWiseData', data: data || null }));
            } else {
                setResponseData(null);
                currentForm.resetFields();
                dispatch(reduxSliceData({ key: 'tabWiseData', data: null }));
            }
        } catch (err) {
            setResponseData(null);
            dispatch(reduxSliceData({ key: 'tabWiseData', data: null }));
        } finally {
            setTimeout(() => {
                setLoading(false);
            }, 1000);
        }
    };

    useEffect(() => {
        const initializeData = async () => {
            if (id) {
                await fetchData(id);
            } else {
                setLoading(false);
            }
        };
        initializeData();
    }, [id, activeTabKey]);

    const handleTabChange = (key: string) => {
        tabWiseData && dispatch(reduxSliceData({ key: 'tabWiseData', data: null }));
        setActiveTabKey(key);
        setSelectedKeys([]); // Clear selected keys on tab change
    };

    // These handlers for CommonTableComponent
    const handleSaveInlineEdit = async (type: string, updatedRecord: any) => {
        return new Promise<void>(resolve => {
            setTimeout(() => {
                message.success(`Data for ${updatedRecord.key} saved successfully!`);
                resolve();
            }, 500);
        });
    };

    const handleRowSelect = (selectedRowKeys: React.Key[], selectedRows: any[]) => {
        setSelectedKeys(selectedRowKeys);
    };

    const onInlineEditClick = async (updatedRecord: any) => {
        dispatch(addOpenModal('filterModal')); // Using 'filterModal' as a generic name for now
    };

    const handleUpdateUser = async (values: any) => {
        console.log('Updating user with values:', values);
        return new Promise<void>((resolve) => {
            setTimeout(() => {
                console.log('User updated successfully!');
                resolve();
            }, 1500);
        });
    };



    const onFormFailed = (errorInfo: any) => {
        console.error('Form submission failed::', errorInfo);
    };

    return (
        <>
            <Tabs className="drawer-tab-main mt-2" activeKey={activeTabKey} onChange={handleTabChange} >
                {filteredTabs.map((tabConfig: any) => {
                    return (
                        <Tabs.TabPane
                            // disabled={ShouldOtherTabsDisabled(fromModule)}
                            tab={tabConfig?.tab} key={tabConfig?.key} forceRender={false}>
                            {tabConfig?.hasForm ? (
                                loading ?
                                    <Card style={{ minHeight: '500px' }}>

                                        <Loader />
                                    </Card>
                                    : formInstancesMap[tabConfig.key] && (
                                        <CommonFormForTab
                                            initialValues={responseData}
                                            onFinishFailed={onFormFailed}
                                            shouldButtonShow={currentPageMode !== COMMON_TEXTS.VIEW && ['lead-image', 'opportunity-image', 'lead-contacts'].includes(tabConfig.key) ? false : true}
                                            key={tabConfig.key}
                                            onFinish={onFinish}
                                            form={formInstancesMap[tabConfig.key]}
                                            body={
                                                <tabConfig.component dynamicId={id} data={responseData} form={formInstancesMap[tabConfig.key]} disabled={currentPageMode === COMMON_TEXTS.VIEW}
                                                    setRequirementType={setRequirementType} requirementType={requirementType} onFinish={onFinish} />
                                            }
                                        />
                                    )
                            ) : tabConfig?.columns && tabConfig?.data && tabConfig?.isInline ? // Conditionally render TableComponent
                                <>
                                    <CommonTableComponent
                                        selectedRowKeys={selectedKeys}
                                        onRowSelect={handleRowSelect}
                                        columns={tabConfig.columns} data={tabConfig.data}
                                        allowInlineEdit={currentPageMode !== COMMON_TEXTS.VIEW && true}
                                        // onInlineEditClick={onInlineEditClick}
                                        allowRowSelect={true} // Enable row selection
                                    />
                                    {/* <div className='flex justify-between'>
                                    <div className='flex gap-4'>
                                        <Button className='btn-outline' onClick={handleAddRow}>Add Row</Button>

                                            </div>

                                </div> */}
                                </> : tabConfig?.columns && tabConfig?.data ? // Conditionally render TableComponent

                                    <CommonTableComponent
                                        selectedRowKeys={selectedKeys}
                                        onRowSelect={handleRowSelect}
                                        columns={tabConfig.columns} data={tabConfig.data}
                                        allowInlineEdit={currentPageMode !== COMMON_TEXTS.VIEW && true}
                                        onInlineEditClick={onInlineEditClick}
                                        allowRowSelect={true} // Enable row selection
                                    />
                                    : null}
                        </Tabs.TabPane>
                    )
                })}
            </Tabs>

            <FilterModal
                className="edit-modal"
                title="Editing Row #1"
                body={
                    fromModule === MODULES.PROSPECT
                        ? ProspectOpportunityFields()
                        : fromModule === MODULES.LEAD
                            ? ProductListItemFields()
                            : fromModule === MODULES.OPPORTUNITY
                                ? OpportunityProductListItemFields()
                                : OpportunityItemFields()
                }
            />
            {/* <CrmTableForm
                form={tableForm}
                headerName={`Editing Row #1`}
                formBody={OpportunityItemFields()} // Pass the JSX of your form fields
                onFormSubmit={handleUpdateUser}
                onFormSubmitFailed={handleFormFailed}
            /> */}
        </>
    );
};