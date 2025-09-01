import { map, Observable, switchMap } from 'rxjs';
import { SnapType } from './../models/snap-type.type';
import { Injectable } from '@angular/core';
import { FaceSnap } from './../models/face-snap';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class FaceSnapServices {

 constructor(private http: HttpClient){}
 // private faceSnaps: FaceSnap[] = [];


  // private faceSnaps: FaceSnap[] = [
  //   new FaceSnap(
  //       'Archibald',
  //       'Mon meilleur ami depuis toujours !',
  //       'https://cdn.pixabay.com/photo/2015/05/31/16/03/teddy-bear-792273_1280.jpg',
  //       new Date(),
  //       10
  //     ),
  //     new FaceSnap(
  //       'Three Rock Mountain',
  //       'Un endroit magnifique pour les randonnées.',
  //       'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Three_Rock_Mountain_Southern_Tor.jpg/2880px-Three_Rock_Mountain_Southern_Tor.jpg',
  //       new Date(),
  //       6
  //     ).withLocation('Dublin'),
  //     new FaceSnap(
  //       'Un bon repas',
  //       'Mmmh que c\'est bon !',
  //       'https://wtop.com/wp-content/uploads/2020/06/HEALTHYFRESH.jpg',
  //       new Date(),
  //       156
  //     )

  // ];

  getFaceSnaps(): Observable <FaceSnap[]> {
   return this.http.get<FaceSnap[]>('http://localhost:3000/facesnaps').pipe(
  map(snaps => snaps.map(FaceSnap.fromJson))
   );
    // return [...this.faceSnaps];
  }

  getFaceSnapById(id: number): Observable<FaceSnap> {

     return  this.http.get<FaceSnap>(`http://localhost:3000/facesnaps/${id}`).pipe(
       map(faceSnap => FaceSnap.fromJson(faceSnap))
     );
  }
  snapById(id: number, snapType: SnapType): Observable<FaceSnap> {
   
    // const faceSnap = this.getFaceSnapById(id);
    // if (faceSnap) {
    //   faceSnap.snap(snapType);
    // } else {
    //   throw new Error(`FaceSnap with id ${id} not found`);
    // }
    return this.getFaceSnapById(id).pipe(
      map(faceSnap => ({
        ...faceSnap,
        numberOfSnaps: faceSnap.numberOfSnaps + (snapType === 'snap' ? 1 : -1)
      })),
      switchMap(updatedFaceSnap => this.http.put<FaceSnap>(`http://localhost:3000/facesnaps/${id}`, updatedFaceSnap))
    );
  }
  addFaceSnap(formValue: { title: string; description: string; imageUrl: string; location?: string }): Observable<FaceSnap> {
   // const faceSnap$ = this.getFaceSnaps();
   //  const faceSnap = new FaceSnap(
   //    formValue.title,
   //    formValue.description,
   //    formValue.imageUrl,
   //    new Date(),
   //    0
   //    // this.faceSnaps.length + 1
   //  );
   //  if (formValue.location) {
   //    faceSnap.withLocation(formValue.location);
   //  }
    return this.getFaceSnaps().pipe(
     map( faceSnapSorted => [...faceSnapSorted].sort((a,b) => b.id - a.id)[0]),
     map(previousFaceSnap => ({
       ...formValue,
       snaps: 0,
       createdAt: new Date(),
       id: previousFaceSnap.id +1
     })),
     switchMap(newFaceSnap => this.http.post<FaceSnap>('http://localhost:3000/facesnaps', newFaceSnap))
   );

    // this.faceSnaps.push(faceSnap);
  }

}
