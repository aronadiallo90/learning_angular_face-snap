import { Component, OnInit } from '@angular/core';
import { FaceSnapComponent } from '../face-snap/face-snap.component';
import { FaceSnap } from '../models/face-snap';
import { FaceSnapServices } from '../services/face-snaps.service';
import { HttpClient } from '@angular/common/http';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-face-snap-list',
  standalone: true,
  imports: [FaceSnapComponent,
    AsyncPipe,
  ],
  templateUrl: './face-snap-list.component.html',
  styleUrl: './face-snap-list.component.scss'
})
export class FaceSnapListComponent  implements OnInit {
  faceSnaps$!: Observable<FaceSnap[]>;

  constructor(private faceSnapService: FaceSnapServices) {}

  ngOnInit() {
    this.faceSnaps$ = this.faceSnapService.getFaceSnaps();
   
  }
}
