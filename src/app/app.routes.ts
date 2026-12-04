import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SigninComponent } from './components/auth/signin/signin.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LoginComponent } from './components/auth/login/login.component';
import { ProfileComponent } from './components/dashboard/profile/profile.component';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { TaskformComponent } from './components/task/taskform/taskform.component';
import { TasklistComponent } from './components/task/tasklist/tasklist.component';
import { TaskresumeComponent } from './components/task/taskresume/taskresume.component';


export const routes: Routes = [
    {path:"home", component:HomeComponent},
    {path:"", component:HomeComponent},
    {path:"login", component:LoginComponent},
    {path:"dashboard", component:DashboardComponent},
    {path:"signin", component:SigninComponent},
    {path:"footer", component:FooterComponent},
    {path:"navbar", component:NavbarComponent},
    {path:"taskform", component:TaskformComponent},
    {path:"tasklist", component:TasklistComponent},
    {path:"taskresume", component:TaskresumeComponent},

    //Redireccion de URL.
   // {path:"", redirectTo: 'login',pathMatch:'full'}
];
