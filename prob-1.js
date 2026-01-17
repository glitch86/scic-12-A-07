const reverseStr = (str) => {
  let reversed = "";
  for (let index = 0; index < str.length; index++) {
    reversed = str[index] + reversed;
  }

  return reversed
};

