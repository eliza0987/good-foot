// let item = document .getElementById("text")

// item.textcontent = " helo roza"

//  item.textContent ="<h1> Hello Alinur </h1>"  

//  item. innerHTML="<h1> Hello alinur </h1>"  

//   item.style.color ="red"
   
//   item.style.backgroundColor = "aqua"

//   item.style. width = "260px"
//    item.style.height ="230px"
//   item.style.margin = "0 auto"

//  let btn = document.getElementById("open")

//   function active ( ) {
// alert(" hi nurasel")
// item.style.backgroundColor ="green"
// item .style.marginLeft ="0"
// item.style.borderRadius ="20PX"



   
//   } 

//  btn.onclick = active 

//  let input = document .getElementById("input")
//  let sendBtn = document. getElementById("send")
//  let result = document.getElementById("result")


//   function check( ) {
//     // alert(input .value)
//     result.innerHTML =  input.value;
  
    

//   }  

//   sendBtn.onclick = check
//    let a ="roza"

//    a = ""

//  let input = document.getElementById("input1");
// let box = document.getElementById("box");
// let btn1 = document.getElementById("send1");

btn1.onclick = function () {
  let color = input.value.toLowerCase();

  switch(color) {
    case "red":       
      box.style.left = "820px";
      box.style.top = "0px";
      box.style.backgroundColor = "red";
      break;

    case "green":      
      box.style.left = "820px";
      box.style.top = "620px";
      box.style.backgroundColor = "green";
      break;

    case "blue":     
      box.style.left = "0px";
      box.style.top = "620px";
      box.style.backgroundColor = "blue";
      break;

    case "orange":     
      box.style.left = "0px";
      box.style.top = "0px";
      box.style.backgroundColor = "orange";
      break;

    case "yellow":    
      box.style.left = "410px";
      box.style.top = "0px";
      box.style.backgroundColor = "yellow";
      break;

    case "purple":   
      box.style.left = "820px";
      box.style.top = "310px";
 box.style.backgroundColor = "purple";
      break;

    case "pink":       
      box.style.left = "410px";
      box.style.top = "620px";
      box.style.backgroundColor = "pink";
      break;

    case "brown":    
      box.style.left = "0px";
      box.style.top = "310px";
      box.style.backgroundColor = "brown";
      break;

    default:
      alert("Түс туура эмес же аны жок кылдың!");
  }
}

