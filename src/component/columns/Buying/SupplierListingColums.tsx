import { useSelector } from "react-redux";
import InputBox from "../../commons/commonInput/Input";
import { Button, Checkbox, Space, Tag } from "antd";
import { CommentOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from "@ant-design/icons";
import { deleteIcon, dltIcon, editIcon, vieweyeIcon, viewIcon } from "@/utils/icons/icons";
export const SupplierListingColums = (onhandleEdit: any) => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);
    return [
        {
            title: 'Supplier Name',
            dataIndex: 'supplierName',
            key: 'supplierName',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Present Supplier Name',
                validateAsString: true,
                required: true,
                max: 180,
            },
        },
        {
            title: 'Date ',
            dataIndex: 'date',
            key: 'Date',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Present Supplier Name',
                validateAsString: true,
                required: true,
                max: 180,
            },
        },
        {
            title: 'Status',
            dataIndex: 'status',
            key: 'status',
            width: 120,
            render: (status: string) => {
                let color = 'geekblue';
                if (status === 'Completed') {
                    color = 'green';
                } else if (status === 'Cancelled') {
                    color = 'volcano';
                } else if (status === 'Rescheduled') {
                    color = 'orange';
                }
                return <Tag color={color}>{status.toUpperCase()}</Tag>;
            },
        },
        {
            title: 'Supplier Group',
            dataIndex: 'supplierName',
            key: 'supplierName',
            editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Present Supplier Group',
                validateAsString: true,
                required: true,
                max: 180,
            },
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_: any, record: any) => (
                <div className="action-icon flex items-center">
                    <Button
                        onClick={() => onhandleEdit(record.unitId)}
                        title='Edit'
                        className=""
                    >
                        {editIcon}
                    </Button>
                    <Button
                        title='View'
                    >
                        {vieweyeIcon}
                    </Button>
                    <Button
                        title='Delete'
                    >
                        {deleteIcon}
                    </Button>
                </div>
            ),
        },

    ];
};
