function  sum(...numbers) {
  let result = 0;
  for(let number of numbers){
    result += number;
  }
  return result;
}
function  getaverage(...numbers) {
    let result = 0;
    for(let number of numbers){
      result += number;
    }
    return result/numbers.length;
  }
  const total = getaverage(75,100,85,90,50);
  console.log(total);