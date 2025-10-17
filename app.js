// console.log("Hello World!")
var forward = 0

function fight() {
    console.log(event.keyCode, event.key)
    var ironMan = document.getElementById("iron-man")
    // console.log(ironMan.style.left)

    if (event.keyCode == 68 || event.keyCode == 39 && forward < 1000) {
        forward = forward + 30
        ironMan.src = "https://github.com/HasanCoder66/SMIT-BATCH--17/blob/main/JavaScript/JavaScript-Animation/assets/iron-gem.gif?raw=true"
        ironMan.style.left = forward + "px"
       
    }
    if (event.keyCode == 65 || event.keyCode == 37 && forward > 0) {
        forward = forward - 30
        ironMan.src = "https://github.com/HasanCoder66/SMIT-BATCH--17/blob/main/JavaScript/JavaScript-Animation/assets/iron-gem.gif?raw=true"
        ironMan.style.left = forward + "px"
        
    }
      if (event.keyCode == 87 || event.keyCode == 38 && forward < 1000) {
        forward = forward + 30
        ironMan.src = "https://github.com/HasanCoder66/SMIT-BATCH--17/blob/main/JavaScript/JavaScript-Animation/assets/iron-gem.gif?raw=true"
        ironMan.style.bottom = forward + "px"
        
    }
 if (event.keyCode == 83 || event.keyCode == 40 && forward > 0) {
        forward = forward - 30
        ironMan.src = "https://github.com/HasanCoder66/SMIT-BATCH--17/blob/main/JavaScript/JavaScript-Animation/assets/iron-gem.gif?raw=true"
        ironMan.style.bottom = forward + "px"
        
    }

    if (event.keyCode == 32) {
        ironMan.src = "https://github.com/HasanCoder66/SMIT-BATCH--17/blob/main/JavaScript/JavaScript-Animation/assets/iron-gem.gif?raw=true"
        ironMan.style.width = "400px"
        ironMan.style.height = "400px"
    }
}

window.onkeyup = fight