import { useSelector } from "react-redux";
import InputBox from "../../commons/commonInput/Input";
import { Button, Space } from "antd";
import { HeartOutlined } from "@ant-design/icons";
import { deleteIcon, editIcon, vieweyeIcon } from "@/utils/icons/icons";

export const RequestQuotationItemColumn = (onhandleItemsEdit: any, onhandleItemsView: any, onhandleItemsDelete: any) => {
    const { fieldPermissions } = useSelector((state: any) => state.reduxData);
    return [
        {
            title: 'Item Code',
            dataIndex: 'supplier',
            key: 'supplier',
        },
        {
            title: 'Required Date',
            dataIndex: 'contact',
            key: 'contact',
        },
        {
            title: 'Quantity',
            dataIndex: 'email',
            key: 'email',
        },
        {
            title: 'UMO',
            dataIndex: 'sendEmail',
            key: 'sendEmail',
        },
        {
            title: 'Actions',
            key: 'actions',
            render: (_: any, record: any) => (
                console.log('record', record),
                <div className="action-icon flex items-center">
                    <Button
                        onClick={() => onhandleItemsEdit(record)}
                        title='Edit'
                        className=""
                    >
                        {editIcon}
                    </Button>
                    <Button
                        title='View'
                        onClick={() => onhandleItemsView(record)}
                    >
                        {vieweyeIcon}
                    </Button>
                    <Button
                        title='Delete'
                        onClick={() => onhandleItemsDelete(record)}
                    >
                        {deleteIcon}
                    </Button>
                </div>
            ),
        },

    ];
};
