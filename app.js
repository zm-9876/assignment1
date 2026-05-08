// Question#1
var marks1 = +prompt("Enter first subject marks:");
var marks2 = +prompt("Enter second subject marks:");

if (isNaN(marks1) || isNaN(marks2)) {
    alert("Please enter numbers only!");
} else {
    if (marks1 < 40 || marks2 < 40) {
        alert("Result: Fail");
    } else {
        var avg = (marks1 + marks2) / 2;
        var grade = "";

        if (avg >= 75) {
            grade = "Excellent";
        } else if (avg >= 60) {
            grade = "Good";
        } else if (avg >= 50) {
            grade = "Pass";
        } else {
            grade = "Fail";
        }

        alert("Average: " + avg + " Grade: " + grade);

        if (marks1 > 85 && marks2 > 85) {
            alert("Outstanding Performance");
        }
    }
}

// Question#2
var savedName = "admin";
var savedPass = "123";
var count = 0;

var userName = prompt("Enter Username:");

if (userName !== savedName) {
    alert("Incorrect Username");
} else {
    var userPass = prompt("Enter Password:");
    
    if (userPass === savedPass) {
        alert("Login Successful – Welcome Back");
    } else {
        count = count + 1;
        alert("Incorrect Password");
        
        userPass = prompt("Try again. Enter Password:");
        if (userPass !== savedPass) {
            count = count + 1;
            alert("Too many attempts");
        }
    }
}

// Question#3
var items = ["milk", "bread", "eggs"];
var prices = [100, 50, 4500];
var search = prompt("What do you want to buy?").toLowerCase();
var isFound = false;
var bill = 0;

for (var i = 0; i < items.length; i++) {
    if (search === items[i]) {
        bill = prices[i];
        isFound = true;
        
        if (bill > 4000) {
            alert("Premium Product Selected");
        }
        break;
    }
}

if (isFound === false) {
    alert("Product not available");
} else {
    if (bill > 5000) {
        bill = bill * 0.85; // 15% discount
    } else if (bill > 3000) {
        bill = bill * 0.90; // 10% discount
    }
    alert("Total Bill: " + bill);
}

// Question#4
var workHours = +prompt("How many hours did you work?");

if (isNaN(workHours) || workHours < 0 || workHours > 24) {
    alert("Invalid input!");
} else {
    if (workHours >= 8) {
        alert("Status: Full working day");
    } else if (workHours >= 4) {
        alert("Status: Partially present");
    } else {
        alert("Status: Absent");
    }

    if (workHours > 10) {
        alert("Overtime Detected");
    }
}

// Question#5
var pass = prompt("Enter a new password:");

if (pass.length < 6) {
    alert("Strength: Weak Password");
} else {
    var hasNumber = false;
    // Checking if password has any number
    for (var i = 0; i < pass.length; i++) {
        if (pass[i] >= '0' && pass[i] <= '9') {
            hasNumber = true;
            break;
        }
    }

    if (hasNumber === true) {
        alert("Strength: Strong Password");
    } else {
        alert("Strength: Medium Password");
    }

    if (pass.indexOf("123") !== -1) {
        alert("Warning: Avoid common patterns");
    }
}
// Question#6
var deposit = +prompt("Enter deposit amount:");
var balance = 50000; 

if (deposit <= 0) {
    alert("Error: Please enter a positive number.");
} else {
    balance = balance + deposit;

    if (deposit > 20000) {
        alert("Large Deposit Detected");
    }

    if (balance > 100000) {
        alert("High Account Balance");
    }

    alert("Updated Balance: " + balance);
}

// Question#7
var days = +prompt("Enter days present (out of 30):");

if (days < 0 || days > 30) {
    alert("Invalid input! Enter between 0 and 30.");
} else {
    var attendance = (days / 30) * 100;

    if (attendance >= 75) {
        alert("Status: Eligible");
    } else if (attendance >= 50) {
        alert("Status: Warning");
    } else {
        alert("Status: Not Eligible");
    }

    if (attendance === 100) {
        alert("Perfect Attendance");
    }
}

// Question#8
var brands = ["samsung", "iphone", "vivo", "oppo"];
var prices = [40000, 150000, 25000, 30000];
var choice = prompt("Enter mobile brand:").toLowerCase();
var foundBrand = false;

for (var i = 0; i < brands.length; i++) {
    if (choice === brands[i]) {
        foundBrand = true;
        var mobilePrice = prices[i];
        
        if (mobilePrice > 50000) {
            alert("High-End Device");
        } else if (mobilePrice >= 20000 && mobilePrice <= 50000) {
            alert("Mid-Range Device");
        } else {
            alert("Budget Device");
        }

        if (i === 0) {
            alert("Top Selling Brand");
        }
        break;
    }
}

if (foundBrand === false) {
    alert("Brand not available");
}

// Question#9
var userScore = 0;

var q1 = prompt("What is 5 + 5? (10 / 20)");
if (q1 === "10") { userScore = userScore + 1; }

var q2 = prompt("Is JS a language? (yes / no)");
if (q2 === "yes") { userScore = userScore + 1; }

var q3 = prompt("Is 5 greater than 2? (yes / no)");
if (q3 === "yes") { userScore = userScore + 1; }

if (userScore === 3) {
    alert("Excellent Performance");
    alert("Perfect Score");
} else if (userScore === 2) {
    alert("Good Job");
} else if (userScore === 1) {
    alert("Needs Improvement");
} else {
    alert("Try Again");
}

// Question#10
var p1 = +prompt("Price of item 1:");
var p2 = +prompt("Price of item 2:");
var p3 = +prompt("Price of item 3:");

if (p1 <= 0 || p2 <= 0 || p3 <= 0) {
    alert("Error: Prices must be greater than 0.");
} else {
    var totalAmount = p1 + p2 + p3;

    if (p1 > 2000 || p2 > 2000 || p3 > 2000) {
        alert("Expensive Item Included");
    }

    if (totalAmount > 5000) {
        totalAmount = totalAmount * 0.85; // 15% discount
    } else if (totalAmount > 3000) {
        totalAmount = totalAmount * 0.90; // 10% discount
    }

    alert("Final Bill: " + totalAmount);
}