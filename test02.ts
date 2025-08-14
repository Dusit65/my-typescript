//Variable JS(var let const) 
// let data1
// Variable TypeScript (let const)
let data1: string
let data2: number
let data3: boolean
let data4: number = 100
let data5: string[] = ["A", "B", "C"]
let data6: (string | number)[] = ["A", 1, "B", 2, "C", 3]
let data7: (number | boolean | string)[] = []
data7[0] = 111
data7[1] = 222
data7[2] = false
data7[3] = 'abc'
//Object TypeScript
let data8: { 
    fullname: string,
    age: number,
    salary: number, 
    status: boolean,
} 

data8 = {
    fullname: "Dusit",
    age: 21,
    salary: 15000,
    status: true,
}
console.log(data7[3]);


