//    let a = 4;
//    switch(a){
//     case  1:
//         alert("aiperi") 
//         break               //break бул ошол жерден еле токтот
// case 2:
//     alert("kamala")
//     break
//     case 3:
//         alert("asel")
//         break;
//         default:
//             alert("муха")
//    }  

// let month = prompt("Мезгил жаз (кыш, жаз, жай, куз)");
//    switch (month) {
   
//   case "Январь, Февраль, Декабрь":
//     alert("кыш");
//     break;
//   case "жаз":
//     alert("Март, Апрель, Май");
//     break;
//   case "жай":
//     alert("Июнь, Июль, Август");
//     break;
//   case "куз":
//     alert("Сентябрь, Октябрь, Ноябрь");
//     break;
//   default:
//     alert("Мындай мезгил жок же туура эмес жаздың");
// }
//   function  show(){
//     alert("helo roza")
//   }
// //    setTimeout(show,2000)
//                                            s//setinterval убакыт
    
//     let text =setInterval(show,2000)
//      setTimeout(() =>{
//         clearInterval(text)
//      }
//      ,10000)
const timer = document.getElementById("timer");
const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const resetBtn = document.getElementById("reset");

let seconds = 0;
let interval = null;

function formatTime(sec) {
  const hrs = Math.floor(sec / 3600);
  const mins = Math.floor((sec % 3600) / 60);
  const secs = sec % 60;
  

  const formatted = 
    String(hrs).padStart(2, '0') + ':' +
    String(mins).padStart(2, '0') + ':' +
    String(secs).padStart(2, '0');
  return formatted;
}

function updateTimer() {
  seconds++;
  timer.textContent = formatTime(seconds);
}

startBtn.onclick = () => {
  if (!interval) interval = setInterval(updateTimer, 1000);
};

stopBtn.onclick = () => {
  clearInterval(interval);
  interval = null;
};

resetBtn.onclick = () => {
 clearInterval(interval);
  interval = null;
  seconds = 0;
  timer.textContent = "00:00:00";
};  

