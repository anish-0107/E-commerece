import { Routes } from "@angular/router";

export const sellerRoutes :Routes=[
    {
        path:'addProd',
        loadComponent:()=> import('../admin/manage-products/manage-products').then(m=>m.ManageProducts)
    },
    {
    path:'',
    loadComponent:() => import ('../Customer/products/products').then(m=>m.Products)
    },
]