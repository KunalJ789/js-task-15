let char = prompt("Enter a Vowel");
switch (char) {
  case "a":case "A":case "e":case "E":case "i":case "I":case "o":case "O": case "u":case "U":
    console.log(char, "is vowel");
    break;
    
    default:
    console.log(char, "is not vowel");
    break;
}
