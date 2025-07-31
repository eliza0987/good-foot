 const input = document.getElementById("input")
  const sendBtn=document.getElementById("btn")
const result =document. querySelector (".result")

   function checkName(){
    alert(input.value)
     result.innerHTML= input .value
   }

    
    sendBtn.addEventListener("click",checkName)
     document.addEventListener("Keydown",function(event){
   if( event.keyCode==13)
checkName()
    
     })

     const number = document .getElementById("number")
      function handler(event){
         console.log(event);
        number.value =`key Code: ${event.KeyCode} \n  key: ${event.key}`
if(event.KeyCode == 65){
    number.style.color= "red"
}else{
    number.style.color= "blue"
}
         
      }    
      

       document.addEventListener("keydown",handler)


 let header = document.querySelector("header")
  document .addEventListener9("scroll",(even) =>{
    if (window.scrollY > 50){
        header.style.backgroundColor+"red"
         header.innerHTML = window.scrollY
    }else{
        header.style.backgroundColor
    }
  })

      