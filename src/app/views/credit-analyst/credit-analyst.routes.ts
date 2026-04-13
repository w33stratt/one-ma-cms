import { Routes } from "@angular/router";
import { CreditAnalystStartComponent } from "./review-ca/credit-analyst-start/credit-analyst-start.component";
import { CreditAnalystSearchComponent } from "./review-ca/credit-analyst-search/credit-analyst-search.component";
import { DekstopLayoutComponent } from "../../components/layout/dekstop-layout/dekstop-layout.component";
import { CreditAnalystReviewComponent } from "./review-ca/credit-analyst-review/credit-analyst-review.component";
import { CreditAnalystPendingReviewComponent } from "./pending/credit-analyst-pending-review/credit-analyst-pending-review.component";
import { CreditAnalystPendingComponent } from "./pending/credit-analyst-pending/credit-analyst-pending.component";

export const routes: Routes = [
    {
        path: '',
        component: DekstopLayoutComponent,
        children: [
            {
                component: CreditAnalystStartComponent,
                path: 'review'
            },
            {
                component: CreditAnalystSearchComponent,
                path: 'review/search'
            },
            {
                component: CreditAnalystPendingComponent,
                path: 'pending'
            },
        ],
    },
    {
        component: CreditAnalystReviewComponent,
        path: 'review/:id'
    },
    {
        component: CreditAnalystPendingReviewComponent,
        path: 'pending/:id'
    },
];
