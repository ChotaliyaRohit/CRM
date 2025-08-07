
// src/component/pages/crm/CrmFilterFormBody.tsx
import React from 'react';
import { MODULES } from '@/utils/enums';

import ContractFilterForm from '@/component/forms/filterForm/ContractFilterForm';
import AppointmentFilterForm from '@/component/forms/filterForm/AppointmentFilterForm';
import ProspectFilterForm from '@/component/forms/filterForm/ProspectFilterForm';
import OpportunityFilterForm from '@/component/forms/filterForm/OpportunityFilterForm';
import LeadFilterForm from '@/component/forms/filterForm/LeadFilterForm';
import ContactFilterForm from '@/component/forms/filterForm/ContactFilterForm';
import LeadSourceFilterForm from '@/component/forms/filterForm/LeadSourceFilterForm';
import SalesStageFilterForm from '@/component/forms/filterForm/SalesStageFilterForm';
import OpportunityTypeFilterForm from '@/component/forms/filterForm/OpportunityTypeFilterForm';
import MarketSegmentFilterForm from '@/component/forms/filterForm/MarketSegmentFilterForm';
import CampaignFilterForm from '@/component/forms/filterForm/CampaignFilterForm';
import EmailCampaignFilterForm from '@/component/forms/filterForm/EmailCampaignFilterForm';
import NewsletterFilterForm from '@/component/forms/filterForm/NewsletterFilterForm';
import ContractTemplateFilterForm from '@/component/forms/filterForm/ContractTemplateFilterForm';
import CustomerFilterForm from '@/component/forms/filterForm/CustomerFilterForm';
import QuotationFilterForm from '@/component/forms/filterForm/QuotationFilterForm';
import SalesOrderFilterForm from '@/component/forms/filterForm/SalesOrderFilterForm';
import SalesPartnerFilterForm from '@/component/forms/filterForm/SalesPartnerFilterForm';
import SalesPersonFilterForm from '@/component/forms/filterForm/SalesPersonFilterForm';
import DealerFilterForm from '@/component/forms/filterForm/DealerFilterForm';
import TerritoryFilterForm from '@/component/forms/filterForm/TerritoryFilterForm';
import CustomerGroupFilterForm from '@/component/forms/filterForm/CustomerGroupFilterForm';
import MaterialGradeFilterForm from '@/component/forms/filterForm/MaterialGradeFilterForm';
import RollerTypeFilterForm from '@/component/forms/filterForm/RollerTypeFilterForm';
import DepartmentMasterFilterForm from '@/component/forms/filterForm/DepartmentFilterForm';
import CustomerMasterFilterForm from '@/component/forms/filterForm/CustomerMasterFilterForm';
import InputMaterialAttributesFilterForm from '@/component/forms/crm-selling/InputMaterialAttributesFilterForm';
import RawMaterialSpecificationFilterForm from '@/component/forms/crm-selling/RawMaterialSpecificationFilterForm';
import RfqFilterForm from '@/component/forms/filterForm/RfqFilterFprm';
import CustomerTypeFilterForm from '@/component/forms/filterForm/CustomerTypeFilterForm';
import ProcessMasterFilterForm from '@/component/forms/filterForm/ProcessMasterFilterForm';
import VariantFilterForm from '@/component/forms/filterForm/VariantFilterForm';
import AttributeFilterForm from '@/component/forms/filterForm/AttributeFilterForm';
import CategoryFilterForm from '@/component/forms/filterForm/CategoryFilterForm';
import DiscountFilterForm from '@/component/forms/filterForm/DiscountFilterForm';
import ParameterMasterFilterForm from '@/component/forms/filterForm/ParameterMasterFilterForm';
import InstrumentMasterFilterForm from '@/component/forms/filterForm/InstrumentMasterFilterForm';
import ProcessRecipeMasterFilterForm from '@/component/forms/filterForm/ProcessRecipeMasterFilterForm';

interface CrmFilterFormBodyProps {
    currentModule: MODULES;
    // Add any other props specific to filter modals, e.g., initialValues
}

