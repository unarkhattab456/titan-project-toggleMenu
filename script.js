
function toggleMenu() {

    let menu = document.querySelector(".menu");

    //  menu.classList.toggle("show");

    menu.hidden = !menu.hidden;   
}

// let user1 = prompt("Please enter your first name: ");
// let user2 = prompt("Please enter your lastname: ");
// let user3 = prompt("Please enter your Roll Number: ");
// let user4 = prompt("Please enter your ClassName: ");
// alert("Successfully entered details for "+ "\n" + user1 + "\n" + user2 + "\n" + user3 + "\n" + user4)

// let user5 = "Umar";
// let age = 12;
// console.log(user5);
// console.log(age);

// let num1 = 200;
// let num2 = 162;
// let sum = num1 + num2;
// console.log(num1 + num2)


let marks = 80;
console.log("Your Marks are: " + marks);
if (marks >= 90) {
    console.log("A+ Grade");
} 
else if (marks >= 80) {
    console.log("A Grade");
}
else if (marks >= 50) {
    console.log("B Grade");
}
else {
    console.log("Fail");
}

// function black() {
//      document.body.style.backgroundColor = "#121212";
//      document.body.style.color = "white";
// }
// function white() {
//     document.body.style.backgroundColor = "white";
//     document.body.style.color = "#121212";

// }

        //   Dark Themes Button ☀️ 🌙

//        let iswhite = true;
//        function themebutton() {
//     let button = document.getElementById("theme");

//     if(iswhite == true) {
//      document.body.style.background = "#121212";
//      button.innerHTML = "🌙";
//      iswhite = false;
//     }
//     else {
//         document.body.style.background  = "white";
//         button.innerHTML = "☀️";
//         iswhite = true;
//     }
//  }

let answer = confirm("Do You Like My Website!");

if (answer == true) {
    alert("Thank For Your Feedback!")
}
else {
    alert("No Problem!");
}
console.log(answer);


let iswhite = true;
function themebutton() {
    let button = document.getElementById("theme");

    if(iswhite == true) {
        document.body.style.background = "#161515";
        button.innerHTML = "🌙";
        iswhite = false;
    }
    else {
        document.body.style.background = "white";
        button.innerHTML = "☀️";
        iswhite = true;
    }
}