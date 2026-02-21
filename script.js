let count =0;
const increment = document.getElementById("incr");
const decrement = document.getElementById("decr");
const counter = document.getElementById("count");
counter.textContent = 'count:0';
increment.disabled = false;
decrement.disabled = true;

function updateCount(){

counter.textContent = `count: ${count}`;
increment.disabled = count >= 10;
    decrement.disabled = count <= 0;

}


increment.addEventListener("click", () =>{
    count++;
    
    updateCount();
    
    })

decrement.addEventListener("click", () =>{
    count--;
    updateCount();
        
})