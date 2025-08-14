//Class แม่แบบ/ต้นแบบ Object/instance ตัวแทนของ Class  
class Person {
    // data/property/field/attribute ตัวแปร
    fullname: string = "";
    age: number = 0;

    // constructor คอนสตรัคเตอร์
    constructor(fullname: string ) {
        console.log("Hello from Person constructor");
        this.fullname = fullname;
    }
    // medthod/function
    showInfo(): void {
        console.log(`Hello ${this.fullname}`);
        console.log(`You are ${this.age} years old`);
    }
}

let p1 = new Person("knm");
let p2 = new Person("nkm");
p1.fullname = "knm";
console.log(p2.age);
p1.showInfo();