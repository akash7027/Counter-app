let count = 0;

const countDisplay = document.getElementById("count");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");

function updateDisplay() {
    countDisplay.innerText = count;
    if (count>0) {
        countDisplay.style.color= "lightblue";
    }  
    else if (count<0){
        countDisplay.style.color = "darkred";
    } else {
        countDisplay.style.colur = "darkgreen";
    }
}

// increaseBtn
increaseBtn.addEventListener("click", () => {
    count++;
    updateDisplay();
})

// decreaseBtn
decreaseBtn.addEventListener("click", () => {
    count--;
    updateDisplay();
})

// resetBtn

resetBtn.addEventListener("click", () => {
    count = 0;
    updateDisplay();
})