function testarFinanceFlow() {
  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  const abas = planilha.getSheets();

  abas.forEach(aba => {
    console.log(`Aba encontrada: ${aba.getName()}`);
  });
}


function calcularSaldo() {

  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  const aba = planilha.getSheetByName("Lancamentos");
  const dados = aba.getDataRange().getValues();

  let receitas = 0;
  let despesas = 0;

  for (let i = 1; i < dados.length; i++) {

    const tipo = dados[i][3];
    const valor = Number(dados[i][5]);

    if (tipo === "Receita") {
      receitas += valor;
    }

    else if (tipo === "Despesa") {
      despesas += valor;
    }

  }

  const saldo = receitas - despesas;

  console.log("Receitas: R$", receitas);
  console.log("Despesas: R$", despesas);
  console.log("Saldo: R$", saldo);

  return {
    receitas: receitas,
    despesas: despesas,
    saldo: saldo
  };
}


function atualizarDashboard() {

  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  const dashboard = planilha.getSheetByName("Dashboard");

  const resultado = calcularSaldo();

  dashboard.getRange("B2").setValue(resultado.receitas);
  dashboard.getRange("B3").setValue(resultado.despesas);
  dashboard.getRange("B4").setValue(resultado.saldo);

}

function onEdit(e) {

  const aba = e.range.getSheet();

  if (aba.getName() !== "Lancamentos") return;

  const linha = e.range.getRow();

  if (linha === 1) return;

  const descricao = aba.getRange(linha, 3).getValue();
  const tipo = aba.getRange(linha, 4).getValue();
  const valor = Number(aba.getRange(linha, 6).getValue());

  if (valor <= 0 || valor === 0) {
    console.log("Valor inválido na linha " + linha);
  }

  if (tipo !== "Receita" && tipo !== "Despesa") {
    console.log("Tipo inválido na linha " + linha);
  }

  if (descricao === "") {
    console.log("Descrição não informada na linha " + linha);
  }

  atualizarDashboard();
}

function filtrarDespesas() {

  const planilha = SpreadsheetApp.getActiveSpreadsheet();
  const aba = planilha.getSheetByName("Lancamentos");

  const dados = aba.getDataRange().getValues();

  const despesas = dados.slice(1).filter((linha) => {
    return linha[3] === "Despesa" && linha[4] === "Alimentacao";

  });

  console.log(despesas);

}

