import { Component } from '@angular/core';
import {FormArray,FormBuilder,FormGroup,ReactiveFormsModule, Validators} from '@angular/forms'
import { ApiService } from '../app/services/api.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm:FormGroup
  constructor(private fb:FormBuilder,private api:ApiService,private route:Router){
    this.registerForm=this.fb.group({
      username:["",[Validators.required,Validators.pattern('[a-zA-Z ]*')]],
      email:["",[Validators.required,Validators.email]],
      password:["",[Validators.required,Validators.pattern('[a-zA-Z0-9]*')]]

    })
    
  }

  register(){
    const username = this.registerForm.value.username
    const email = this.registerForm.value.email
    const password = this.registerForm.value.password
    if(this.registerForm.valid){
      this.api.registerAPI({username,email,password}).subscribe((res:any)=>{
          alert("register successfull")
          this.route.navigateByUrl('/login')



      })
    }else{
      alert("please fill")
    }
  }

}
