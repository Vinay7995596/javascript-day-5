//task 1

const taskaar1 = [10, 20]
const task1arr2 = [30, 40]

console.log(taskaar1.concat(task1arr2))


//task 2

const task2arr1 = [1, 2, 3]

const modifytask2 = [...task2arr1]

modifytask2.push(4, 5, 8)

console.log(modifytask2)


//task 3

const task3obj1 = {
    name : 'vijay',
    age : 22,
    salary : 48000
}

const task3obj2 = {
    company : 'stackly',
    city : 'tirupati',
    salary : 34000
}

const result3 = {...task3obj1, ...task3obj2}
console.log(result3) // overide of last elemnt where it same keywords..


//task 4 

function task4(...number) {
    return number.reduce((total, num) => total + num, 0)
}

console.log(task4(2, 4, 1, 6))


//task 5

function task5(a, b, ...remainaing) {
    console.log(remainaing)
}

task5(1, 2, 5, 10, 20, 23, 34)


//task 6

let task6 =  [5,10,15,20]

let [b1, b2, b3, b4] = task6

console.log(b1)


//task 7

let task7a = 10;
let task7b = 30;

[task7a, task7b] = [task7b, task7a] 
console.log(task7a);
console.log(task7b);


//task 8

const task8 = [1,[2,[3,[4]]]]

let [c1, [c2, [c3, [c4]]]] = task8

console.log(c4);



//task 9 

const task9 = {name:"John", age:25} 
const {name, age} = task9

const newtask9 = {username : name, age}

console.log(newtask9);


//task 10


const task10 = {
    city : 'Bangalore', 
}

const {city, state = 'Karnataka'} = task10;
console.log((state));


//task 11

const task11 = [1,2,3,4,5]

task11.push(6, 7)

console.log(task11);



//task 12

const task12 = task11.pop()

console.log(task12);


//task 13

task11.shift()

console.log(task11);


//task 14

task11.unshift(0, 1)

console.log((task11));



//task 15 

const task13 = [1,2,3,4,5,6]

task13.splice(2, 4)

console.log(task13);



//task 16

const task16 = [1, 10, 20, 40, 4000,5000,6000] 

console.log(task16.slice(4, 7));


//task 17

task16.splice(2, 2, 25, 50);

console.log(task16);



//task 18

const task18 = [1,[2,[3,[4]]]]

const task18new = task18.flat(Infinity)

console.log(task18new);


//task 19

const task19 = task18.flat(1)

console.log(task19);


//task 20

const task20 = [8, 12, 16, 20]

task20.splice(2, 0, 2, 4)

console.log(task20);



//task 21

const task21 = [1, 80, 90, 100, 280, 300]

const resulttask21 = task21.includes(100)

console.log(resulttask21);


//task 22

const index = task18new.indexOf(3, 2)

console.log(index);


//task 23

const task23 = [1,5,3,5,2]

const task23index = task23.lastIndexOf(5)

console.log(task23index);


//task 24

const positivenumber = task18new.every((num) => num >= 0)

console.log(positivenumber);


//task25

const task25greater = task18new.some((num) => num >= 50)

console.log(task25greater);


//task 26

const sortingarray = [10,5,100,1]

const task26sort = sortingarray.sort((a,b) => a -b)

console.log(task26sort);


//task 27

const task27sorting = sortingarray.sort((a, b) => b - a)

console.log(task27sorting);


//task 28
const task28object = [
    {name : 'vinay', salary : 40000},
    {name : 'Seenu', salary : 4000},
    {name : 'muragiah', salary : 29088},
    {name : 'vijay', salary : 34000},
    {name : 'charan', salary : 24000},
    {name : 'supriya', salary : 29000}
]

const task28 = task28object.sort((a, b) => a.salary - b.salary)

console.log(task28);


//task 29

const task29result = task27sorting.sort((a, b) => a - b).reverse()

console.log(task29result);




//task 30

const task30 = [19, 3, 89, 33, 9, 4, 2]

task30.sort()

console.log(task30);  // [19,  2, 3, 33, 4, 89, 9] bcz they can sort only first elment, so it coming sorted of these type of result


//task 31

const hofarray = [2, 43, 23, 12, 90, 43, 66]

const newarray = hofarray.forEach((element, index) => console.log(element))


