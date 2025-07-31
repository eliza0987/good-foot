

    

  

  function getElementById ()
 let sum = function( a,b ){
     console. log(a+b);
 }

 let result = sum;
  
  result(4,7)
 sum(9, 21)


// Arrrow function
  const  setNumber = (x, y) => alert(x*y)


//   setNumber(4,9)

  function service(name, role){
  if(role == "stydent"){
    alert(" добро пожаловать" + name)
  }else if ( role =="guest"){
    alert ("сиз екзаменге кире албайсыз")  
  } else{
    alert ("тураа емес жаздыныз")
  }
}
  let name = prompt (" atynyz kim")
 let role = prompt (" Sis kimsiz? ( stydent / guest)")


  service (name, role)

 function login(){
   let age = prompt(" атынызды жазыныз");

     if( age === "admin"){
let passwort=prompt("сыр соз");

     if (   passwort ==="1234"){
       alert(" кош келдиниз");
     }  else {
       alert(" тураа емес сыр соз");
     }}
     else{
      alert(" сиз админ емесиз")
     }

 }
      

       login()   















