function reverseNumber(){
    let num=parseInt(document.getElementById("value").value)
    const resultNe=document.getElementById("result")
    if(isNaN(num)){
        resultNe.innerText="please enter a valid number!"
        resultNe.style.color="antiquewhite"
        return;
    }
    let result=0;
    let number=0;
    while(num>0){
       number=num%10;
       result=result*10+number;
       num=Math.floor(num/10);
    
    }

    resultNe.innerText=`the reversed number is:${result}`;
    resultNe.style.color="antiquewhite"

}