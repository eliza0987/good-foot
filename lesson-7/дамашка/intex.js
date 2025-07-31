 const box = document.getElementById("box");
    let topPos = 0;
    let leftPos = 0;
    

    document.addEventListener("keydown", function(e) {
      if (e.key === "ArrowRight" && leftPos < 250) leftPos += 20;
      if (e.key === "ArrowLeft" && leftPos > 0) leftPos -= 20;
      if (e.key === "ArrowUp" && topPos > 0) topPos -= 20;
      if (e.key === "ArrowDown" && topPos < 250) topPos += 20;

      box.style.left = leftPos + "px";
      box.style.top = topPos + "px";
  

    });