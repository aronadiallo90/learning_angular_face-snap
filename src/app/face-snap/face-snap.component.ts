// ...existing code...
import { FaceSnapServices } from './../services/face-snaps.service';
import { DatePipe, NgClass, NgStyle, UpperCasePipe } from '@angular/common';
import { FaceSnap } from './../models/face-snap';
import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-face-snap',
  standalone: true,
  imports: [NgStyle, NgClass,
    UpperCasePipe,
  DatePipe
  ],
  
  templateUrl: './face-snap.component.html',
  styleUrl: './face-snap.component.scss'
})
export class FaceSnapComponent implements OnInit {
  @Input() faceSnap!: FaceSnap;
  snapped: boolean = false;
  snappedText!: string ;

  constructor(private faceSnapService: FaceSnapServices,
    private router: Router

  ) {}

  onViewSnap(){
    this.router.navigateByUrl(`/facesnaps/${this.faceSnap.id}`);


  }

  ngOnInit() {
    
    this.snappedText = 'Snap';
    this.snapped = false;

  }
 

}
