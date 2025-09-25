// let ism = prompt("ismingizni kiriting");
// let familiya = prompt("familiyangizni kiriting");
// let age = prompt("yoshingizni kiriting");
// let email = prompt("emailingizni kiriting");
// let num = prompt("talefon nemeringizni kiriting");

// let user = new Object();
// user.ism = ism;
// user.familiya = familiya;
// user.age = age;
// user.email = email;
// user.num = num;

// console.log(user);
let conf = confirm("Royxatdan otishga rozimisiz?");

if (conf === true) {
    let ism = prompt("Ism kiriting");
    let familiya = prompt("Familiya kiriting");
    let age = +prompt("Yosh kiriting");
    let phone = prompt("Telefon raqam kiriting");
    let email = prompt("Email kiriting");

    let user = new Object();
    user.ism = ism;
    user.familiya = familiya;
    user.age = age;

    if (email.includes("@")) {
        user.email = email;
    } else {
        alert("Email notogri kiritildi");
    }

    if (phone.length === 9) {
        user.tell = phone;
    } else {
        alert("Raqam notogri kiritildi");
    }

    console.log(user);
} else {
    alert("Xayr bratik");
}
