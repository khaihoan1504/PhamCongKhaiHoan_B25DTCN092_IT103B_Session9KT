let orders = [
  "Don hang A",
  "Don hang B",
  "Don hang C",
  "Don hang D",
  "Don hang E",
];

let revenues = [1500, 2800, 1200, -500, 3200];

let orderReports = [];

let total = 0;

for (let i = 0; i < orders.length; i++) {
  orderReports.push(`${orders[i]} mang ve ${revenues[i]} USD`);
}

revenues.forEach((value) => {
  if (value > 0) {
    total += value;
  }
});

orderReports.forEach((value) => console.log(value));
console.log("Doanh thu: ", total);
