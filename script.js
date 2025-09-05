// public class Main
// {
// 	public static void main(String[] args) {
// 		for(int i=5;i>=0;i--){
//     for(int j=1;j<=i;j++){
//          System.out.print("*");
//     }
//     System.out.println(" ");
// }
// 	}
// }
// console.log("PATTERN 1-------------------------------------------------------")

/*
     *
     **
     ***
     ****
     *****
*/
// for(let i=1;i<=5;i++){
//     let str = ""
//     for(let j=1;j<=i;j++){
//         str += "*";
//     }
//     console.log(str)
// }
/*
    *****
    ****
    ***
    **
    * 
*/
// console.log("PATTERN 2-------------------------------------------------------")
// for(let i=5;i>=0;i--){
//     let str = ""
//     for(let j=1;j<=i;j++){
//         str += "*";
//     }
//     console.log(str)
// }
// console.log("PATTERN 3-------------------------------------------------------")
// /*
//          *
//         **
//        ***
//       ****

// */
// for(let i=5;i>=1;i--){
//     let str = ""
//     for(let j=1;j<=5;j++){
//        if (j>i) {
//          str += "*";
//        } else {
//          str+=" ";
//        }
//     }
//     console.log(str)
// }
// console.log("PATTERN 4-------------------------------------------------------")

// for(let i=5;i>=1;i--){
//     let str = ""
//     for(let j=1;j<=5;j++){
//        if (j>5-i) {
//          str += "*";
//        } else {
//          str+=" ";
//        }
//     }
//     console.log(str)
// }
// console.log("PATTERN 4-------------------------------------------------------")
// for(let i = 1; i<=5;i++){
//     let ans = "";
//     for(let j = 1 ; j<=i; j++){
//         ans = ans + i
//     }
//     console.log(ans)
// }
// console.log("PATTERN 4-------------------------------------------------------")

// for ( let i = 5 ; i >= 1; i--){
//     let ans = ""
//     for(let j=1; j<=i;j++){
//         ans += i
//     }
//     console.log(ans)
// }


// console.log("PATTERN 4-------------------------------------------------------")
// for(let i = 1; i<=4; i++){
//     let space  = ""
  
//     for(let sp= 4; sp>=i;sp-- ){
//         space = space + " "
//     }
//       let ans = ""
//     for(let j= 1 ;j<=i;j++){
//         ans = ans + i
//     } 
//     console.log( space + ans )
// }
// console.log("PATTERN 4-------------------------------------------------------")

// for(let i = 5 ; i>= 1;i--){
//     let space = "";
//     for(let sp= 1 ; sp<=5 - i + 1; sp++){
//         space = space + "+"
//     }
//     let ans = "";
//     for(let j=1 ; j<= i;j++ ){
//         ans = ans +  i
//     }
//     console.log( space + ans)
// }

// console.log("PATTERN 4-------------------------------------------------------")
// for(let i = 1 ; i<= 5 ; i++){
//     let ans = "";
//     let space  = "";
//     for(let sp=5; sp>=i;sp--){
//         space = space + " ";
//     }
//     for(let j= 1; j<=i*2 - 1 ; j++ ){
//         ans = ans + i 
//     }
//     console.log(space + ans)
// } 

// console.log("PATTERN 4-------------------------------------------------------")
// for(let i=5 ; i>=1;i--){
//     let space = "";
//     let ans = ""
//     for(let sp = 5; sp>=i; sp--){
//         space = space + "+"
//     }
//     for(let j = 1; j<=i*2-1 ;j++){
//         ans = ans + i
//     }

//     console.log( space + ans)
// }

// console.log("PATTERN 4-------------------------------------------------------")
// function diamondWithNum(){  
// for(let i = 1 ; i<= 5 ; i++){
//     let ans = "";
//     let space  = "";
//     for(let sp=5; sp>=i;sp--){
//         space = space + " ";
//     }
//     for(let j= 1; j<=i*2 - 1 ; j++ ){
//         ans = ans + i 
//     }
//     console.log(space + ans)
// }


// for(let i=4 ; i>=1;i--){
//     let space = "";
//     let ans = ""
//     for(let sp = 5; sp>=i; sp--){
//         space = space + " "
//     }
//     for(let j = 1; j<=i*2-1 ;j++){
//         ans = ans + i
//     }
//     console.log( space + ans)
// }
// }
// diamondWithNum()

// console.log("PATTERN 4-------------------------------------------------------")

// function Hourglass(){
// for(let i=5 ; i>=2;i--){
//     let space = "";
//     let ans = ""
//     for(let sp = 5; sp>=i; sp--){
//         space = space + " "
//     }
//     for(let j = 1; j<=i*2-1 ;j++){
//         ans = ans + i
//     }
//      console.log( space + ans)
// }        
// for(let i = 1 ; i<= 5 ; i++){
//     let ans = "";
//     let space  = "";
//     for(let sp=5; sp>=i;sp--){
//         space = space + " ";
//     }
//     for(let j= 1; j<=i*2 - 1 ; j++ ){
//         ans = ans + i 
//     }
//     console.log(space + ans)
// }
// }
// Hourglass()

// console.log("PATTERN 4-------------------------------------------------------")
// for(let i= 1; i<=5 ; i++){
//     let ans = ""
//     for(let j = 1 ; j<= i ; j++){
//         ans = ans + j
//     }
//     console.log(ans)
// }

// console.log("PATTERN 4-------------------------------------------------------")

// for(let i= 1; i<=5 ; i++){
//     let ans = ""
//     for(let j = 1 ; j<= 5 - i +1; j++){
//         ans = ans + j
//     }
//     console.log(ans)
// }

// console.log("PATTERN 4-------------------------------------------------------")

// for(let i= 1 ; i<=5;i++){
//     let space = "";
//     let ans = ""
//     for(let sp=5; sp>=i;sp--){
//         space = space + "+"
//     }
//     for(let j=1 ; j<=i; j++){
//         ans = ans + i
//     }
//     console.log(space + ans)
// }



// for(let i= 5 ; i>=1;i--){
//     let space = "";
//     let ans = ""
//     for(let sp=1; sp<=5 -i +1;sp++){
//         space = space + "+"
//     }
//     for(let j=1 ; j<=i; j++){
//         ans = ans + i
//     }
//     console.log(space + ans)
// }


// console.log("PATTERN 4-------------------------------------------------------")
// function Pattern16(){
//     let ans = ""
//     for(let i =1; i<=5;i++){
//         let ans = "";
//         for(j=1;j<=i;j++){
//             ans = ans + i
//         }
//         console.log(ans)
//     }
//     for(let i=4; i>=1; i--){
//         let ans = "";
//         for(j=1; j<=i;j++){
//             ans = ans + i
//         }
//         console.log(ans)
//     }
// }

const XHR=new XMLHttpRequest()
XHR.open("get","/*YOUR API URL HERE*/");
XHR.response="JSON";
XHR.send();
XHR.onload=()=>{console.log(XHR)} //onload makes js wait till the data comes and after that the data is displayed
console.log(XHR)