import { Component, OnInit } from '@angular/core';
import { FooterComponent } from "../footer/footer.component";
import { HeaderComponent } from "../header/header.component";
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../app/services/api.service';

@Component({
  selector: 'app-view-recipe',
  standalone: true,
  imports: [FooterComponent, HeaderComponent],
  templateUrl: './view-recipe.component.html',
  styleUrl: './view-recipe.component.css'
})
export class ViewRecipeComponent implements OnInit{
  recipeId:String= ""
  // token:any =""
  aRecipe:any=[]
  relatedRecipe:any=[]

  constructor(private ar:ActivatedRoute ,private api:ApiService){}
  ngOnInit(): void {
    // this.token = sessionStorage.getItem("token")
    // console.log(this.token);
    
    this.ar.params.subscribe((item:any)=>{
      console.log(item);
      this.recipeId=item.id
      this.viewRecipe(this.recipeId)
      
    })

    

  }

  viewRecipe(recipeId:String){
    try{
      this.api.getARecipe(this.recipeId).subscribe((res:any)=>{
      console.log(res);
      this.aRecipe=res
      this.getRelatedRecipe(res.cuisine)
      
    })
    }
    catch(err){
      console.log("err"+err);
      
    }
  }

  getRelatedRecipe(cuisine:any){
    try {
      this.api.getRelatedRecipeAPI(cuisine).subscribe((res:any)=>{
        console.log(res);
        this.relatedRecipe=res
        
      })
      
    } catch (err) {
      console.log("Err"+err);
      
      
    }
  }
  

}
