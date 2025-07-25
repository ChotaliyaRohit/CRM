import { useSelector } from "react-redux";
import InputBox from "../commons/commonInput/Input";

export const SupplierScroreCard = () => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);
    return [
        {
            title: 'Standing Name',
            dataIndex: 'title',
            key: 'title',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Title',
                validateAsString: true,
                required: true,
                max: 180,
            },
        },
        {
            title: 'Min Grade',
            dataIndex: 'status',
            key: 'status',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Status',
                validateAsString: true,
            },
        },
        {
            title: 'Max Grade',
            dataIndex: 'purpose',
            key: 'purpose',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Purpose',
                validateAsString: true,
            },
        },


    ];
};
