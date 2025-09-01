import { FaceSnapListComponent } from './face-snap-list/face-snap-list.component';
import { Component, OnInit } from '@angular/core';
import { FaceSnapComponent } from './face-snap/face-snap.component';
import { FaceSnap } from './models/face-snap';
import { HeaderComponent } from './header/header.component';
import { RouterOutlet } from '@angular/router';
import { delay, filter, interval, map, mergeMap, Observable, of, take, tap } from 'rxjs';
import { CommonModule, AsyncPipe } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    HeaderComponent,
    CommonModule,
    AsyncPipe,
    HttpClientModule
  ],
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  redTrainsCalled = 0;
  yellowTrainsCalled = 0;

  ngOnInit() {
   
  }



  
}
