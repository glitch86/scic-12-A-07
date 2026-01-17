const palindromeChecker = (str) => {
  let reversed = "";
  for (let index = 0; index < str.length; index++) {
    reversed = str[index] + reversed;
  }

  if (reversed === str) {
    return true;
  } else {
    return false;
  }
};
