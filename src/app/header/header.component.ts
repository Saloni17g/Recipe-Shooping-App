import { Component, OnDestroy, OnInit} from '@angular/core';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';
import { map } from 'rxjs/operators';
import * as fromApp from '../store/app.reducer';
import * as AuthAction from '../auth/store/auth.action';
import * as RecipeActions from '../recipes/store/recipe.actions';

@Component({
    selector:'app-header',
    templateUrl:'./header.component.html'
})

export class HeaderComponent implements OnInit, OnDestroy{
    private userSub:Subscription;
    isAuthenticated=false;
    constructor(private store:Store<fromApp.AppState>){

    }
    
    ngOnInit(): void {
      this.userSub= this.store.select('auth').pipe(
          map(authState=>{
              return authState.user;
          })
      ).subscribe(user=>{
       this.isAuthenticated= !!user;
       console.log(!user);
       console.log(!!user);
      });
    }

    onLogout(){
        this.store.dispatch(new AuthAction.Logout());
    }
    
    onSaveData(){
       this.store.dispatch(new RecipeActions.StoreRecipe())
    }

    onFetchData(){
        this.store.dispatch(new RecipeActions.FetchRecipe());
       // this.dataStorageService.fetchRecipe().subscribe();
    }

    ngOnDestroy(): void {
       this.userSub.unsubscribe();
    }
}