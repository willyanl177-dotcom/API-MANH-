function enviar(){
    const dados={
        nome: document.getElementById("nome").value,
        idade: document.getElementById("idade").value,
        curso: document.getElementById("curso").value

    };

    fetch("https://script.google.com/macros/s/AKfycbx_nZObw9LpwHUIpXfdsQcxq5-StOKVJXTWnE9HT5e9SVc3rTIRTrkt4ugXLYDsm3US/exec",{
    method: "POST",
    body:JSON.stringify(dados)
    })
    .then(res=> res.text())
    .then(resposta => {
       alert("Dados enviados!");
       console.log(resposta);
});

}