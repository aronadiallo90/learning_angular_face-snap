// ...existing code...
import { FaceSnapServices } from '../services/face-snaps.service';
import { AsyncPipe, CommonModule, DatePipe, NgClass, NgStyle, UpperCasePipe } from '@angular/common';
import { FaceSnap } from '../models/face-snap';
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-single-face-snap',
  standalone: true,
  imports: [NgStyle, NgClass,
    UpperCasePipe,
    DatePipe,
  RouterLink,
  AsyncPipe,
  CommonModule
  ],
  templateUrl: './single-face-snap.component.html',
  styleUrl: './single-face-snap.component.scss'
})
export class SingleFaceSnapComponent implements OnInit {
  faceSnap!: FaceSnap;
  faceSnap$!: Observable<FaceSnap>;
  snapped: boolean = false;
  snappedText!: string ;

  constructor(private faceSnapService: FaceSnapServices, private route: ActivatedRoute) {}

  ngOnInit() {
    const faceSnapId = this.route.snapshot.params['id'];
    this.faceSnap$ = this.faceSnapService.getFaceSnapById(faceSnapId);
    this.snappedText = 'Snap';
    this.snapped = false;

  }
  onSnap() {
  //   if (this.snapped) {
  //     this.faceSnapService.snapById(this.faceSnap.id, 'unsnap');
  //     this.snapped = false;
  //     this.snappedText = 'Snap';
  //     return;
  //   }
  
  //  this.faceSnapService.snapById(this.faceSnap.id, 'snap');
  //   this.snapped = true;
  //   this.snappedText = 'UnSnap';

  }

}
