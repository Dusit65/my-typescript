///Expression Function
//Anonymous Function
const data1 = function(n1: number, n2: number){
    console.log(n1 + n2);
}

const data2 = function(n1: number, n2: number) : number {
    return n1 + n2;
}

//Arrow Function (=>)
const data3 = (n1: number, n2: number) : void => {
    console.log(n1 + n2);

}

const data4 = (n1: number, n2: number) : number => {
    return n1 + n2;
}

data1(10, 10);
console.log(data2(20, 20));
data3(10, 30);
console.log(data4(10, 40));