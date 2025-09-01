import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ShopSingleComponent } from './components/shop-single/shop-single.component';
import { AboutComponent } from './components/about/about.component';
import { ContactsComponent } from './components/contacts/contacts.component';
import { ShopComponent } from './components/shop/shop.component';
import { ErrorComponent } from './components/error/error.component';
import { ReviewComponent } from './components/review/review.component';
import { LogInComponent } from './components/log-in/log-in.component';
import { SignUpComponent } from './components/sign-up/sign-up.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { UserAddEditComponent } from './components/user-add-edit/user-add-edit.component';


const routes: Routes = [
  {path: '', redirectTo: '/home', pathMatch: 'full'},
  {path:'home',component:HomeComponent},
  {path:'login',component:LogInComponent},
  {path:'signup',component:SignUpComponent},
  {path:'about',component:AboutComponent},
  {path:'contact',component:ContactsComponent},
  {path:'shop',component:ShopComponent},
  {path: 'users', component:UserListComponent},
  { path: 'users/add', component:UserAddEditComponent },
  { path: 'users/edit/:id', component: UserAddEditComponent },
  
  
  

  
    // children:[
    //   {path: 'single/:id', component: ShopSingleComponent},
    //   {path: 'review', component: ReviewComponent}
    // ]
  
  {path: 'single/:id', component: ShopSingleComponent},
  {path:'single',component:ShopSingleComponent},
  {path:'**',component:ErrorComponent},

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
