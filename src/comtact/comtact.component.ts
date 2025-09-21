import { Component } from '@angular/core';
import { FooterComponent } from "../footer/footer.component";
import { HeaderComponent } from "../header/header.component";
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { group } from '@angular/animations';
import { ApiService } from '../app/services/api.service';

@Component({
  selector: 'app-comtact',
  standalone: true,
  imports: [FooterComponent, HeaderComponent,ReactiveFormsModule],
  templateUrl: './comtact.component.html',
  styleUrl: './comtact.component.css'
})
export class ComtactComponent {

  testimonyForm:FormGroup

  constructor(private fb :FormBuilder,private api:ApiService){
    this.testimonyForm = this.fb.group({
      name:['',[Validators.required,Validators.pattern('[a-zA-Z ]*')]],
      email:['',[Validators.required,Validators.email]],
      message:["",[Validators.required,Validators.pattern('[a-zA-Z0-9 ]*')]]

    })

  }
  addReviews(){
     const name = this.testimonyForm.value.name
    const email = this.testimonyForm.value.email
    const message = this.testimonyForm.value.message

    if(this.testimonyForm.valid){
       
      this.api.addTestimomyAPI({name,email,message}).subscribe((res:any)=>{
        console.log(res);
        
        alert("testimony added")
       
      })
    }else{
      alert("please fill")
    }

  
  }

}
