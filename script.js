VANTA.WAVES({
    el: "#home",
    color: 0x0077ff,
    waveHeight: 20,
    waveSpeed: 1
});
const canteenName = "Campus Canteen";
var foodItem = "Chicken Biryani";
let foodPrice = 150;
console.log("Canteen Name:", canteenName);
console.log("Food Item:", foodItem);
console.log("Food Price:", foodPrice);
function displayFoodDetails() {
    var quantity = 2;
    console.log("Function Scope Quantity:", quantity);
    console.log("Global Variable:", canteenName);
}
function demonstrateBlockScope() {
    if (true) {
        let discount = 50;
        const gst = 5;
        console.log("Block Discount:", discount);
        console.log("Block GST:", gst);
    }
}
function outerFunction() {
    let total = 500;
    function innerFunction() {
        console.log("Lexical Scope Total:", total);
    }
    innerFunction();
}
var app=document.getElementById('text');
var typewriter=new Typewriter(app,{
    loop:true,
    delay:75
});
typewriter
    .typeString('Welcome to Campus Canteen')
    .pauseFor(1000)
    .deleteAll()
    .start();
document.getElementById("scopeBtn").addEventListener("click", function () {
    console.log("----- VARIABLES AND SCOPE -----");
    console.log("var:", foodItem);
    console.log("let:", foodPrice);
    console.log("const:", canteenName);
    displayFoodDetails();
    demonstrateBlockScope();
    outerFunction();
    document.getElementById("scopeResult").textContent =
        "Check the browser console for all variable and scope outputs.";

});
function calculateTotal(price, quantity) {
    return price * quantity;
}
document.getElementById("declarationBtn").addEventListener("click", function () {
    let result = calculateTotal(100, 2);
    document.getElementById("declarationResult").textContent =
        "Total Price = ₹" + result;
    console.log("Function Declaration:", result);

});


// B. Function Expression
const calculateGST = function (amount) {
    return amount * 0.05;
};

document.getElementById("expressionBtn").addEventListener("click", function () {

    let result = calculateGST(500);

    document.getElementById("expressionResult").textContent =
        "GST = ₹" + result;

    console.log("Function Expression:", result);

});


// C. Arrow Function
const calculateDiscount = (amount) => {
    return amount * 0.10;
};

document.getElementById("arrowBtn").addEventListener("click", function () {

    let result = calculateDiscount(500);

    document.getElementById("arrowResult").textContent =
        "Discount = ₹" + result;

    console.log("Arrow Function:", result);

});


// D. Anonymous Function
document.getElementById("anonymousBtn").addEventListener("click", function () {

    document.getElementById("anonymousResult").textContent =
        "Anonymous Function Executed!";

    console.log("Anonymous Function Executed");

});


// E. IIFE
// Executes immediately when the script loads
(function () {

    console.log("Campus Canteen Application Initialized");

    const output = document.getElementById("iifeResult");

    if (output) {
        output.textContent = "Application Initialized Successfully!";
    }

})();

// Button to demonstrate IIFE execution message
document.getElementById("iifeBtn").addEventListener("click", function () {

    (function () {

        console.log("IIFE Executed Again!");

        document.getElementById("iifeResult").textContent =
            "IIFE Executed Successfully!";

    })();

});


// FUNCTIONS BASED ON PARAMETERS AND RETURN VALUES

// Function with parameters
function addFood(item, quantity) {
    return item + " - Quantity: " + quantity;
}

document.getElementById("parameterBtn").addEventListener("click", function () {

    let result = addFood("Biryani", 2);

    document.getElementById("functionExtraResult").textContent = result;

});

// Function without parameters
function welcome() {
    return "Welcome to Campus Canteen!";
}

document.getElementById("noParameterBtn").addEventListener("click", function () {

    document.getElementById("functionExtraResult").textContent = welcome();

});

// Function with return value
function calculateBill(price, quantity) {
    return price * quantity;
}

