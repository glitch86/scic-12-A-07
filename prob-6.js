const getSum = (nums) => {
  let sum = 0;
  for (let index = 0; index < nums.length; index++) {
    sum += nums[index];
  }

  return sum;
};
