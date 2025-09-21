import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  serverUrl = 'http://localhost:3000'

  constructor(private http:HttpClient) { }

  registerAPI(reqBody:any){
    return this.http.post(`${this.serverUrl}/api/register`,reqBody)
  }


  loginAPI(reqBody:any){
    return this.http.post(`${this.serverUrl}/api/login`,reqBody)
  }

  addTestimomyAPI(reqBody:any){
    return this.http.post(`${this.serverUrl}/api/addTestimony`,reqBody)
  }
  getTestimomyAPI(){
    return this.http.get(`${this.serverUrl}/api/getTestimony`)
  }

  getAllRecipes(){
    return this.http.get(`${this.serverUrl}/api/allRecipes`)
  }


  //
  //append token to the header
  appendToken(){
    let headers = new HttpHeaders()
    let token = sessionStorage.getItem("token")
    if(token){
      headers = headers.append("Authorization",`Bearer ${token}`)
    }
    return {headers}
  }
  getARecipe(id:String){
    return this.http.get(`${this.serverUrl}/api/getARecipe/${id}`,this.appendToken())
  }

  getRelatedRecipeAPI(cuisine:any){
    return this.http.get(`${this.serverUrl}/api/getRelatedRecipes?cuisine=${cuisine}`,this.appendToken())
  }
}
