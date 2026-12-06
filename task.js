function repeatLetters(word, count) {
  if (typeof word !== "string" || typeof count !== "number" || count < 1) {
    throw new Error("Invalid input: word must be a string and count must be >= 1");
  }

  let result = "";

  for (let i = 0; i < word.length; i++) {
    result += word[i].repeat(count);
  }

  return result;
}

console.log(repeatLetters("Hi", 3)); // "HHHiii"
console.log(repeatLetters("AB", 2)); // "AABB"
