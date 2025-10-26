showList();
const formPrinter = document.querySelector(".formPrinter");

class Printer {
    constructor(brand, model, local, ip, pages) {
        this.brand = brand;
        this.model = model;
        this.local = local;
        this.ip = ip;
        this.pages = pages;
    }
}

function createPrinter(brand, model, local, ip, pages)
{
    const newPrinter = new Printer(brand, model, local, ip, pages);
    if(!brand, !model, !local, !ip, !pages){ console.error("TEM ALGUM ERRO IRMÃO!!!"); return alert("ERRO NOS DADOS!");}
    //console.info("Nova impressora criada com sucesso!");
    printer.push(newPrinter); 

    SaveData(); showList();
    return alert("Nova impressora criada com sucesso!");
}

formPrinter.addEventListener('submit',function (event)
{   
    const getBrand = document.getElementById('getbrand').value;
    const getModel = document.getElementById('getmodel').value;
    const getLocal = document.getElementById('getlocal').value;
    const getIp = document.getElementById('getip').value;
    const getPages = document.getElementById('getpages').value;

    console.info("Dados coletados, criando objeto...");
    createPrinter(getBrand, getModel, getLocal, getIp, getPages);

    event.preventDefault();
    formPrinter.reset();
});