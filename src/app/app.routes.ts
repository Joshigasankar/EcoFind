import { Routes } from '@angular/router';
import { ProductList } from './product-list/product-list';
import { Login } from './login/login';
import { Register } from './register/register';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Addproduct } from './addproduct/addproduct';
import { Navbar } from './navbar/navbar';
import { Account1 } from './account1/account1';
import { About } from './about/about';
export const routes: Routes = [
    {path: '',
    component:Login
    },
    {path:'addproduct',
      component:Addproduct
    },
    {
      path:'account1',
      component:Account1
    },
    {
      path:'product-list',
      component:ProductList
    },
    {
      path:'navbar',
      component:Navbar
    },
    {
      path:'about',
      component:About
    },
    {
      path:'register',
      component:Register
    }

   
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
