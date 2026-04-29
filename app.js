
// Answer1

function showData() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;

    document.getElementById("displayData").innerHTML =
        "Name: " + name +
        "<br>Email: " + email +
        "<br>Password: " + password;
}

// Answer2

function readMore() {
    document.getElementById("dots").style.display = "none";
    document.getElementById("more").style.display = "inline";
}

// Amswer3

var names = [];
var classes = [];
var ages = [];

var editIndex = -1;


function addStudent() {

    var name = document.getElementById("studentname").value;
    var studentClass = document.getElementById("studentClass").value;
    var age = document.getElementById("age").value;


    names.push(name);
    classes.push(studentClass);
    ages.push(age);


    showTable();


    document.getElementById("studentname").value = "";
    document.getElementById("studentClass").value = "";
    document.getElementById("age").value = "";

}



function showTable() {

    var table = document.getElementById("studentTable");


    table.innerHTML =
        "<tr>" +
        "<th>Name</th>" +
        "<th>Class</th>" +
        "<th>Age</th>" +
        "<th>Edit</th>" +
        "<th>Delete</th>" +
        "</tr>";



    for (var i = 0; i < names.length; i++) {

        table.innerHTML +=

            "<tr>" +

            "<td>" + names[i] + "</td>" +

            "<td>" + classes[i] + "</td>" +

            "<td>" + ages[i] + "</td>" +

            "<td><button class='editBtn spacing' onclick='editStudent(" + i + ")'>Edit</button></td>" +

            "<td><button class='deleteBtn spacing' onclick='deleteStudent(" + i + ")'>Delete</button></td>" +

            "</tr>";

    }

}



function deleteStudent(index) {

    names.splice(index, 1);
    classes.splice(index, 1);
    ages.splice(index, 1);

    showTable();

}



function editStudent(index) {

    editIndex = index;

    document.getElementById("editName").value = names[index];
    document.getElementById("editClass").value = classes[index];
    document.getElementById("editAge").value = ages[index];

    document.getElementById("editBox").style.display = "block";

}



function updateStudent() {

    names[editIndex] =
        document.getElementById("editName").value;

    classes[editIndex] =
        document.getElementById("editClass").value;

    ages[editIndex] =
        document.getElementById("editAge").value;


    showTable();

    document.getElementById("editBox").style.display = "none";

}