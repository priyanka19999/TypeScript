// Type Guard is a condition or check that helps TypeScript identify the actual type of a variable.

// Type Guard
class KulhadChai{
    serve(){

    return `Serving Kulhad Chai`;

}

}

class Cutting{
    serve(){

    return `Serving cutting Chai`;

}

}


function serve(chai: KulhadChai| Cutting){
    if(chai instanceof KulhadChai){
        return chai.serve()
    }

    return chai.serve();
}

console.log(serve(new KulhadChai()));
console.log(serve(new Cutting()));

// Serving Kulhad Chai
// Serving cutting Chai


/*Cutting means the class itself.

new Cutting() creates an object (instance) of the class.

instanceof checks whether an object belongs to a particular class. */



// Checks whether a property exists inside an object.

type Employee = {
    name: string;
    salary: number;
};

type Student = {
    name: string;
    course: string;
};

function details(person: Employee | Student) {

    if ("salary" in person) {
        console.log(person.salary);
    } else {
        console.log(person.course);
    }
}

details({ name: "Priya", salary: 30000 });
details({ name: "Rahul", course: "TypeScript" });




// We create our own function using the is keyword.

type User = {
    name: string;
};

type Admin = {
    name: string;
    role: string;
};

function isAdmin(user: User | Admin): user is Admin {
    return "role" in user;
}

function check(user: User | Admin) {

    if (isAdmin(user)) {
        console.log(user.role);
    } else {
        console.log(user.name);
    }
}

check({ name: "Priya" });
check({ name: "Rahul", role: "Admin" }); 
