import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import { RouterLink } from "@angular/router";
import { ApiService } from '../app/services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [HeaderComponent, FooterComponent, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {
 testimonials:any[]=[]
  constructor(private api:ApiService){
  }
  ngOnInit(): void {
    this.api.getTestimomyAPI().subscribe((res:any)=>{
      console.log(res);
      this.testimonials=res
      console.log(this.testimonials);
      
      
    })
  }

}
