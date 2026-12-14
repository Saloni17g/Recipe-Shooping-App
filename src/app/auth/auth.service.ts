import { Injectable } from "@angular/core";
import { Store } from "@ngrx/store";
import * as fromApp from '../store/app.reducer';
import * as AuthAction from '../auth/store/auth.action';


@Injectable({providedIn:'root'})
export class AuthService{
    //user = new BehaviorSubject<User>(null);
    private tokenExpirationTime:any;

    constructor(private store:Store<fromApp.AppState>){}

    setLogoutTimer(expirationDuration:number){
       this.tokenExpirationTime= setTimeout(()=>{
            this.store.dispatch(new AuthAction.Logout());
        },expirationDuration);

    }

    clearLogoutTimer(){
        if(this.tokenExpirationTime){
            clearTimeout(this.tokenExpirationTime);
            this.tokenExpirationTime=null;
        }
    }

   
}