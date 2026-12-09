//1. Build a login function
// Requirement: A user can log in using either an email address or a mobile number. The system also needs a login reference number.
type LoginUser =
    | {
        type: "email";
        value: string;
    }
    | {
        type: "phone";
        value: string;
    };

function login(user: LoginUser): void {

    if (user.type === "email") {
        console.log("Logging in with email:", user.value);
    }
    else {
        console.log("Logging in with phone:", user.value);
    }
}

login({
    type: "email",
    value: "priya@gmail.com"
});

login({
    type: "phone",
    value: "987654321000"
});

/**
 Logging in with email: priya@gmail.com
Logging in with phone: 987654321000
 */



//2. E-commerce order status
/*
Requirement: An order can have only four statuses:
- Pending
- Confirmed
- Shipped
- Delivered

We should not allow invalid statuses such as "Done" or "Completed".
*/

type OrderStatus =
    | "Pending"
    | "Confirmed"
    | "Shipped"
    | "Delivered";

function updateOrderStatus(status: OrderStatus): void {

    console.log("Order Status:", status);

}

updateOrderStatus("Pending");
updateOrderStatus("Shipped");
updateOrderStatus("Delivered");
// updateOrderStatus("Completed"); // TypeScript error

// Order Status: Pending
// Order Status: Shipped
// Order Status: Delivered


//3. Payment gateway
/*Requirement: A customer can pay using:
- UPI
- Card
- Cash
Each payment method has different information. */

type Payment =
    | {
        method: "UPI";
        upiId: string;
    }
    | {
        method: "Card";
        cardNumber: string;
    }
    | {
        method: "Cash";
    };

function processPayment(payment: Payment): void {

    switch (payment.method) {

        case "UPI":
            console.log("UPI Payment:", payment.upiId);
            break;

        case "Card":
            console.log("Card Payment:", payment.cardNumber);
            break;

        case "Cash":
            console.log("Cash payment selected");
            break;
    }
}

processPayment({
    method: "UPI",
    upiId: "priya@upi"
});

processPayment({
    method: "Cash"
});

/*UPI Payment: priya@upi
Cash payment selected */

// 4. API response handling

/*Requirement: When your frontend calls a backend API, the response can be:
- Loading
- Success
- Error
Let's implement it. */

type ApiResponse =
    | {
        status: "loading";
    }
    | {
        status: "success";
        data: string[];
    }
    | {
        status: "error";
        message: string;
    };

function handleResponse(response: ApiResponse): void {

    if (response.status === "loading") {
        console.log("Loading data...");
    }

    else if (response.status === "success") {
        console.log("Users:", response.data);
    }

    else {
        console.log("Error:", response.message);
    }
}

handleResponse({
    status: "loading"
});

handleResponse({
    status: "success",
    data: ["Priya", "Rahul", "Amit"]
});

handleResponse({
    status: "error",
    message: "Server not responding"
});

/*Loading data...
Users: [ 'Priya', 'Rahul', 'Amit' ]
Error: Server not responding */