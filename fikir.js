// spread oprator....
//let firuts = ["banana","apple","orange"];
//let foods = [...firuts];
//console.log(foods);
//rest parameters =(...rest)
//rest = bundles separate elements into arry
function openfridge(...foods){
    console.log(foods);
}
function getfood(...foods){
    return foods;
}
const food1 = "pizza";
const food2 = "hamburger";
const food3 = "hotdog";
const food4 = "sushi";
//openfridge(food1, food2, food3, food4);
const foods = getfood(food1, food1, food3, food4);
console.log(foods);