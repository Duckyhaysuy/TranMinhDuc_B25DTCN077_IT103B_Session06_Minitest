let names = "Quý, Nam, Lan, Hùng, Nam";
let students = names.split(", ");

console.log("Mảng students ban đầu:", students);

students.reverse().slice();
console.log("Mảng sau khi đảo ngược:", students);

if (students.includes("Lan")) {
    console.log("Tên Lan tồn tại trong mảng");
} else {
    console.log("Tên Lan không tồn tại trong mảng");
}

let newArr = ["Quý", "Nam", "Lan", "Hùng", "Nam"];
let postion = newArr.indexOf("Nam");
console.log("Vị trí đầu tiên của tên Nam trong mảng:", postion);
