import { useSelector } from 'react-redux';
import { CRM_MODULE_VALIDATION_MAP } from '../constant';

export const ShouldOtherTabsDisabled = (fromModule: string) => {
    const moduleValidationKey = CRM_MODULE_VALIDATION_MAP[fromModule]
    const isDataAdded = useSelector(
        (state: any) => moduleValidationKey && state.reduxData[moduleValidationKey]
    );

    return !isDataAdded
}