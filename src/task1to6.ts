
                                    // task 1
// rootDir ==> قيمته عبارخ عن المسار الفولدر اللى هيبدا يشوف و يغل منه المشروع بتاعى 

// outDir ==> قيمته عبارة عن مسار الملف اللى هيترفع فيما بعد او الوجهه اللى هيكون فيها المشروع بتاعى بعد ما يتحول من type script to java script 


// target ===> عبارة عن اصدار js اللى هيتم تحويل كود ts له 


// strict ===> عبارة عن تفعيل الوضع الصارم بحيث مش يسمح لاي غلطه فى الكود انها تعدى 





                                    // task 2
// // string
// let text: string = "Hello World"
// console.log(text)

// // number
// let age: number = 31
// console.log(age)


// // boolean
// let isActive: boolean = true
// console.log(isActive)


// // array
// let freinds: string[] = ["aya", "nada", "eman"]
// console.log(freinds)

// // tuple
// let role: [number, string] = [1, "Admin"]
// console.log(role)


// // enum
// enum Status { pending, approved, rejected }
// let currentStatus: Status = Status.approved
// console.log(currentStatus)


// // union type
// let id: string | number = 102
// console.log(id)


// // any
// let anything: any = "text"
// anything = 20
// console.log(anything)

// // unknown
// let data: unknown = "data"
// if (typeof data === "string") {
//     console.log(data.toUpperCase())
// }



                                    // task 3
// // 1. function to add two numbers
// function sum (x: number, y: number): number  {
//     return x + y
// }
// console.log(sum(31,23))


// // 2. function to return welcome message
// function sayWelcome(name: string): string {
//     return `welcome ${name}`
// }
// console.log(sayWelcome("yomna"))



// // 3. function using optional parameter 
// function sayHello(name: string, jobTitle?: string): string {
//     return jobTitle ? `hello ${jobTitle} / ${name}` : `Hello ${name}`
// }
// console.log(sayHello("yomna" , "Eng"))
// console.log(sayHello("yomna"))


// // 4. function using default parameter
// function multiply(x: number, y: number = 5): number {
//     return x * y
// }
// console.log(multiply(7))
// console.log(multiply(7 , 3))



                                    // task 4
// function identity<T>(value: T): T {
//     return value
// }
// console.log(identity<number>(100))
// console.log(identity<string>("hello"))
// console.log(identity<boolean>(true))


                                    // task 5
// // implicit
// let myName1 = "Mohamed"
// console.log(`implicit ${myName1}`)

// // explicit
// let myName2: string = "mona"
// console.log(`explicit ${myName2}`)



                                    // task 6
// interface User {
//     name: string;
//     email: string;
//     age: number;
//     isAdmin: boolean;
// }
// const newUser: User = {
//     name: "yomna",
//     email: "yomna@gmail.com",
//     age: 23,
//     isAdmin: false
// }

