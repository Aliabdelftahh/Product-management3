let title=document.getElementById('title');
let price=document.getElementById('price');
let taxes=document.getElementById('taxes');
let ads=document.getElementById('ads');
let discount=document.getElementById('discount');
let tottal=document.getElementById('tottal');
let count=document.getElementById('count');
let category=document.getElementById('category');
let creat=document.getElementById('creat');

console.log(title,price,taxes,ads,discount,tottal,count,category,creat)



function gettottel(){
    if(price.value !='') {
       let result=(+price.value + +taxes.value + +ads.value)- +discount.value   
       tottal.innerHTML=result;
       tottal.style.backgroundColor='green'
    }else{
        tottal.innerHTML=''
        tottal.style.backgroundColor='#a00d02'
    }
}


let datall
if(localStorage.product !=null){
    datall=JSON.parse(localStorage.product)
}else{
    datall=[];
}

creat.onclick=function(){
    let datpro={
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        tottal:tottal.innerHTML,
        count:count.value,
        category:category.value,
    }
    datall.push(datpro)
    localStorage.setItem('product',JSON.stringify(datall))

    cleardata()
    datashoe()
}



function cleardata(){
title.value='';
price.value='';
taxes.value='';
ads.value='';
discount.value='';
tottal.innerHTML='';
count.value='';
category.value='';
}


function datashoe()
{
   let table=''; 
   for(let i=0; i<datall.length;i++)  {
    table +=`
    <tr>
    <td>${i}</td>
    <td>${datall[i].title}</td>
    <td>${datall[i].price}</td>
    <td>${datall[i].taxes}</td>
    <td>${datall[i].ads}</td>
    <td>${datall[i].discount}</td>
    <td>${datall[i].tottal}</td>
    <td>${datall[i].count}</td>
    <td>${datall[i].category}</td>
    <td><button     onclick="ubdata(${i})"  id="ubdata" >ubdata</button></td>
    <td><button     onclick="deleted(${i})" id="delete">delete</button></td>
</tr>
    `
   } 


document.getElementById('tbody').innerHTML=table;

}
datashoe()


function deleted(i){
datall.splice(i,1);
localStorage.product=JSON.stringify(datall);
datashoe()
}

function ubdata(i){
 title.value = datall[i].title;
 price.value = datall[i].price;
 taxes.value = datall[i].taxes;
 ads.value = datall[i].ads;
 discount.value = datall[i].discount;



 gettottel()
}