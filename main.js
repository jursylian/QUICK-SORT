function quickSortIterative(arr) {
  if (arr.length <= 1) return arr;

  const stack = [0, arr.length - 1];

  function partition(arr, left, right) {
    const pivot = arr[Math.floor((left + right) / 2)];

    while (left <= right) {
      while (arr[left] < pivot) left++;
      while (arr[right] > pivot) right--;

      if (left <= right) {
        [arr[left], arr[right]] = [arr[right], arr[left]];
        left++;
        right--;
      }
    }
    return left;
  }

  while (stack.length > 0) {
    const right = stack.pop();
    const left = stack.pop();

    const index = partition(arr, left, right);

    if (left < index - 1) {
      stack.push(left);
      stack.push(index - 1);
    }

    if (index < right) {
      stack.push(index);
      stack.push(right);
    }
  }

  return arr;
}

console.log(quickSortIterative([10, 4, 7, 1, 30, 2, 5, 9]));
console.log(quickSortIterative([5, 5, 5, 5]));
console.log(quickSortIterative([9, 8, 7, 6, 5]));
console.log(quickSortIterative([1]));
console.log(quickSortIterative([]));
