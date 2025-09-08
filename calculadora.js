
    function calcularIR(){
      var salario = parseFloat(document.getElementById("salariobruto").value);
      if(isNaN(salario) || salario <= 0){
        alert("Digite um salário válido");
        return;
      }
      var imposto = 0;
      var aliquota = '';
      if(salario <= 2112.00){
        imposto = 0;
        aliquota = '0%';
      }else if(salario <= 2826.65){
        imposto = (salario * 0.075) - 158.40;
        aliquota = '7.5%';
      }else if(salario <= 3751.05){
        imposto = (salario * 0.15) - 370.40;
        aliquota = '15%';
      }else if(salario <= 4664.68){
        imposto = (salario * 0.225) - 651.73;
        aliquota = '22.5%';
      }else{
        imposto = (salario * 0.275) - 884.96;
        aliquota = '27.5%';
      }
      document.getElementById("ValorIR").innerHTML = "Aliquota aplicada: "  + aliquota + '<br>' + "Valor do imposto: " + imposto.toFixed(2);
    }
    function limpar(){
      document.getElementById("salariobruto").value = '';
      document.getElementById("ValorIR").innerHTML = '';
      document.getElementById("ValorLiquido").innerHTML = '';
      document.getElementeById('salariobruto').focus();
    }