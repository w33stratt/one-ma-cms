import { Routes } from '@angular/router';
import { MainComponent } from './views/main/main.component';
import { ProtectedLayoutComponent } from './layouts/protected-layout/protected-layout.component';
import { authGuard } from './guard/auth.guard';
import { PageErrorComponent } from './views/page-error/page-error.component';

export const routes: Routes = [
    {
        path: '',
        component: ProtectedLayoutComponent,
        canActivateChild: [authGuard],
        children: [
            {
                path: 'main',
                component: MainComponent
            },
            {
                path: 'list-approval',
                loadChildren: () =>
                    import('./views/bm/approval-bm/approval-bm.routes').then((m) => m.routes),
            },
            {
                path: 'inquiry',
                loadChildren: () =>
                    import('./views/inquiry/inquiry.routes').then((m) => m.routes),
            },
            {
                path: 'credit-analyst',
                loadChildren: () =>
                    import('./views/credit-analyst/credit-analyst.routes').then((m) => m.routes),
            }
        ],
    },
    {
        path: 'page-error/:errorCode',
        component: PageErrorComponent
    },
    {
        path: '**',
        redirectTo: 'page-error/404'
    }
];