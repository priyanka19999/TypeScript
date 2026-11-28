
// Union
let subs: number| string = "1M"
console.log(subs);
let apiRequestStatus: 'Pending'| 'success' | 'error' = 'Pending'
apiRequestStatus = "success"
console.log(apiRequestStatus);
let airlineSeat: 'aisle'| 'window'| 'middle' = "aisle"
airlineSeat = 'window'
console.log(apiRequestStatus); 

const orders = ['12', '20', '28', '42']
let currentorder: string | undefined;
for(let order of orders){
    if (order === "28") {
        currentorder = order
        break
    }
    currentorder = "76"
}

console.log(currentorder) //28





// Any : means a variable can accept any type of value.
// Syntax: let variableName: any = value;

let data: any = 100;
data = "Hello";
data = true;
data = 25.5;
data = [10, 20, 30]; 
console.log(data); //[ 10, 20, 30 ]


// Employee Details
let employee:any = {
    name: "ABC",
    age: 25
};

employee.salary = 30000;
employee.department = "IT";
employee.isIntern = true;
console.log(employee); /* {
  name: 'ABC',
  age: 25,
  salary: 30000,
  department: 'IT',
  isIntern: true
}*/
employee = "Employee Information";
console.log(employee); //Employee Information
employee = 5000;
console.log(employee) //5000



// Union Type allows a variable to accept two or more specified data types.

// Syntax: let variableName: type1 | type2 = value;

// The | symbol is called the union operator.


// A user can log in using either an email address or a mobile number.
function login(userId: string | number, userNo: number) {
console.log("Login ID:", userId , "Login No.",userNo);

}
login("priya@gmail.com", 9006543210); //Login ID: priya@gmail.com Login No. 9006543210
login("priya@gmail.com", 98965432100);  //Login ID: priya@gmail.com Login No. 98965432100