const CrmFilterFormBody: React.FC<CrmFilterFormBodyProps> = ({ currentModule }) => {
    switch (currentModule) {
        case MODULES.LEAD:
            return <LeadFilterForm />;
        case MODULES.OPPORTUNITY:
            return <OpportunityFilterForm />;
        case MODULES.PROSPECT:
            return <ProspectFilterForm />;
        // case MODULES.COMPANY:
        //     return <CompanyFilterForm />;
        case MODULES.APPOINTMENT:
            return <AppointmentFilterForm />;
        case MODULES.CONTRACT:
            return <ContractFilterForm />;
        case MODULES.CONTACT: // NEW: Case for Contact module
            return <ContactFilterForm />;
        case MODULES.LEAD_SOURCE: // NEW: Case for Lead Source module
            return <LeadSourceFilterForm />;
        case MODULES.SALES_STAGE: // NEW: Case for Sales Stage module
            return <SalesStageFilterForm />;
        case MODULES.OPPORTUNITY_TYPE: // NEW: Case for Opportunity Type module
            return <OpportunityTypeFilterForm />;
        case MODULES.LEAD_TYPE: // NEW: Case for Opportunity Type module
            return <OpportunityTypeFilterForm />;
        case MODULES.ITEM_CATEGORY: // NEW: Case for Opportunity Type module
            return <OpportunityTypeFilterForm />;
        case MODULES.ITEM_FAMILY: // NEW: Case for Opportunity Type module
            return <OpportunityTypeFilterForm />;
        case MODULES.ITEM_SERIES: // NEW: Case for Opportunity Type module
            return <OpportunityTypeFilterForm />;
        case MODULES.LEAD_STATUS: // NEW: Case for Opportunity Type module
            return <OpportunityTypeFilterForm />;
        case MODULES.INDUSTRY_TYPE: // NEW: Case for Opportunity Type module
            return <OpportunityTypeFilterForm />;
        case MODULES.MARKET_SEGMENT: // NEW: Case for Market Segment module
            return <MarketSegmentFilterForm />;
        case MODULES.CAMPAIGN: // NEW: Case for Campaign module
            return <CampaignFilterForm />;
        case MODULES.EMAIL_CAMPAIGN: // NEW: Case for Email Campaign module
            return <EmailCampaignFilterForm />;
        case MODULES.NEWS_LETTER: // NEW: Case for Newsletter module
            return <NewsletterFilterForm />;
        case MODULES.CONTRACT_TEMPLATE: // NEW: Case for Contract Template module
            return <ContractTemplateFilterForm />;
        case MODULES.CUSTOMER: // NEW: Case for Customer module
            return <CustomerFilterForm />;
        case MODULES.QUOTATION: // NEW: Case for Quotation module
            return <QuotationFilterForm />;
        case MODULES.SALES_ORDER: // NEW: Case for Sales Order module
            return <SalesOrderFilterForm />;
        case MODULES.SALES_PARTNER: // NEW: Case for Sales Partner module
            return <SalesPartnerFilterForm />;
        case MODULES.SALES_PERSON:   // NEW: Case for Sales Person module
            return <SalesPersonFilterForm />;
        case MODULES.DEALER: // NEW: Case for Dealer module
            return <DealerFilterForm />;
        case MODULES.TERRITORY: // NEW: Case for Territory module
            return <TerritoryFilterForm />;
        case MODULES.EMAIL_GROUOP: // NEW: Case for Email Campaign module
            return <EmailCampaignFilterForm />;
        case MODULES.CUSTOMER_GROUP: // NEW: Case for Customer Group module
            return <CustomerGroupFilterForm />;
        case MODULES.ROLLER_TYPE:     // NEW: Case for Roller Type module
            return <RollerTypeFilterForm />;
        case MODULES.MATERIAL_GRADE: // NEW: Case for Material Grade module
            return <MaterialGradeFilterForm />;
        case MODULES.CUSTOMER_MASTER:     // NEW: Case for Customer Master module
            return <CustomerMasterFilterForm />;
        case MODULES.DEPARTMENT: // NEW: Case for Department Master module
            return <DepartmentMasterFilterForm />;
        case MODULES.RAW_MATERIAL_SPECIFICATION: // NEW: Case for Raw Material Specification module
            return <RawMaterialSpecificationFilterForm />;
        case MODULES.INPUT_MATERIAL_ATTRIBUTES:   // NEW: Case for Input Material Attributes module
            return <InputMaterialAttributesFilterForm />;
        case MODULES.ITEM_PROPERTY:   // NEW: Case for Input Material Attributes module
            return <InputMaterialAttributesFilterForm />;
        case MODULES.RAW_MATERIAL: // NEW: Case for Raw Material Specification module
            return <RawMaterialSpecificationFilterForm />;
        case MODULES.RFQ: // NEW: Case for RFQ module
            return <RfqFilterForm />;
        case MODULES.MACHINE: // NEW: Case for Department Master module
            return <OpportunityTypeFilterForm />;
        case MODULES.CUSTOMER_TYPE: // NEW: Case for Department Master module
            return <CustomerTypeFilterForm />;
        case MODULES.PROCESS_MASTER:
            return <ProcessMasterFilterForm />;
        case MODULES.ATTRIBUTE:
            return <AttributeFilterForm />;
        case MODULES.VARIANT:
            return <VariantFilterForm />;
        case MODULES.VARIANT:
            return <VariantFilterForm />;
        case MODULES.CATEGORY:
            return <CategoryFilterForm />;
        case MODULES.DISCOUNT:
            return <DiscountFilterForm />;
        case MODULES.PRICING:
            return <DiscountFilterForm />;    
        case MODULES.PARAMETER_MASTER:
            return <ParameterMasterFilterForm />;    
        case MODULES.INSTRUMEENT_MASTER:
            return <InstrumentMasterFilterForm />;    
        case MODULES.PROCESS_RECIPE_MASTER:
            return <ProcessMasterFilterForm />;    
        default:
            return <div>No filters available for this module.</div>;
    }
};

export default CrmFilterFormBody;