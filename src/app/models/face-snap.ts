import { SnapType } from './snap-type.type';
export class FaceSnap {
 location ? : string;
 id! : string
 constructor( public title: string, public description: string, public imageUrl: string, public createdAt: Date, public numberOfSnaps: number ) {
  this.id = crypto.randomUUID().substring(0, 8);
 }
 setLocation(location: string) {
   this.location = location;
 }
 withLocation(location: string): FaceSnap {
   this.setLocation(location);
   return this;
 }
 addSnap() {
   this.numberOfSnaps++;
 }
 removeSnap() {
   this.numberOfSnaps--;
 }

 snap(snapType: SnapType) {
   if (snapType === 'snap') {
     this.addSnap();
   } else {
     this.removeSnap();
   }
 }
}
