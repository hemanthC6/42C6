document.getElementById("heading1").innerHTML="DOM is GOOD";
let p=document.getElementById("hello");
p.innerHTML="hiiiiiiiiiiii";

function addRow() {

    let table=document.getElementById("details");
    
    let newrow=table.insertRow();
    let cell1=newrow.insertRow(O);
    let cell2=newrow.insertRow(1);
    let cell3=newrow.insertRow(2);
    
    cell1.innerHTML="105";
    cell2.innerHTML="Ganesh";
    cell3.innerHTML="IT";
}

console.log(document)