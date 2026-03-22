function onEdit(e){
    var range = e.range;
    var sheet = range.getSheet();

    if(sheet.getName() === "copa do mundo"){ //trava de seguranca
        var cell = range;
        var valorAtual = cell.getValue();


            if(Number.isInteger(valorAtual)){ 
                cell.setBackground("red"); 
            }else if(valorAtual === ""){
                cell.setBackground("#00ff00");
                var aux = parseInt(e.oldValue); //fiz isso para depois que mudar a cor, o valor voltar como inteiro
                cell.setValue(aux);
            }

    }


}


