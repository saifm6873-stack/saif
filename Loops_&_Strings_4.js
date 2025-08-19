//     For Loop

// Break statement -> loop ya kisi bhi block se bahar nikalne ke liye 

// for(let i=1; i<=10 ; i++){
//    if(i>=5){
//     break;
//    }else{
//     console.log(i);
//    }
// }


//  Continue statement -> current iteration ko skip karta hai aur next per chala jata hai

// for(let i=1; i<=7;i++){
//    if(i==6){
//       continue;
//    }else{
//        console.log(i);
//    }
// }



//    While Loop


// let i=1;
// while(i<=10){
//    console.log(i);
//    i++;
// }

//  i=10;
// while(i>=1){
// if(i==4){
//    continue;
// }else{
//     console.log(i);
// }
//    i--;
// }


//  Do-While Loop

// let i=1;
// do{
//    console.log("Mohd Saif");
//    i++; 
// }while(i<=10);


//    Strings -> it is the sequence of characters 


// Types to declare a string we have three types 

//  ex--> " Saif "  'Saif'  ` Saif `(`` (backtics)in this we can use enter buttton to display in multiple lines)

//   CREATION OF A STRING

// let name1 = "Mohd Saif";
// let name2 = 'Hello World';
// let name3 = `How
//  are
// you `;
// let name4 = new String("This is new type");

// console.log(name1);
// console.log(name2);
// console.log(name3);
// console.log(name4);


//    OPERATIONS ON STRING

// let str1 = 'MOHD ';
// let str2 = 'Saif';
// let res = str1 + str2;      //      Concatination merg two or more than strings
// let backTicks = `${str1}${str2}`;  // inside backticks concatinate strings using backtics

// console.log(backTicks);

// console.log(str2.length);  // To find length of string
// console.log(str1.toLowerCase());
// console.log(str2.toUpperCase());

// SUBSTRING --> to print sub part of a string

// let name = 'MOHD_SAIF';
// console.log(name.substring(3)); // ye given value se aage sab such print karega
// console.log(name.substring(3,6)); // ye starting value se ending value -1 (ek kam) sab kuch print karega

// let str = "Hello jee \"kaise\" ho sare"; /* cannot use "" inside a string directly if we want to use \"kaise\" is tarah se kar sakte hai*/
// console.log(str);
// let result = str.split(' '); // yaha space ke base pe string seperate (split) kar di 
// console.log(result);

// let name = " Hello \\how \\are \\you";
// let name2 = " Hello 1how 1are 1you"; 
// let res = name2.split('1'); // ye sentence ko split karta hai yani use array ke indexing ke form mai convert kar deta hai
// console.log(res);
// console.log(res.join('')); // aur ye dobara string mai convert kar deta hai kisi ke bhi base per space , 1 ,2 ,3  etc
// is tarah kisi ke bhi base per hum string ko split kar sakte hai\

// let name = "Mohd Saif";
// let name1 = "   Mohd Saif   ";

// let age = 21;
// // console.log(`My name is ${name} and my age is ${age}`); // using Backticks

// //    REPLACE

// let newName = name.replace("Mohd","Assalamualikum_Mohd"); // to replce string with others
// console.log(newName);
// let a= "hello lovers";
// console.log(a.replaceAll("l","w")); // ye string ke sabhi same characters ko replace kar deta hai dusri value se

// //      SEARCH USING INDEXING

// console.log(name[0]); // access using index position
// console.log(name.charAt(1)); // dono se hi access kar sakte hai

// //     TRIM TO REMOVE EXTRA SPACE OF A STRING
// console.log(name.trim()); // extra space hatane ke liye

// //   LENGTH OF A STRING
// console.log(name.length,name1.length); // length

// // slice,substring,substr koi bhi use kar sakte ho

// let tr = name.slice(0,4);
// console.log(tr);

//  SEARCH 

// let str = "I Love JavaScript";

// console.log(str.indexOf("Love")); // string ki indexing print karta hai
// console.log(str.includes("I")); // check karta hai ki given value string mai hai ya nahi
// console.log(str.startsWith("s")); // check karta hai ki string given value se start ho rahi hai ya nahi
// console.log(str.endsWith("t")); // check karta hai ki string given value se end ho rahi hai ya nahi