document.getElementById("returnBtn").addEventListener("click", function () {

    let bill = calculateBill(100, 3);

    document.getElementById("functionExtraResult").textContent =
        "Returned Bill Amount: ₹" + bill;

});
function showOrderMessage() {
    console.log("Order placed successfully");
}
document.getElementById("noReturnBtn").addEventListener("click", function () {
    showOrderMessage();
    document.getElementById("functionExtraResult").textContent =
        "Message displayed in console.";
});
const mouseCard = document.getElementById("mouseCard");
const mouseBtn = document.getElementById("mouseBtn");
const mouseResult = document.getElementById("mouseResult");
mouseBtn.addEventListener("click", function () {
    mouseResult.textContent = "Mouse Click Event Occurred!";
});
mouseBtn.addEventListener("dblclick", function () {
    mouseResult.textContent = "Double Click Event Occurred!";
});
mouseCard.addEventListener("mouseover", function () {
    mouseCard.style.backgroundColor = "#dbeafe";
});
mouseCard.addEventListener("mouseout", function () {
    mouseCard.style.backgroundColor = "white";
});
mouseBtn.addEventListener("mousedown", function () {
    console.log("Mouse Button Pressed");
});
mouseBtn.addEventListener("mouseup", function () {
    console.log("Mouse Button Released");
});
mouseCard.addEventListener("mousemove", function () {
    console.log("Mouse Moving Over Card");
});
const keyboardInput = document.getElementById("keyboardInput");
const keyboardResult = document.getElementById("keyboardResult");
keyboardInput.addEventListener("keydown", function (event) {
    keyboardResult.textContent =
        "Key Pressed: " + event.key;
    console.log("Key Down:", event.key);
});
keyboardInput.addEventListener("keyup", function (event) {
    console.log("Key Released:", event.key);
});
const testForm = document.getElementById("testForm");
const testName = document.getElementById("testName");
const testQuantity = document.getElementById("testQuantity");
const formResult = document.getElementById("formResult");
testName.addEventListener("input", function () {
    formResult.textContent =
        "Entered Name: " + testName.value;
});
testQuantity.addEventListener("change", function () {
    console.log("Quantity Changed:", testQuantity.value);
});
testName.addEventListener("focus", function () {
    testName.style.backgroundColor = "#dbeafe";
});
testName.addEventListener("blur", function () {
    testName.style.backgroundColor = "white";
});
testForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formResult.textContent =
        "Form Submitted! Welcome " + testName.value;
    console.log("Form Submitted");
});
function inlineMessage() {
    document.getElementById("triggerResult").textContent =
        "Inline Event Handling Executed!";
    console.log("Inline Event Handling");
}
document.getElementById("domBtn").onclick = function () {
    document.getElementById("triggerResult").textContent =
        "DOM Event Property Executed!";
    console.log("DOM Event Property");
};
const listenerBtn = document.getElementById("listenerBtn");
function listenerMessage() {
    document.getElementById("triggerResult").textContent =
        "Event Listener is Working!";
    console.log("addEventListener Executed");
}
listenerBtn.addEventListener("click", listenerMessage);
document.getElementById("removeBtn").addEventListener("click", function () {
    listenerBtn.removeEventListener("click", listenerMessage);
    document.getElementById("triggerResult").textContent =
        "Event Listener Removed!";
    console.log("removeEventListener Executed");
});
const actualCartBtn = document.getElementById("actualCartBtn");
actualCartBtn.addEventListener("click", function () {
    addItemToCart("Demo Sandwich", 50);
    document.getElementById("customResult").textContent =
        "Demo Sandwich added to cart!";
});
document.getElementById("autoAddBtn").addEventListener("click", function () {
    actualCartBtn.click();
    console.log("Button triggered using click()");
});
const cart = document.getElementById("cart");
cart.addEventListener("itemAdded", function () {
    document.getElementById("customResult").textContent =
        "Custom Event: Cart Updated Successfully!";
    console.log("Cart Updated using dispatchEvent()");
});
document.getElementById("dispatchBtn").addEventListener("click", function () {
    const event = new Event("itemAdded");
    cart.dispatchEvent(event);
});
document.addEventListener("orderPlaced", function (event) {
    console.log("Custom Order Event:", event.detail);
    document.getElementById("customResult").textContent =
        "Custom Order Event: " + event.detail.status +
        " | Order ID: " + event.detail.orderId;
});
document.getElementById("customEventBtn").addEventListener("click", function () {
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: 101,
            status: "Success"
        }
    });
    document.dispatchEvent(orderEvent);
});
document.getElementById("alertBtn").addEventListener("click", function () {
    alert("Welcome to Campus Canteen!");
});
document.getElementById("confirmBtn").addEventListener("click", function () {
    let result = confirm("Do you want to place your order?");
    if (result) {
        alert("Order Confirmed!");
        console.log("Order Confirmed");
    } else {
        alert("Order Cancelled!");
        console.log("Order Cancelled");
    }
});
document.getElementById("promptBtn").addEventListener("click", function () {
    let customerName = prompt("Please enter your name:");
    if (customerName !== null && customerName.trim() !== "") {
        document.getElementById("promptResult").textContent =
            "Welcome, " + customerName + "!";
        console.log("Customer Name:", customerName);
    } else if (customerName !== null) {
        document.getElementById("promptResult").textContent =
            "Please enter a valid name.";
    } else {
        document.getElementById("promptResult").textContent =
            "Name entry cancelled.";
    }
});
let cartItems = [];
const gstRate = 0.05;
const discountRate = 0.10;
function addItemToCart(name, price) {
    let existingItem = cartItems.find(function (item) {
        return item.name === name;
    });
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cartItems.push({
            name: name,
            price: price,
            quantity: 1
        });
    }
    displayCart();
    const event = new Event("itemAdded");
    document.getElementById("cart").dispatchEvent(event);
}
const addButtons = document.querySelectorAll(".add-btn");
addButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);
        addItemToCart(name, price);
    });
});
function displayCart() {
    const cartTable = document.getElementById("cartItems");
    cartTable.innerHTML = "";
    if (cartItems.length === 0) {
        cartTable.innerHTML = `
            <tr>
                <td colspan="5">Your cart is empty.</td>
            </tr>
        `;
    }
    cartItems.forEach(function (item, index) {
        let row = document.createElement("tr");
        row.innerHTML = `
            <td>${item.name}</td>
            <td>₹${item.price.toFixed(2)}</td>
            <td>
                <button class="quantity-btn"
                data-action="decrease" data-index="${index}">-</button>
                ${item.quantity}
                <button class="quantity-btn"
                data-action="increase" data-index="${index}">+</button>
            </td>
            <td>₹${(item.price * item.quantity).toFixed(2)}</td>
            <td>
                <button class="remove-btn"
                data-action="remove" data-index="${index}">
                Remove
                </button>
            </td>
        `;
        cartTable.appendChild(row);
    });
    calculateFinalBill();
}
document.getElementById("cartItems").addEventListener("click", function (event) {
    const button = event.target.closest("button");
    if (!button) {
        return;
    }
    const index = Number(button.dataset.index);
    const action = button.dataset.action;
    if (action === "increase") {
        cartItems[index].quantity++;
    }
    else if (action === "decrease") {
        cartItems[index].quantity--;
        if (cartItems[index].quantity <= 0) {
            cartItems.splice(index, 1);
        }
    }
    else if (action === "remove") {
        cartItems.splice(index, 1);
    }
    displayCart();
});
function calculateFinalBill() {
    let subtotal = 0;
    cartItems.forEach(function (item) {
        subtotal += item.price * item.quantity;
    });
    let gst = subtotal * gstRate;
    const calculateDiscount = amount => amount * discountRate;
    let discount = calculateDiscount(subtotal);
    let finalAmount = subtotal + gst - discount;
    document.getElementById("subtotal").textContent =
        subtotal.toFixed(2);
    document.getElementById("gst").textContent =
        gst.toFixed(2);
    document.getElementById("discount").textContent =
        discount.toFixed(2);
    document.getElementById("finalAmount").textContent =
        finalAmount.toFixed(2);
    return finalAmount;
}
document.getElementById("clearCartBtn").addEventListener("click", function () {
    if (cartItems.length === 0) {
        alert("Your cart is already empty!");
        return;
    }
    let result = confirm("Do you want to clear your cart?");
    if (result) {
        cartItems = [];
        displayCart();
        document.getElementById("orderResult").textContent =
            "Cart cleared successfully!";
    }
});
document.getElementById("placeOrderBtn").addEventListener("click", function () {
    if (cartItems.length === 0) {
        alert("Please add food items to your cart first!");
        return;
    }
    let confirmation = confirm("Do you want to confirm your order?");
    if (!confirmation) {
        document.getElementById("orderResult").textContent =
            "Order cancelled.";
        return;
    }
    let customerName = prompt("Please enter your name:");
    if (customerName === null || customerName.trim() === "") {
        alert("Please enter a valid customer name. Order not placed.");
        return;
    }
    let amount = calculateFinalBill();
    let orderId = Math.floor(Math.random() * 9000) + 1000;
    document.getElementById("orderResult").textContent =
        "Thank you " + customerName +
        "! Your order #" + orderId +
        " has been placed. Final Amount: ₹" + amount.toFixed(2);
    alert(
        "Order Placed Successfully!\n\n" +
        "Customer: " + customerName + "\n" +
        "Order ID: " + orderId + "\n" +
        "Final Amount: ₹" + amount.toFixed(2)
    );
    const orderEvent = new CustomEvent("orderPlaced", {
        detail: {
            orderId: orderId,
            status: "Success"
        }
    });
    document.dispatchEvent(orderEvent);
    cartItems = [];
    displayCart();
});
document.addEventListener("DOMContentLoaded", function () {
    console.log("HTML Document Loaded Successfully");
});
window.addEventListener("load", function () {
    console.log("Page and Resources Loaded");
});
window.addEventListener("resize", function () {
    console.log("Window Width:", window.innerWidth);
});
window.addEventListener("scroll", function () {
    console.log("Page Scroll Position:", window.scrollY);
});
displayCart();
console.log("Campus Canteen Application Ready!");
particlesJS("menu",{
    particles:{
        number:{
            value:80
        },
        color:{
            value:"#ffffff"
        },
        shape:{
            type:"circle"
        },
        size:{
            value:3
        },
        move:{
            enable:true,
            speed:2
        }
    }
});