console.log("sdfssfsdfhgjjik");
let b;
b = "5";
const a = 6;
console.log(b, a);

if (a % 2 == 0) {
  console.log("parzysta");
} else {
  console.log("nieparzysta");
}

for (i = 1; i < 11; i++) {
  console.log(i);
}

function Fun(a = 87345872342) {
  if (a % 2 == 0) {
    console.log("parzysta");
  } else {
    console.log("nieparzysta");
  }
  console.log(a);
}
Fun();

h = document.getElementById("button");
function g() {
  prompt("Jesteś pewien?");
}
h.addEventListener("click", g);
