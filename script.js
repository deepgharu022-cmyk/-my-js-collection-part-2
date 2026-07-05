// console.log(`deepak gharu`)


// let deeos=(a,b)=>{
//     console.log(a*b);
//    return  a * b ;
// }
// deeos(56,89);


// let marks = 76;
  
// if(marks === 90 || marks >90){
//     console.log(`you are topper`)
// }
  
// else if( marks === 50 || marks >50){
//     console.log(`you are just good student and average grade`)
// }
// // else{
// //     console.log(`you are average`)
// // // }

// //  const profile={
// //     name : `deepak singh`,
// //     class : 1,
// //     hobby: `guitarist`,
// //     work : `regular`
// // }
// //     console.log(profile.work)
// // const accountId = 140;
// // let accountemail= `deepgharu022@gmail.com`
// // var accountNAme=`deepak singh gharu`
// //  name = `gharu saab`

// //  console.table([accountId,accountNAme,accountemail,namemuy])

// let arr1 = [10,20,30,40,50];
// let arr2 = [60,70,80,90,100]

// //console.table({arr1,arr2})


// let name = `deepak singh gharu`
// let st = ``
// let  value = 56 ;
// let boole = true ;
// let aknowle ;
// let  num = null 

// let booles = (Boolean(st))
// console.log(booles)

// console.log(typeof (booles))
 
// //console.table({name,value,boole,aknowle,num})







// let value = 60 ;
//  let negValue = -value ;

//  console.log(`${negValue} is assigned there too`)


//  let first = `deepak singh`;
//  let second = `gharu`;

//  console.log(first+"" ,second)

// //primitive dta type
// String , Number , Boolean , null, undefined , Symbol , BigInt

// const big  = 656877877435345452452675787687987936253213n;
// console.log(big)


// //reference type(non - primitive)

// Array , Object , function 

// // const hero = [`deepak`, `boss`, `don`, `the og man`,90,78,true]
// // console.log(hero)
// // console.log(typeof hero)


// // let obj = {
// //     name: `deepak`,
// //     age: 20,
// //     place: `kotli devan village`
// // }

// // console.log(obj)
// // console.log(typeof obj)

// // let deeos=(name , age)=>{
// //     console.log(`${name} singh is my name. and ${age} years old`)
// //     return name , age ;
// // }
// // deeos(`deepak`, 20)


// //+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// //stack(primitive) 
// //if you cn understand that  stack is like when we have variables name & there values nd we put the value in the new variable name.
// //so that new varable value and name is in the stack and thats the copy of original value thats the stack of primitive data manager
// //+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// // let ytName = `gharuSaab`;

// // let anthern = ytName ;
  
// //    anthern = `harjeet singh gharu`

// // console.log(ytName)

// // console.log(anthern)




// // heap (non - primitive)
// // //in this this is about the heap data manger like other stack or array containers this is diffrent to them cause
// // //heap didnt copy the og data according to the variables the first variable original value will be solid like metal and we can transfrer the orginal 
// // //value to the new variables and the the new variables cant duplicate the og value this is in the non primitive data type like +++++   arrays ,  objects , and functions


// // let family 

// // let user1 = {
// //     name :` deepak singh gharu`,
// //     age : 20 ,
// //     student: true
// // } 

// // let user2 = {
// //     name :` deep singh gharu`,
// //     age : 17 ,
// //     student: true
// // }
// // let user3 = {
// //     name : `harjit singh gharu`,
// //     age : 40 ,
// //     student: false
// // }

// // //this is the tables value i used and kindof very useful to gether the kindof values together and shows response
// // family = ({user1 , user2 , user3})
// // console.table(family)



// //strings    ++++++++++++++++++++++++++

// // console.log(`hello`+"" ,`world`);

// // let name = `deepak`;
// // let endName= `gharu`;
 
// // console.log(`my name is ${name} ${endName}`)
// // console.log("my name is","" + name +"", endName)

// let game = String(`the red dead redemption 2`)

// // console.log(game[9])
// // console.log(game.__proto__)

