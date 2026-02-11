

//DARSDA KO’RILISHI KERAK BO’LGAN MASALALAR


//Boolean1
 let A = 3
console.log(0<A)

//Boolean2
console.log(A % 2 !== 0); 

//Boolean3
let B = 3
console.log(A>2, B<=3)

//Boolean4
let C = 3
console.log(A<= B <= C)

//Boolean5
console.log(A % 2 !== 0,B % 2 !== 0)

//Boolean6
console.log(A>0, B>0, C>0)

//Boolean7
let raqam = 567
let raqam_1 = parseInt(raqam/100)
let raqam_2 = parseInt((raqam % 100) / 10)
let raqam_3 = raqam % 10
let isbot = raqam_1 !=raqam_2 && raqam_1 !=raqam_3 && raqam_2 !=raqam_3
console.log(isbot)

//Boolean8
let first = 66
let second = 88
let third = 66
let score = first ==second || first ==third || second ==third 
console.log(score)

//----------------------------------------//

//UYGA VAZIFA


//Boolean1
let a = 6
console.log(a % 2 === 0)



//Boolean2
let b = 9
console.log(a >= 0, b <-2)

//Boolean3
let c = 7
console.log(a < c, b > c)

//Boolean4
console.log(a % 2 !== 0,b % 2 !== 0)

//Boolean5
console.log(a % 2 !== 0, b % 2 !== 0)

//Boolean6
console.log(a % 2 === 0, b % 2 !== 0)

//Boolean7
console.log(a > 0, b > 0, c > 0)

//Boolean8
let s = -1
let u = 5
let n = -4
console.log(s < 0, u < 0, n < 0)

//Boolean9
let y = 7
console.log(s < 0, u < 0, n < 0, y < 0)

//Boolean10
let x = 11
console.log(x > 10) 

//Boolean11
let son = 135
console.log(son>=100 && son % 2==1)

//Boolean12
let m = -13
let z = 10
let q = 30
let natija = (m > 0 && z < 0) || (m < 0 && z > 0) ||
  (m > 0 && q < 0) || (m < 0 && q > 0) ||
  (z > 0 && q < 0) || (z < 0 && q > 0)


//Boolean13
let number = 642
let yuzlik = parseInt(number/100)
let onlik = parseInt((number % 100) / 10)
let birlik = number % 10
let result = yuzlik < onlik && onlik < birlik && yuzlik < birlik
console.log(result)

//Boolean14
let res = yuzlik < onlik && onlik < birlik && yuzlik < birlik || yuzlik > onlik && onlik > birlik && yuzlik > birlik
console.log(res)

//Boolean15
let k = 242
let yuz = parseInt(k/100)
let on = parseInt((k % 100) / 10)
let bir = k % 10
let rslt = yuz ==on && on ==bir && yuz ==bir || yuz !=on && on !=bir && yuz ==bir
console.log(rslt)



