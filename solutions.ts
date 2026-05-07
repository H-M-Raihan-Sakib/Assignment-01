//* Problem - 01
const filterEvenNumbers = (arr: number[]): number[] => {
    const array: number[] = [];
    arr.map((item) => {
        if (item % 2 == 0) {
            array.push(item);
        }
    })
    return array;
}
console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6]));

//* Problem - 02
const reverseString = (str: string): string => {
    let str1: string = "";
    for (let i = str.length - 1; i >= 0; i--) {
        str1 += str[i];
    }
    return str1;
}
console.log(reverseString("typescript"));

//* Problem - 03
type StringOrNumber = string | number;
const checkType = (input: StringOrNumber) => {
    if (typeof input === 'string') {
        return "String";
    } else {
        return "Number";
    }
}
console.log(checkType("Hello"));
console.log(checkType(43));

//* Problem - 04
type User = {
    id: number;
    name: string;
    age: number;
}
const user = {
    id: 1,
    name: "John Doe",
    age: 21
};
const getProperty = <T>(obj: T, key: keyof T) => {
    return obj[key];
}
console.log(getProperty(user, "name"));

//* Problem - 05
interface Book {
    title: string;
    author: string;
    publishedYear: number;
}
const toggleReadStatus = (obj: Book) => {
    return {
        ...obj,
        isRead: true,
    }
}
console.log(toggleReadStatus({ title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 }));

//* Problem - 06
class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}
class Student extends Person {
    grade: string;
    constructor(name: string, age: number, grade: string) {
        super(name, age);
        this.grade = grade;
    }
    getDetails() {
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
    }
}
const student = new Student("Alice", 20, "A");
console.log(student.getDetails());

//* Problem - 07
const getIntersection = (arr1: number[], arr2: number[]): number[] => {
    const arr: number[] = [];
    arr1.map((item1) => {
        arr2.map((item2) => {
            if (item1 === item2) {
                arr.push(item1);
            }
        })
    })
    return arr;
}
console.log(getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]));