// console.log(game.toLowerCase())
// console.log(game.toUpperCase())
// console.log(game.charAt(22))
// console.log(game.indexOf(`2`))

// //the slicing in the string
// const ngame = game.substring(4 , 25)
// console.log(ngame)

// const ngame2 = game.slice(-13 , -1)
// console.log(ngame2)


// // //the trim method
// // let ngame3 = game.trim()
// // console.log(ngame3)
// let num = `deepgharu022@gmail.com`
// console.log(num.replace(`gmail.com`, `yahoo.com`))
// console.log(num.includes( `gharu022`))
// console.log(num.split())
// console.log(num.italics())
// console.log(num.())
// console.log(num.lastIndexOf())
// console.log(num.startsWith(`deep:`))


//numbers +++++++++++++++++++++++++++++++
// let num = 80 ;
// //  console.log(num)

//    const advnum = new Number(100)
//  console.log(advnum)
// console.log(advnum.toString().length)
//  console.log(advnum.toFixed(2))


//  let lesi = 7.89
//  console.log(lesi.toPrecision(3))


//  let zeros = 1000000
// console.log(zeros.toLocaleString(`en-in`))

// console.log(Math);
// console.log(Math.abs(-4));
// console.log(Math.floor(15.00));
// console.log(Math.ceil(5.1));
// console.log(Math.round(9.5));
// console.log(Math.min(5,89,5,4,3,2,543,6,78,3,21,));
// console.log(Math.max(5,89,5,4,3,2,543,6,78,3,21,));


// // //the random number generator
// // let max = 100 ;
// //  let min = 50 ;
// // console.log(Math.floor(Math.random()*(max - min))+ min)

// // let mix =999999
// //  let man =100099;
// // console.log(Math.floor(Math.random()*(mix - man))+ man)


// // //the date fncitons in the js++++++++++++++++++++++++++++++++
// // // let myDate = new Date()
// // // console.log(myDate.toDateString())
// // // let myDate2 = new Date()
// // // console.log(myDate2.toString())
// // // let myDate3 = new Date()
// // // console.log(myDate3.getFullYear())
// // // console.log(myDate3.toLocaleDateString())

// // // //we can build pwn time and date of our own
// // // let createDate = new Date(2004, 11 , 30 , 6 ,9)
// // // console.log(createDate.toLocaleString())

// // //the time stamps
// // let timeStamp = Date.now()
// // console.log(Math.floor(Date.now()/1000))


// // let deet = new Date()
// //  console.log(deet.toLocaleDateString())

// //  deet.toLocaleString(`default`,{
// //     weekday:`long`,
// //     timeZoneName:`long`
// //  })
// //  console.log(deet)



// //arraysss ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

// // const arr = [ 1,2,3,4,5,6,7]
// // console.log(arr[3])
// // console.table(arr)

// // const arr2 = [`hulk`,`homelander`,`batman`,`thor`,`spider-man`]
// // console.info(arr2)
// // console.log(arr2.length)
// // arr2.pop()
// // arr2.push(`dr.strange`,`silver surfer`)
// // arr2.shift()
// // arr2.unshift(`the hulk`)

// // console.log(arr2.includes(`thor`))
// // console.log(arr2.indexOf(`hulk`))
// // console.log(arr2.(`hulk`))
// // const newArr = arr2.join()
// // console.log(newArr)
// // console.log(typeof newArr)
// // const arr2= [1,2,3,4,5,6]
// // console.log(arr2)
// // const myn1 = arr2.slice(1, 3)
// // console.log(myn1)
// // console.log(arr2)
// // const myn2 = arr2.splice(1, 3)
// // console.log(myn2)
// // console.log(arr2)

// //these Arrayare gonna merge together  (3 ways are down there)
// // let mHeroes = [`deadpool`,`woolvarine`, `iron man`]
// // let dHeroes = [`shazem`,`sperman`, `batman`]

// // // mHeroes.push(dHeroes)
// // // let allHeroes1 = mHeroes.concat(dHeroes)
// // //  let allHeroes2 = [...mHeroes , ...dHeroes]

