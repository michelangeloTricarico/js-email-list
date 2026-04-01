// Script to require 10 email when a button is press in html interface

// Get html items 
const group_list_element = document.querySelector(".list-group") //get list group where add li for each email
const gen_btn = document.querySelector(".btn-gen") //button for emails generation
const del_btn = document.querySelector(".btn-del") //button for emails delete

//Add listen for button
gen_btn.addEventListener("click",EmailQuery)
del_btn.addEventListener("click",DelateEmail)

//Functions definition to query emails and delete them from list

function EmailQuery(event){
    let email_list = [] //list initialization
    group_list_element.innerHTML="" // to remove previously elements in html tag
    for(let i=0; i<=10; i++){
    fetch("https://flynn.boolean.careers/exercises/api/random/mail")
        .then(response => response.json())
        .then(data => {
            // add email in list and page
            group_list_element.innerHTML +=`<li class="list-group-item">${data.response}</li>`
            email_list.push(data.response)
            //console.log(data.response);
        })
        .catch(error => {
            // code when an error occur
            console.error(error);
        });
    }  
}

function DelateEmail(event){
    group_list_element.innerHTML="" // to remove previously elements in html tag
}
