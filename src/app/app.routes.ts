import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { HomeComponent } from '../home/home.component';
import { LoginComponent } from '../login/login.component';
import { RegisterComponent } from '../register/register.component';
import { AboutComponent } from '../about/about.component';
import { ComtactComponent } from '../comtact/comtact.component';
import { RecipesComponent } from '../recipes/recipes.component';
import { SavedRecipeComponent } from '../saved-recipe/saved-recipe.component';
import { ViewRecipeComponent } from '../view-recipe/view-recipe.component';
import { ProfileComponent } from '../profile/profile.component';
import { PnfComponent } from '../pnf/pnf.component';


export const routes: Routes = [


   {
     path : '',component:HomeComponent
   },
   {
     path : 'login',component:LoginComponent
   },
   {
     path : 'register',component:RegisterComponent
   },
   {
     path : 'about',component:AboutComponent
   },
      {
     path : 'contact',component:ComtactComponent
   },
   {
          path : 'all-recipes',component:RecipesComponent


   },
   {
     path : 'saved-recipe',component:SavedRecipeComponent
   },
   {
          path : 'view-recipe/:id',component:ViewRecipeComponent


   },
   {
          path : 'profile',component:ProfileComponent


   },
   {
          path : '**',component:PnfComponent


   },
   

];

