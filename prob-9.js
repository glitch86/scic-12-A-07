const findFactorials = (num) => {
  let result = 1;
  for (let index = 1; index <= num; index++) {
    result *= index;
  }
  return result;
};

