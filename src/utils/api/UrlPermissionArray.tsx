const UrlPermissionArray: any = {
    skipLoadingStatus_addData: [
        'SubScriptions/updateofflinesubscriptionkey',
        'preventive-maintenance/start-resolution',
        'work-centers/GetUnitWiseWorkCenters',
        'cells/getunitwisecell'
    ],
    skipFetchApiData_addData: [
        'auth-user/change-password',
        'preventive-maintenance/start-resolution',
        'preventive-maintenance/start',
        'preventive-maintenance/add-feedback',
        'auth-user/adminchange-password',
        'auth-user/forgot-password',
        'auth-user/reset-password',
        'roles',
        'hmi/received-qty',
        'work-centers/GetUnitWiseWorkCenters',
        'hmi/down-work-center',
        'cells/getunitwisecell',
        'machine-parts/updatepart',
        'role-permissions/UpdateFormPermission',
        'production-orders/lots/remarks',
        'quality-checks/info',
    ],
    skipFetchDataApiData: [
        'materials',
        'schedulers/StartAlgorithm',
        'work-centers',
        'forms/GetAllFormsForMenu'
    ]

};

export default UrlPermissionArray;
