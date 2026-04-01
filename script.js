for(let i=0; i<=10; i++){
    fetch("https://flynn.boolean.careers/exercises/api/random/mail")
        .then(response => response.json())
        .then(data => {
            // codice per far qualcosa con la risposta
            console.log(data.response);
        })
        .catch(error => {
            // codice da eseguire in caso di errore
            console.error(error);
        });
}