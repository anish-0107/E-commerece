import { Routes } from '@angular/router';
import { AuthGuard } from './core/guard/Authguard/authguard-guard';
import { AdminGuard } from './core/guard/admin-Guard/admin-guard';
import { SellerGuard } from './core/guard/seller-guard/seller-guard';


export const routes: Routes = [
    {
        path: 'auth',
        loadChildren: () => import('./Auth/auth-Routes').then(m => m.AuthRoutes)
    },
    { 
        path:'admin',
        canActivate:[AuthGuard, AdminGuard,SellerGuard],

        loadChildren: ()=> import('./admin/admin.routes').then(m=>m.Admin_Routes)
    },
    {
        path:'user',
        loadChildren:()=> import('./Customer/user-routes')  .then(m=>m.UserRoutes)
    },
    {
        path:'seller',
        loadChildren:()=> import('./seller/sellerRoutes')  .then(m=>m.sellerRoutes)
    },
    {
        path:'',
        redirectTo:'/auth',
        pathMatch:'full'
    }
];
