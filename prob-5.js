const duplicateRemover = (nums) => {
  let newArray = [];
  for (let index = 0; index < nums.length; index++) {
    const element = nums[index];
    if (newArray.includes(element)) {
      continue;
    } else {
      newArray.push(element);
    }
  }

  return newArray;
};
