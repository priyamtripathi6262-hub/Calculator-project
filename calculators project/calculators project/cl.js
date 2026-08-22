let input = document.getElementById("inputBox");
let buttons = document.querySelectorAll("button");

let string = "";

buttons.forEach(button => {
    button.addEventListener("click", (e) => {
        let value = e.target.innerText;

        if(value === "Ac"){
            string = "";
            input.value = "0";
        }
        else if(value === "Del"){
            string = string.slice(0, -1);
            input.value = string || "0";
        }
        else if(value === "="){
            try{
                string = eval(string).toString();
                input.value = string;
            }catch{
                input.value = "Error";
                string = "";
            }
        }
        else if(value === "÷"){
            string += "/";
            input.value = string;
        }
        else{
            string += value;
            input.value = string;
        }
    });
});
