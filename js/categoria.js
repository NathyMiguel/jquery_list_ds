const ref = db.ref("categoria");

$("#salvar").click(function () {
    let categoria = $("#categoria").val();
    let info = $("#info").val();

    if(categoria === "" || info === "") {
        alert("Preencha todos os campos!");
        return;
    }

    ref .push({categoria, info})
    
    limpar();
});

ref.on("value", dados_tabela => {
    $("#lista").empty();

    $("#lista").append(`
        <tr>
            <th>ID</th>
            <th>Categoria</th>
            <th>Informações</th>
            <th colspan="2">Opções</th>
        </tr>
    `);
    
    dados_tabela.forEach(registro => {
        let reg = registro.val();
        let id = registro.key;

        $("#lista").append(`
            <tr>
                <td>${id}</td>
                <td>${reg.categoria}</td>
                <td>${reg.info}</td>
                <td>
                    <button class="btn btn-danger btn-sm">
                        <i class="bi bi-trash"></i>
                    </button>
                </td>
                <td>
                    <button class="btn btn-warning btn-sm">
                        <i class="bi bi-pencil"></i>
                    </button>
                </td>
            </tr>
        `);
    });
});

function limpar() {
    $("#categoria").val("");
    $("#info").val("");
    $("#categoria").focus();
};