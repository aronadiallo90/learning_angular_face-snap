// ...existing code...
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { map, Observable, tap } from 'rxjs';
import { FaceSnap } from '../models/face-snap';
import { AsyncPipe, CommonModule, DatePipe, UpperCasePipe } from '@angular/common';
import { FaceSnapServices } from '../services/face-snaps.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-face-snap',

  imports: [ 
    CommonModule,
    ReactiveFormsModule,
    UpperCasePipe,
    DatePipe,
  AsyncPipe

  ],
  templateUrl: './new-face-snap.component.html',
  styleUrl: './new-face-snap.component.scss'
})
export class NewFaceSnapComponent implements OnInit {
  snapForm! : FormGroup;
  urlRegex! : RegExp;
  faceSnapPreview$! : Observable<FaceSnap>;
  constructor(private fb: FormBuilder,
    private faceSnapServices: FaceSnapServices,
    private router : Router
  ) { }

  ngOnInit(): void {
    this.urlRegex = /(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_+.~#?&/=]*)/;
    this.snapForm = this.fb.group({
      title: [null, Validators.required],
      imageUrl: [null, [Validators.required,Validators.pattern(this.urlRegex)]],
      description: [null, Validators.required],
      location: [null, ],
    },{
      updateOn: 'blur'
    });

    this.faceSnapPreview$ = this.snapForm.valueChanges.pipe(
      map(formValue => ({
        ...formValue,
        id: 0,
        createdAt: new Date(),
        numberOfSnaps: 0
      })),

    );

  }
  onSubmitForm() {
    this.faceSnapServices.addFaceSnap(this.snapForm.value).pipe(
      tap(() => this.router.navigateByUrl('/facesnaps'))
    ).subscribe();

  }


  

}
