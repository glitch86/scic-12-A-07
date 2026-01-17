const maxNumberFinder = (nums) => {
  let max = 0;

  for (let index = 0; index < nums.length; index++) {
    const element = nums[index];

    if (max < element) {
      max = element;
    }
  }
  return max;
};
