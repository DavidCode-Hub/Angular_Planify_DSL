import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { SigninComponent } from './components/auth/signin/signin.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { LoginComponent } from './components/auth/login/login.component';
import { ProfileComponent } from './components/dashboard/profile/profile.component';
import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { TaskComponent } from './components/task/task.component';



export const routes: Routes = [
    {path:"home", component:HomeComponent},
    {path:"login", component:LoginComponent},
    {path:"dashboard", component:DashboardComponent},
    {path:"signin", component:SigninComponent},
    {path:"footer", component:FooterComponent},
    {path:"navbar", component:NavbarComponent},
    {path:"task", component:TaskComponent},
];
