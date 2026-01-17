const evenNumberFinder = (nums) => {
  let evenNums = [];
  for (let index = 0; index < nums.length; index++) {
    const element = nums[index];
    if (element % 2 === 0) {
      evenNums.push(element);
    } else {
      continue;
    }
  }
  return evenNums;
};
