//String Manipulation Functions
function Reverse(chaine_entree) {
  let reverse_ch = "";
  let length_ch = chaine_entree.length;
  for (var i = length_ch - 1; i >= 0; i--) {
    reverse_ch += chaine_entree[i];
    //console.log(i);
  }
  return reverse_ch;
}
console.log(Reverse("mohamed"));

//Count Characters
function Count_CH(chaine_entree) {
  return chaine_entree.length;
}
console.log(Count_CH("mohamed"));

//Capitalize Words
function capitalizeWords(str) {
  var words = str.split(" ");
  var result = "";

  for (var i = 0; i < words.length; i++) {
    var word = words[i];
    if (word.length > 0) {
      result += word[0].toUpperCase() + word.slice(1);
    }
    if (i < words.length - 1) {
      result += " ";
    }
  }

  return result;
}

console.log(capitalizeWords("hello mohamed"));

//Array Functions

//Find Maximum and Minimum

function max_min(TAB) {
  // Vérifie que le tableau n'est pas vide
  if (TAB.length === 0) {
    return "Tableau vide";
  }

  let min = 0;
  let max = 0;
  for (var i = 0; i < TAB.length; i++) {
    if (TAB[i] > max) {
      max = TAB[i];
    }
    if (TAB[i] < min) {
      min = TAB[i];
    }
  }
  return "Max : " + max + " Min : " + min;
}

console.log(max_min([12, 3, 89, -5, 23]));

//Sum of Array
function Sum_tab(TAB) {
  // Vérifie que le tableau n'est pas vide
  if (TAB.length === 0) {
    return "Tableau vide";
  }

  let res = 0;
  for (var i = 0; i < TAB.length; i++) {
    res += TAB[i];
  }
  return "Sum Tab : " + res;
}

console.log(Sum_tab([12, 3, 89, 0, 23]));

// Filter Array
function Filter_array(TAB, CH_FIND) {
  // Vérifie que le tableau n'est pas vide
  if (TAB.length === 0) {
    return "Tableau vide";
  }
  for (var i = 0; i < TAB.length; i++) {
    if (CH_FIND == TAB[i]) {
      return true;
    }
  }
  return false;
}

console.log(
  Filter_array(["spray", "elite", "exuberant", "destruction", "present"], "moh")
);

//Mathematical Functions

//Factorial
function Factorial(Nub) {
  let res = 1;
  for (var i = 1; i <= Nub; i++) {
    res *= i;
  }
  return res;
}
console.log(Factorial(2));

//Prime Number Check

function Prime_Numb(Numb) {
  if (Numb <= 1) {
    return "This number is not a Prime Number";
  }

  for (let i = 2; i <= Math.sqrt(Numb); i++) {
    if (Numb % i === 0) {
      return "This number is not a Prime Number";
    }
  }

  return "This number is a Prime Number";
}
console.log(Prime_Numb(4));

//Fibonacci Sequence

function fibonacciIterative(N) {
  if (N < 2) {
    return N;
  }
  let Numb_1 = 0;
  let Numb_2 = 1;
  for (var i = 2; i <= N; i++) {
    var Sum_ = Numb_1 + Numb_2;
    Numb_1 = Numb_2;
    Numb_2 = Sum_;
  }
  return Numb_2;
}
console.log(fibonacciIterative(20));
