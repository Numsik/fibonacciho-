1. První volání mergeSort([5, 3, 8, 1]):
javascript// array = [5, 3, 8, 1]
if (array.length <= 1) return array;  // 4 > 1, pokračuje

let middle = Math.floor(4 / 2);  // middle = 2
let left = array.slice(0, 2);    // left = [5, 3]
let right = array.slice(2);      // right = [8, 1]
Výsledek první rozdělení:
javascriptleft = [5, 3]      // slice(0, 2) vezme indexy 0 a 1
right = [8, 1]     // slice(2) vezme od indexu 2 až do konce
2. Rekurzivní volání mergeSort([5, 3]):
javascript// array = [5, 3]
if (array.length <= 1) return array;  // 2 > 1, pokračuje

let middle = Math.floor(2 / 2);  // middle = 1
let left = array.slice(0, 1);    // left = [5]
let right = array.slice(1);      // right = [3]

left = mergeSort([5]);   // vrátí [5] (length = 1)
right = mergeSort([3]);  // vrátí [3] (length = 1)
Sloučení [5] + [3]:
javascriptleft = [5], right = [3], result = []

1. iterace:
if (5 <= 3)  // false
else {
    result.push(right.shift())  // odebere 3 z right
}
// result = [3]
// left = [5]     // nezměněno!
// right = []     // prázdné!

Konec while (right je prázdné)
return result.concat(left, right)
// [3].concat([5], []) = [3, 5]
3. Rekurzivní volání mergeSort([8, 1]):
javascript// array = [8, 1]
if (array.length <= 1) return array;  // 2 > 1, pokračuje

let middle = Math.floor(2 / 2);  // middle = 1
let left = array.slice(0, 1);    // left = [8]
let right = array.slice(1);      // right = [1]

left = mergeSort([8]);   // vrátí [8] (length = 1)
right = mergeSort([1]);  // vrátí [1] (length = 1)
Sloučení [8] + [1]:
javascriptleft = [8], right = [1], result = []

1. iterace:
if (8 <= 1)  // false
else {
    result.push(right.shift())  // odebere 1 z right
}
// result = [1]
// left = [8]     // nezměněno!
// right = []     // prázdné!

Konec while (right je prázdné)
return result.concat(left, right)
// [1].concat([8], []) = [1, 8]
4. Zpět v původním volání - finální sloučení [3, 5] + [1, 8]:
javascriptleft = [3, 5], right = [1, 8], result = []
1. iterace:
javascriptif (3 <= 1)  // false
else {
    result.push(right.shift())  // odebere 1 z right
}
// result = [1]
// left = [3, 5]    // nezměněno!
// right = [8]      // 1 je pryč!
2. iterace:
javascriptif (3 <= 8)  // true
{
    result.push(left.shift())  // odebere 3 z left
}
// result = [1, 3]
// left = [5]       // 3 je pryč!
// right = [8]      // nezměněno!
3. iterace:
javascriptif (5 <= 8)  // true
{
    result.push(left.shift())  // odebere 5 z left
}
// result = [1, 3, 5]
// left = []        // prázdné!
// right = [8]      // nezměněno!
Konec while smyčky (protože left je prázdné)
Nakonec:
javascriptreturn result.concat(left, right)
// [1, 3, 5].concat([], [8])
// = [1, 3, 5, 8]  ← PERFEKTNĚ SEŘAZENO!
Výsledek: [5, 3, 8, 1] → [1, 3, 5, 8]
Vidíš, jak slice() systematicky rozděluje pole na menší části až do jednotlivých prvků!
