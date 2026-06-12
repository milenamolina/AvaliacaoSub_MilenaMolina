function mostrarDados(){

    let nome = document.getElementById("ipNome").value;
    let email = document.getElementById("ipEmail").value;
    let telefone = document.getElementById("ipTelefone").value;
    let endereco = document.getElementById("Endereco").value;

    let dtNascimento = document.getElementById("ipDtNascimento").value;
    let partes = dtNascimento.split("-");
    let data = new Date(partes[0], partes[1]-1, partes[2]);
    let dataFormatada = data.toLocaleDateString("pt-BR");

    let mensagem = document.getElementById("Mensagem").value;
    let novidades = document.getElementById("ipNovidade").checked;

    let motivo = document.getElementById("slMotivo");
    let motivoSelecionado = motivo.options[motivo.selectedIndex].text;

    document.getElementById("resposta").innerText =
        "Confira seus dados antes de enviar:";

    document.getElementById("pNome").innerText = "Nome: " + nome;
    document.getElementById("pEmail").innerText = "Email: " + email;
    document.getElementById("pTelefone").innerText = "Telefone: " + telefone;
    document.getElementById("pEndereco").innerText = "Endereço: " + endereco;
    document.getElementById("pData").innerText = "Data: " + dataFormatada;
    document.getElementById("pMensagem").innerText = "Mensagem: " + mensagem;
    document.getElementById("pMotivo").innerText = "Motivo: " + motivoSelecionado;
    document.getElementById("pNovidades").innerText =
        "Novidades: " + (novidades ? "Sim" : "Não");
}
function confirmarEnvio(){
    window.location.href = "respFormulario.html";
}