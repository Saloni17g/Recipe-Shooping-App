import { NgModule } from "@angular/core";
import { Router, RouterModule, Routes } from "@angular/router";
import { AuthGuard } from "../auth/auth.gaurd";
import { RecipeDetailComponent } from "./recipe-detail/recipe-detail.component";
import { RecipeEditComponent } from "./recipe-edit/recipe-edit.component";
import { RecipeStartComponent } from "./recipe-start/recipe-start.component";
import { RecipeResolverService } from "./recipe.resolver.service";
import { RecipesComponent } from "./recipes.component";
import { RecipeModule } from "./recipes.module";

const routes: Routes=[
    {path:'', component:RecipesComponent,
    canActivate:[AuthGuard],
    children:[
        {path:'', component:RecipeStartComponent},
        {path:'new', component: RecipeEditComponent},
        {path:':id', component: RecipeDetailComponent, resolve:[RecipeResolverService]},
        {path:':id/edit', component: RecipeEditComponent, resolve:[RecipeResolverService]},
    ]},
]
@NgModule({
    imports:[RouterModule.forChild(routes)],
    exports:[RouterModule]
})
export class RecipesRoutingModule{

}