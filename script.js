// Script to require 10 email when a button is press in html interface

// Get html items 

for(let i=0; i<=10; i++){
    fetch("https://flynn.boolean.careers/exercises/api/random/mail")
        .then(response => response.json())
        .then(data => {
            // codice per far qualcosa con la risposta
            console.log(data.response);
        })
        .catch(error => {
            // code when an error occur
            console.error(error);
        });
}