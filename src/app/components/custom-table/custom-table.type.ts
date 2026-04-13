export enum TdTypes {
    text = 'text',
    date = 'date',
    dateTime = 'dateTime',
    checkbox = 'checkbox',
    radio = 'radio',
    status = 'status',
    statusAktif = 'statusAktif',
    actionDetail = 'actionDetail',
    actionEdit = 'actionEdit',
    actionEditIcon = 'actionEditIcon',
    actionEditDelete = 'actionEditDelete',
    actionEditDeleteQR = 'actionEditDeleteQR',
    booleanIcon = 'booleanIcon',
    textOrIcon = 'textOrIcon',
    actionGet = 'actionGet'
}


export enum ActionTexts {
    actionDetail = 'Detail',
    actionEdit = 'Edit',
    actionEditIcon = 'EditIcon',
    actionDelete = 'Delete',
    actionGet = 'Get'
}

export interface ITableConfig {
    columnName: string,
    fieldName: string,
    tdType: TdTypes,
    sortable?: boolean,
    checkbox?: boolean,
    width?: string,
    renderAsIcon?: (row: any) => boolean;
}