// // console.log(allHeroes)


// // // let cNum = [1,2,3,[4,5,6],7,8,[9,0,[5,3,1]]]
// // // let myreal = cNum.flat(Infinity);

// // // console.log(myreal)


// // //this told us to is this a existed array or not
// // console.log(Array.isArray(`deepaksinghgharu`))
// // //this tell us that the from functio in the array thats down there
// // console.log(Array.from(`deepaksinghgharu`))
// // //objects array
// // console.log(Array.from({name:`deepu`}))
// // // //variables values  combines to a array
// // let n1 = 10;
// // let n2 = 20;
// // let n3 = 30;
// // let n4 = 40;
// // console.log(Array.of(n1,n2,n3,n4))


// //the objects   ++++++++++++++++++++++++++++++++++++++++++++++++++++++++
// let symb = Symbol(`&`)

// let obj1 = {
//     name:`deepu`,
//     'age' : 20,
//     [symb] : `&`,
//     place : `kotli devan`,
//     isLogged : true,
//     mail : `deepgharu@yahoo.com`
// }
// // }
//     console.table(obj1)
//     console.log(typeof obj1)
//     console.log(obj1.mail)
//     //to get age or others that combined with commas
// //     console.log(obj1[`age`]) // this is the way to get value this is another way
// //     //the value display of symbol
// //     console.log(obj1[symb])
// //     //if iwant to change the value
// //     obj1.place = `switzerland`
// //     console.log(obj1.place)
// //     //if iwnt that nobody can chnge the value one to another
   
// //     // obj1.symb = `&`
// //     //  Object.freeze(obj1)//now this has freezed the value we cant change that
// //     // console.log(obj1)

//     obj1.greeting1 = ()=>{
//         console.log(`hi there`)
//     }
//     console.log(obj1.greeting1());

//     obj1.greeting2 = ()=>{
//         console.log(`hi there ${this.name}`)
//     }
//     console.log(obj1.greeting2());


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
//the objects next parts
// // const user1 = new Object()

// // user1.userName =`deep`
// // user1.score = 60
// // user1.password = 7696722310
// // user1.isLogged = false

// // console.log(user1)

// const obj1 = {
//     firstN : `deeos`,
//     lastN   :`gharu`,
//     live    : `punjab`,
//     id :  152026 ,
//     player1 : {
//         name :`deeos`,
//         kitNo : 9
//     }
//         }
// console.log(obj1)
// console.log(obj1.player1)
// console.log(obj1.player1.name)

// // let deeos = {1:`a`,2:`b`,3:`c`,4:`d`,5:`e`}
// // let ds2 = {10:`aaa`,20:`bbb`,30:`ccc`,40:`ddd`,50:`eee`}
// // let ds3 = {1 : `deepu`,2: `gharu`,3:`motu`}
// // // console.log(deeos)
// // console.log(ds2)
// //combinig it
// //let allCombo = (deeos,ds2)
// // let allCombo = Object.assign({},deeos,ds2,ds3,{})
// // console.log(allCombo)

// // //console.table(meli)
// // let deeos = {1:`a`,2:`b`,3:`c`,4:`d`,5:`e`}
// // let ds2 = {10:`aaa`,20:`bbb`,30:`ccc`,40:`ddd`,50:`eee`}
// // let ds3 = {1 : `deepu`,2: `gharu`,3:`motu`}

// //spread operator
// // let meli = {...deeos, ...ds2 , ...ds3}
// // let meli = ds3
// // console.log(meli)

// // //getting objects keys to use it as arrays
// // console.log(Object.keys(meli))
// // console.log(Object.values(meli))
// // console.log(Object.entries(meli))
// // console.log(meli.hasOwnProperty(3))

// const cosres = {
//     name : `js`,
//     price : 199.00,
//     teacher : `deepak`
// }
// console.log(cosres)
// // let {name, price , teacher} = cosres
// // console.log(name,price,teacher)
// const navbar = ()=>{

// }