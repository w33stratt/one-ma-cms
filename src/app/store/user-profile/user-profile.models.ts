export interface UserProfileDTO {
    user_code: string;
    user_name: string;
    jabatans: JabatanDTO[];
}

export interface MenuDTO {
    menu_name: string;
    menu_path: string;
    menu_desc: string;
    slug: string;
    menu_sort: string;
    name_type: string;
    sub_menu: string;
    access_level: number;
    access: string;
}

export interface JabatanDTO {
    jabatan_code: string;
    jabatan_id: string;
    jabatan_name: string;
    is_approver: boolean;
    menus: MenuDTO[];
}

