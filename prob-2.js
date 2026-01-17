const countVowels = (str) => {
  const vowels = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];
  let count = 0;
  for (let index = 0; index < str.length; index++) {
    const element = str[index];
    if (vowels.includes(element)) {
      count++;
    }
  }

  console.log(count);
};
