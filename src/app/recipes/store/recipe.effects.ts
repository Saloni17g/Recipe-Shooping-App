import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { map, switchMap, withLatestFrom } from "rxjs/operators";
import { Recipe } from "../recipe.model";
import * as RecipeActions from './recipe.actions';
import * as fromApp from '../../store/app.reducer'
import { Store } from "@ngrx/store";

@Injectable()
export class RecipeEffects{

    fetchRecipe=createEffect(()=>
       this.action$.pipe(
           ofType(RecipeActions.FETCH_RECIPES),
           switchMap(()=>{
            return this.http.get<Recipe[]>('https://ng-course-recipebook-8201b-default-rtdb.firebaseio.com/recipes.json')
           }),
           map(recipes=>{
              return recipes.map( recipe=>{
                return {...recipe, ingreditents:recipe.ingredients? recipe.ingredients:[]};
              })
           }),
           map(recipes=>{
               return new RecipeActions.SetRecipes(recipes);
           })
       )
    )

    storeRecipes=createEffect(()=>
      this.action$.pipe(
          ofType(RecipeActions.STORE_RECIPES),
          withLatestFrom(this.store.select('recipes')),
          switchMap(([actionData,recipeState])=>{
            return this.http.put('https://ng-course-recipebook-8201b-default-rtdb.firebaseio.com/recipes.json',recipeState.recipes)
          })
      ),{dispatch:false}
    )

    constructor(private action$:Actions, private http:HttpClient, private store:Store<fromApp.AppState>){}
}