



const displayData=(data)=>
{
    const display=document.getElementById('output')
    display.value+=data
}

const allClear=()=>
{
     const display=document.getElementById('output')
   display.value="" 

}
const oneClear=()=>
{
    const display=document.getElementById('output')
    display.value= display.value.slice(0,-1)


}
const showResult=()=>
{
    const display=document.getElementById('output')

    // display.value=eval(display.value)

//try catch  is used to handle run time error    ex:98* is an invalid expression


try{
    console.log('inside try block');

    display.value=eval(display.value)
}
catch(err){
     console.log('inside try block');
     display.value= ""
     display.placeholder="Invalid Expression"
     console.log(err);
     
}
finally{
    console.log('inside finally block:task completed');
}
}
