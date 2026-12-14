import { Component, ComponentFactoryResolver, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { NgForm } from "@angular/forms";
import { Store } from "@ngrx/store";
import { Subscription } from "rxjs";
import { AlertComponent } from "../shared/alert/alert.component";
import { PlaceHolderDirective } from "../shared/placeholder/placeholder.directive";
import * as fromApp from '../store/app.reducer'
import * as AuthActions from './store/auth.action'


@Component({
    selector:'app-auth',
    templateUrl:'./auth.component.html'
})
export class AuthComponent implements OnInit, OnDestroy {
    isLoginMode=true;
    isLoading=false;
    error:string=null;
    @ViewChild(PlaceHolderDirective,{static:false}) alertHost:PlaceHolderDirective;
    private sub: Subscription;
    storeSub: Subscription;

    constructor(private compFactoryResolver:ComponentFactoryResolver,
        private store:Store<fromApp.AppState>) {
    }
    ngOnInit(): void {
       this.storeSub= this.store.select('auth').subscribe(authState =>{
            this.isLoading=authState.loading;
            this.error=authState.authError;
            if(this.error){
                this.showErrorAlert(this.error);
            }
        })
    }

    onSwitchMode(){
        this.isLoginMode=!this.isLoginMode;
    }

    onSubmit(form:NgForm){
        if(!form.valid){
            return;
        }
        const email=form.value.email;
        const password=form.value.password;
        if(this.isLoginMode){        
          this.store.dispatch(new AuthActions.LoginStart({email:email,password:password}));
        }else{
          this.store.dispatch(new AuthActions.SignUpStart({email:email,password:password}));
        }
        form.reset();

    }

    onHandleError(){
      this.store.dispatch(new AuthActions.ClearError());
    }

    private showErrorAlert(errorMessage:string){
       
        const alertCompFactory= this.compFactoryResolver.resolveComponentFactory(AlertComponent);
        const hostViewContainerRef= this.alertHost.viewContainer;
        hostViewContainerRef.clear();
        const compRef= hostViewContainerRef.createComponent(alertCompFactory);
        compRef.instance.message=errorMessage;
        this.sub= compRef.instance.close.subscribe(()=>{
            this.sub.unsubscribe();
            hostViewContainerRef.clear();
        });

    }

    ngOnDestroy(){
        if(this.sub){
            this.sub.unsubscribe();
        }
        if(this.storeSub){
            this.storeSub.unsubscribe();
        }
    }

}