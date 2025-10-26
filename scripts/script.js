const listImp = document.getElementById('listimp');
const classificacao = document.getElementById('sort');

const printer = []

//Clear()
LoadData()



//Adiciona o objeto em uma Array
function pushList(impObj)
{
    printer.push(impObj)

    SaveData(impObj)
}

//Mostra uma lista com os objetos salvos na Array
function showList()         
{
    listImp.innerHTML = ''

    printer.sort((a,b) => a.pages.localeCompare(b.pages))

    for (let i = 0; i < printer.length; i++)
    {
        let createList = document.createElement("option")
        createList.text = `
        Imp da Marca: ${printer[i].brand} --
        Imp da Marca: ${printer[i].model} --
        Localização: ${printer[i].local} -- 
        IP: ${printer[i].ip} -- 
        Total de: ${printer[i].pages} páginas
        `
        listImp.appendChild(createList)
    }    
}



//Mostra uma lista com os objetos salvos na Array com ID
function allListID()
{
    let listDiv = document.getElementById("all_listID");
    let numID =0;
    listDiv.innerHTML = "";

    let initial = document.createElement("p");
    initial.textContent = " ";
    listDiv.appendChild(initial);
    
    switch (classificacao.value) 
    {
        case "0":
            impressoras.sort((a,b) => a.Modelo.localeCompare(b.Modelo))
            break;
        case "1":
            impressoras.sort((a,b) => a.Local.localeCompare(b.Local))
            break;
        case "2":
            impressoras.sort((a,b) => a.Ip.localeCompare(b.Ip))
            break;
        case "3":
            impressoras.sort((a,b) => a.Paginas.localeCompare(b.Paginas))
            break;
    }
    impressoras.forEach(impressoras => 
    {
        let p = document.createElement("p")
        numID++;
        p.textContent = `ID: ${numID} ,Marca da Impressora: ${impressoras.Modelo}, Se localiza em: ${impressoras.Local}, IP: ${impressoras.Ip}, Quantidade de Paginas: ${impressoras.Paginas}`

        listDiv.appendChild(p)
    });
    let final = document.createElement("p");
    final.textContent = " ";
    listDiv.appendChild(final);
    return numID = 0;
}

//Manipulação de paginas
function GoAddImp()
{
    window.location.href = "bilhetagem.html"
}

function GoListImp()
{
    window.location.href = "listagem.html"
}

function GoEditPagImp()
{
    window.location.href = "editarpagina.html"
}

function GoDelImp()
{
    window.location.href = "detelar.html"
}

//Salvamento e Carregamento de dados
function SaveData()
{
    //localStorage.setItem('impObj', JSON.stringify(impressoras))
    localStorage.setItem('printers', JSON.stringify(printer))
}

function LoadData()
{
    if(localStorage.getItem('printers') == null){return}
    else
    {
        const printersSaved = localStorage.getItem('printers');

        printer = JSON.parse(printersSaved);
    }

}

function Clear()
{
    const dellAll = confirm("Você deseja deletar todos os dados savos?");
    if(dellAll == true){ localStorage.clear('impObj'); localStorage.removeItem('impObj'); alert("Todos os dados foram excluídos!"); allListID();}

  
}