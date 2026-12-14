import { Ingredient } from "../../shared/ingredient.model";
import * as ShoppingListAction from "./shopping-list.actions";


export interface State {
    ingredients:Ingredient[];
    editedIngredient:Ingredient;
    editedIngredientIndex:number;
}
const initialState: State={
    ingredients:[
        new Ingredient('Apples',5),
        new Ingredient('Tomatoes',5)
      ],
    editedIngredient:null,
    editedIngredientIndex:-1
}
export function shoopingListReducer(state:State=initialState,action:ShoppingListAction.ShoppingListActions){
   switch(action.type){
       case ShoppingListAction.ADD_INGREDIENT:
            return {
                ...state,
                ingredients:[...state.ingredients,action.payload]
            };
        case ShoppingListAction.ADD_INGREDIENTS:
                return{
                ...state,  
                ingredients:[...state.ingredients, ...action.payload]
                };
        case ShoppingListAction.UPDATE_INGREDIENT:
                const ingredient= state.ingredients[state.editedIngredientIndex];
                const updatedIngredient={
                    ...ingredient,
                    ...action.payload
                }
                const updaetedIngredients=[...state.ingredients]
                updaetedIngredients[state.editedIngredientIndex]=updatedIngredient;
                return{
                  ...state,  
                  ingredients:updaetedIngredients,
                  editedIngredient:null,
                  editedIngredientIndex:-1
                };
        case ShoppingListAction.DELETE_INGREDIENT:
                return{
                    ...state,  
                    ingredients:state.ingredients.filter((ig,igIndex)=>{
                        return igIndex !==state.editedIngredientIndex;
                    }),
                    editedIngredient:null,
                    editedIngredientIndex:-1
                };
        case ShoppingListAction.START_EDIT:
                return{
                   ...state,
                   editedIngredientIndex:action.payload,
                   editedIngredient: {...state.ingredients[action.payload]}
                };
        case ShoppingListAction.STOP_EDIT:
                return{
                   ...state,
                   editedIngredient:null,
                   editedIngredientIndex:-1
                };
        default:
            return state;
   }
}