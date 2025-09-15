let btns = document.querySelectorAll("button");
let display = document.getElementsByName("display")[0];

btns.forEach( button =>{
    if (!button.classList.contains("equal")) {
    button.addEventListener("click", function() {
     appendValue(button);
    });
    }
});


function appendValue(btns){
    display.value += btns.value
}

let ans = document.getElementsByClassName("equal")[0];
ans.addEventListener("click", function(){
    let res = eval(display.value)
    display.value = res;
});

let allClearBtn = document.getElementsByClassName("allClear")[0];
allClearBtn.addEventListener("click", function(){
    display.value = ' ' ;
});

let delBtn = document.getElementsByClassName("delete")[0];
delBtn.addEventListener("click", function(){
    display.value =display.value.toString().slice(0, -1);
})
