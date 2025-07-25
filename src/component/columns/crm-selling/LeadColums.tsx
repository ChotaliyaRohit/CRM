import SwitchComponent from "@/component/commons/switchComponent/SwitchComponent";
import { leadStatusOptions } from "@/utils/constant";
import { rolePermiListArray } from "@/utils/functions/commonFunction";
import { useDispatch, useSelector } from "react-redux";
import { COMMON_TEXTS } from "@/utils/enums";
import { editIcon, dltIcon, vieweyeIcon } from "@/utils/icons/icons";
import { Flex, Button, message } from "antd/es";
import { reduxSliceData, addOpenModal } from "@/redux/features/reduxData";
import { useRouter } from "next/navigation";
import InputBox from "@/component/commons/commonInput/Input";
import SelectBox from "@/component/commons/selectbox/selectbox";
import service from "@/component/commons/service/service";
import { HeartOutlined } from "@ant-design/icons";
export const LeadColumns = () => {
    const dispatch = useDispatch();
    const router = useRouter();
    const { fieldPermissions, currentModule } = useSelector((state: any) => state.reduxData);
    const handleClick = (id: any, eventType: string) => {
        if (eventType === COMMON_TEXTS.DELETE) {
            dispatch(
                reduxSliceData({ key: 'deleteModalId', data: id })
            );
            dispatch(addOpenModal('deleteModal'));
        } else if (eventType == COMMON_TEXTS.LIKE) {
            message.info(`${id} liked successfully!`);

        } else {
            router.push(`/${currentModule}/${eventType}/${id}`);
            dispatch(reduxSliceData({ key: 'eventType', data: eventType }));
            dispatch(reduxSliceData({ key: 'eventId', data: id }));
        }
    };
    return [
        {
            title: 'Title', dataIndex: 'leadTitle', key: 'leadTitle', editable: true, inputComponent: InputBox, inputProps: {
                inputPlaceholder: 'Enter name',
                validateAsString: true,
                required: true,
                max: 18,

            },
        },
        {
            title: 'Lead Id', dataIndex: 'leadId', key: 'leadId', editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter name',
                validateAsString: false,
                validateAsNumber: true,
                required: true,
                max: 18,

            },
        },
        {
            title: 'Job Title', dataIndex: 'jobTitle', key: 'jobTitle', editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Job Title',
                validateAsString: true,
                required: true,
                max: 18,

            },
        },
        {
            title: 'Organization Name', dataIndex: 'organizationName', key: 'organizationName', editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Organization Name',
                validateAsString: true,
                required: true,
                max: 18,

            },
        },
        {
            title: 'Territory', dataIndex: 'territory', key: 'territory', editable: true,
            inputComponent: InputBox,
            inputProps: {
                inputPlaceholder: 'Enter Territory',
                validateAsString: true,
                required: true,
                max: 18,


            }
        },

        {
            title: 'Lead Status', dataIndex: 'status', key: 'status', editable: true,
            inputComponent: SelectBox,
            inputProps: {
                selectOptions: leadStatusOptions, // Pass the options
                selectPlaceholder: 'Select Industry',
                keyField: 'value',    // Ensure keyField and valueField match your options structure
                valueField: 'label',
                // mode: false, // if it's not a multi-select
                required: true, // if you want this to be a required field on the form
                rules: [
                    {
                        required: true,
                        message: `Please select an industry`,
                    },
                ]
            },
        },
        {
            title: 'Status',
            dataIndex: 'status',
            render: (_: any, record: any) => (
                <SwitchComponent
                    masterName="Parts"
                    formName='machinepartsdetails'
                    idName="partId"
                    idValue={record.partId}
                    status={record.status}
                    url={service?.API_URL?.machineparts?.listing}
                    disabled={!rolePermiListArray(fieldPermissions, 'CS')}
                />
            ),
        },
        {
            title: 'Action',
            dataIndex: 'action',
            width: 180,
            key: 'action',
            render: (_: any, record: any) => {
                const canUpdate = rolePermiListArray(fieldPermissions, 'U');
                const canDelete = rolePermiListArray(fieldPermissions, 'D');
                return (
                    <Flex gap={15} className="action-icon">
                        <Button title="View" className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.VIEW)}>
                            {vieweyeIcon}
                        </Button>

                        {canUpdate && <Button
                            title='Edit'
                            onClick={() => handleClick(record.key, COMMON_TEXTS.EDIT)}
                            className="btn-outline"
                        >
                            {editIcon}
                        </Button>}
                        {canDelete && <Button title='Delete' className="btn-outline" onClick={() => handleClick(record.key, COMMON_TEXTS.DELETE)}> {dltIcon} </Button>
                        }
                        <Button
                            title='Like'
                            onClick={() => handleClick(record.key, COMMON_TEXTS.LIKE)}
                            className="btn-outline"
                        >
                            <HeartOutlined />
                        </Button>
                    </Flex>
                );
            },
        },
    ];
};
