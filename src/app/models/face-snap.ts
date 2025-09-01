import { SnapType } from './snap-type.type';
export class FaceSnap {
 location ? : string;
 id! : number
 constructor( public title: string, public description: string, public imageUrl: string, public createdAt: Date, public numberOfSnaps: number ) {
  // this.id = crypto.randomUUID().substring(0, 8);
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
  static fromJson(obj: any): FaceSnap {
    // Gère les différents noms de propriétés et les valeurs nulles
    const createdAtRaw = obj.createdAt || obj.createdDate;
    let createdAt: Date;
    if (!createdAtRaw || createdAtRaw === 'new Date()') {
      createdAt = new Date();
    } else {
      createdAt = new Date(createdAtRaw);
    }
    const numberOfSnaps = obj.numberOfSnaps ?? obj.snaps ?? 0;
    const snap = new FaceSnap(
      obj.title,
      obj.description,
      obj.imageUrl,
      createdAt,
      numberOfSnaps
    );
    snap.id = obj.id?.toString?.() ?? '';
    if (obj.location) snap.location = obj.location;
    return snap;
  }
}