// task 32

const task32 = hofarray.forEach((element, index) => { return element })

console.log(task32);  // its undefined bcz theu foreach element they not return new element, used for iteration


//task 33

const task33 =  [1,2,3]

const resuktask33 = task33.map((element) => {return element * 2})

console.log(resuktask33);


//task 34

const task34array = ['vinay', 'seenu', 'prasad', 'madhu', 'kumari']

const resulttask34 = task34array.map((elements) => { return elements.toUpperCase()})

console.log(resulttask34);



//task 35

const employee = 
    [
    {name : 'vinay', salary : 400000},
    {name : 'Seenu', salary : 40000},
    {name : 'muragiah', salary : 290880},
    {name : 'vijay', salary : 340000},
    {name : 'charan', salary : 240000},
    {name : 'supriya', salary : 290000}
]

const resulttask35 = employee.map((element) => {return element.salary})

console.log(resulttask35);



//task 36

const resulttask36 = employee.filter((element) => {return element.salary > 300000})

console.log(resulttask36);


//task 37

const resulttask37 = hofarray.filter((element) => {return element % 2 === 0})

console.log(resulttask37);


//task 38

const resulttask38 = task34array.filter((element) => { return element.length > 5})

console.log(resulttask38);


//task 39

const result39 = hofarray.find((element) => element > 50)

console.log(result39);


//task 40

const resulttask40 = employee.find((element) => element.salary > 200000)

console.log((resulttask40));


//task 41

const task41 = [10,20,30]

const resulttask41 = task41.reduce((acc, num) => num + acc)

console.log(resulttask41);


//task 42

const resulttask42 = hofarray.reduce((acc, num) => acc > num ? acc : num)

console.log(resulttask42);


//task 43

const resulttask43 = hofarray.reduce((acc, num) => acc + 1, 0)

console.log(resulttask43);



//task 44

const arr = ["a", "b", "c"];

const obj = arr.reduce((acc, val, index) => {
  acc[index] = val;
  return acc;
}, {});

console.log(obj);


//task 45


const resulttask45 = employee.reduce((acc, empsalary) =>acc + empsalary.salary, 0)

console.log(resulttask45);


//task 46

const task46 =[1,2,3]

const resulttask46 = task46.toString()

console.log(resulttask46);


//task 47

const resulttask47 = task46.join('-')
console.log(resulttask47);


//task 48


const task48 = "1, 2, 3"

const task48arr = task48.split(',')

console.log(task48arr);



//task 49


const task49arr = [23, 43, 44, [32, 543, 5, [54]]]

const task49newarr = task49arr.flat(Infinity).join(' ')

console.log(task49newarr);



//task 50

const task50arr = ["hello", "javascript", "its", 'easy']


const resulttask50 = task50arr.map((elements) => elements.toUpperCase()).join(" ");

console.log(resulttask50)



//task 51

const task51object = [
    {name : 't-Shirt', price : 239, quantity : 2},
    {name : 'shirt', price : 1900, quantity : 1},
    {name : 'camera', price : 23900, quantity : 1},
    {name : 'mobile', price : 76000, quantity : 1}
]


const resulttask51 = task51object.reduce((acc, items) => acc + items.price * items.quantity, 0)

console.log(resulttask51);


//task 52

const task52result = task51object.filter((items) => items.price < 500)

console.log(task52result);



//task 53

const task53result = task51object.filter((items) => items.quantity > 1);

console.log(task53result);  //here i filter the more than 1 quantity.



//task 54


const task54arr = [2, 4, 6, 3, 2, 56, 64, 33, 2, 4]

const resulttask54 = task54arr.filter((element, index) => task54arr.indexOf(element) === index)

console.log(resulttask54);



//task 55


const task55 = [
  { name: "vinay", salary: 2000 },
  { name: "seenu", salary: 5000 },
  { name: "vijay", salary: 8000 },
  { name: "ajay", salary: 3000 }
];


const grouped = task55.reduce((acc, emp) => {
  let key;

  if (emp.salary < 4000) {
    key = "low";
  } else if (emp.salary < 7000) {
    key = "medium";
  } else {
    key = "high";
  }

  if (!acc[key]) {
    acc[key] = [];
  }

  acc[key].push(emp);

  return acc;
}, {});

console.log(grouped);