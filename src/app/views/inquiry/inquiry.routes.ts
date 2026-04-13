import { Routes } from "@angular/router";
import { InquiryListComponent } from "./inquiry-list/inquiry-list.component";
import { InquiryDetailComponent } from "./inquiry-detail/inquiry-detail.component";

export const routes: Routes = [
    {
        path: '',
        // component: DesktopLayoutComponent,
        children: [
            { 
                path: '',
                component: InquiryListComponent
            },
            {
                path: 'detail-inquiry/:appid',
                component: InquiryDetailComponent
            }
        ],
    },
];
