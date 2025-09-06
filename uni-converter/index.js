/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

//flag all variables required
const inputEl = document.getElementById("user-input");
const cnvrtBtn = document.getElementById("cnvrt-btn");
let lenghtPara = document.getElementById("length-para");
let massPara = document.getElementById("mass-para");
let volumePara =document.getElementById("volume-para");


cnvrtBtn.addEventListener('click',function(){
    const input = parseInt(inputEl.value);
    
    let impUnits = [
        {
            lengthImp: Math.round((input/3.281)*100)/100,
            massImp: Math.round((input/2.404)*100)/100,
            volumeImp: Math.round((input/0.264)*100)/100   
            },
            {
              lengthMetric: Math.round((input*3.281)*100)/100,
              massMetric: Math.round((input*2.404)*100)/100,
              volumeMetic: Math.round((input*0.264)*100)/100  
            }
        ]
        
        renderUnits(input,impUnits);
})


function renderUnits(input,arr){
    lenghtPara.textContent =`${input} meters = ${arr[0].lengthImp} feets |
                             ${input} feets = ${arr[1].lengthMetric} meters`;
    
    massPara.textContent = `${input} kilos = ${arr[0].massImp} pounds |
                            ${input} pounds = ${arr[1].massMetric} kilos`;
                            
    volumePara.textContent =`${input} liters =${arr[0].volumeImp} gallons |
                             ${input} gallons = ${arr[1].volumeMetic} liters`
                             
}