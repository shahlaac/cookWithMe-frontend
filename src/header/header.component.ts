import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  IsLoggedIn : boolean = false
  isUserName : String = ""

  constructor(private route: Router){}

  ngOnInit(): void {
    if(sessionStorage.getItem('token') && JSON.parse(sessionStorage.getItem('user') || "")){
      this.IsLoggedIn = true
      this.isUserName = JSON.parse(sessionStorage.getItem('user') || "").username
      

    }else{
      this.IsLoggedIn = false
      this.isUserName = ""
    }
  }

  logout(){
    sessionStorage.clear()
    this.isUserName=""
    this.IsLoggedIn = false
    this.route.navigateByUrl('/')

  }



}
