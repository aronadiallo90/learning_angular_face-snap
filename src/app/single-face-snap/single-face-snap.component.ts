// ...existing code...
import { FaceSnapServices } from '../services/face-snaps.service';
import { AsyncPipe, CommonModule, DatePipe, NgClass, NgStyle, UpperCasePipe } from '@angular/common';
import { FaceSnap } from '../models/face-snap';
import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, tap } from 'rxjs';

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
  }
  onSnap(faceSnapId : number) {
    if (this.snappedText === 'UnSnap') {
      this.faceSnap$ = this.faceSnapService.snapById(faceSnapId, 'unsnap').pipe(
        tap(() => {
          this.snappedText = 'Snap';
          this.snapped = false;
        })
      );
    } else {
      this.faceSnap$ = this.faceSnapService.snapById(faceSnapId, 'snap').pipe(
        tap(() => {
          this.snappedText = 'UnSnap';
          this.snapped = true;
        })
      );
    }
  }
}
