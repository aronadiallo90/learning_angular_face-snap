import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
// ...existing code...

@Component({
  selector: 'app-landing-page',
  imports: [
    RouterLink,
    FormsModule,
  ReactiveFormsModule
  ],
  standalone: true,
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss'
})
export class LandingPageComponent  implements OnInit {
userEmail!: string;

constructor(private router: Router) { }


ngOnInit(): void {
    
  }


navigateToFaceSnaps() {
  this.router.navigate(['facesnaps']);
}
onSubmitForm(form: NgForm) {
  console.log(form.value);
}

}
