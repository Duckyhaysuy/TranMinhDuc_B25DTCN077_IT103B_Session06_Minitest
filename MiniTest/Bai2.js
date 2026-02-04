let money = [100, 200, 300, 400];
for (let element of money) {
    console.log(money);
}

console.log("Vị trí từng phần tử: ");
for (let index in money) {
    console.log(index);
}

let sum = 0;
for (let i = 0; i < money.length; i++) {
    if (i % 2 === 0) {
        sum += money[i];
    }
}
console.log("Tổng các phần tử ở index chẵn:", sum);
