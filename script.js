function checkPalindrome() {
  let word = document.getElementById("word").value;
  let reversed = word.split("").reverse().join("");
  document.getElementById("result").innerText =
    word === reversed ? "Palindrome" : "Not a Palindrome";
}