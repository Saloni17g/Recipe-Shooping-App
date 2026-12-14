import { NgModule } from "@angular/core";
import { PreloadAllModules, RouterModule, Routes } from "@angular/router";
import { AuthComponent } from "./auth/auth.component";

const appRouter: Routes=[
    {path:'', redirectTo:'/recipes', pathMatch:'full'},
    {path:'recipes', loadChildren:()=> import('./recipes/recipes.module').then(m=>
        m.RecipeModule
    )},
    {path:'shopping-list', loadChildren:()=> import('./shopping-list/shopping-list.module').then(m=>
        m.ShoppingListModule
    )},
    {path:'auth', loadChildren:()=> import('./auth/auth.module').then(m=>
        m.AuthMOdule
    )}
   
]
@NgModule({
 imports:[RouterModule.forRoot(appRouter, { preloadingStrategy: PreloadAllModules, initialNavigation: 'enabled' })],
 exports:[RouterModule]
})
export class AppRoutingModule {
    
}