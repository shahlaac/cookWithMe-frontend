import { Component, OnInit } from '@angular/core';
import { FooterComponent } from "../footer/footer.component";
import { HeaderComponent } from "../header/header.component";
import { Router, RouterLink } from "@angular/router";
import { ApiService } from '../app/services/api.service';

@Component({
  selector: 'app-recipes',
  standalone: true,
  imports: [FooterComponent, HeaderComponent, RouterLink],
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.css'
})
export class RecipesComponent implements OnInit {

  allRecipes : any=[]

  constructor(private api : ApiService,private route : Router){}
  ngOnInit(): void {
    this.getAllRecipe()
  }
  getAllRecipe(){
    try{
      this.api.getAllRecipes().subscribe((item:any)=>{
        console.log(item);
        this.allRecipes=item
        
      })
    }catch(err){
      console.log("Err"+err);
    }
  }

  viewRecipe(id:any){
    if(sessionStorage.getItem("token")){
      this.route.navigateByUrl(`/view-recipe/${id}`)

    }else{
      alert("please login")
    }
  }

}
