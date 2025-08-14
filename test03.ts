//Function
//Type of function
//no para no re
function dtiFunc1() {
    console.log("Function no parameters no return");
    console.log("Hello from dtiFunc1");
    console.log("===========================");
}
dtiFunc1();

// have para no re
function dtiFunc2(data1: number, data2: number, data3: string) {
    console.log("Function have parameters no return");
    console.log(`${data1} + ${data2} = ${data1 + data2}`);
    console.log(data3);
    console.log("===========================");
}
dtiFunc2(10, 20, "Hello from dtiFunc2");

// no para has re
function dtiFunc3() {
    console.log("Function no parameters has return");
    return "WoW WoW WoW from dtiFunc3";
}

//have para has return
function dtiFunc4(n1: number, n2: number): number {
    console.log("Function have parameters has return");
    console.log('Hi from dtiFunc4');
    return n1 + n2;
}
console.log(dtiFunc3());
console.log("===========================");
let  sum : number = dtiFunc4(10, 20);
console.log(`Sum = ${sum}`);
