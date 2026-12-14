import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Recipe } from '../recipe.model';
import * as fromApp from '../../store/app.reducer';
import * as RecipeActions from '../store/recipe.actions';
import { Store } from '@ngrx/store';
import { map } from 'rxjs/operators';
@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.component.html',
  styleUrls: ['./recipe-list.component.css']
})
export class RecipeListComponent implements OnInit, OnDestroy{
  subscription:Subscription;
  recipes: Recipe[]=[];
  constructor(private router:Router, private route:ActivatedRoute, private store:Store<fromApp.AppState>) { }
  

  ngOnInit(): void {
     this.subscription=this.store.select('recipes').pipe(
      map((recipeState)=>recipeState.recipes))
      .subscribe(
      (recipes: Recipe[]) =>{
         this.recipes=recipes;
       }
     )
  }
  // onRecipeSelected(recipe: Recipe){
  //   this.recipeWasSelected.emit(recipe);
  // }
  onNewRecipe(){
     this.router.navigate(['new'],{ relativeTo: this.route});
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

}
