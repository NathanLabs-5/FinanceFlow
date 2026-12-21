// ==========================================
// FINANCEFLOW
// Sistema de controle financeiro
// ==========================================

// CONFIGURAÇÕES
const CONFIG = {
  ABA_LANCAMENTOS: "Lancamentos",
  ABA_DASHBOARD: "Dashboard",

  COLUNAS: {
    ID: 0,
    DATA: 1,
    DESCRICAO: 2,
    TIPO: 3,
    CATEGORIA: 4,
    VALOR: 5,
    RESPONSAVEL: 6,
    ESCOPO: 7,
    CONTA: 8,
    STATUS: 9
  }
};


// ==========================================
// 1. FUNÇÕES AUXILIARES
// ==========================================

function obterLancamentos() {

  const planilha = SpreadsheetApp.getActiveSpreadsheet();

  const aba = planilha.getSheetByName(CONFIG.ABA_LANCAMENTOS);

  if (!aba) {
    throw new Error("A aba Lancamentos não foi encontrada.");
  }

  const ultimaLinha = aba.getLastRow();

  if (ultimaLinha < 2) {
    return [];
  }

  return aba
    .getRange(2, 1, ultimaLinha - 1, 10)
    .getValues();

}


function converterValor(valor) {

  if (typeof valor === "number") {
    return valor;
  }

  if (valor === null || valor === undefined || valor === "") {
    return 0;
  }

  const numero = Number(
    String(valor)
      .replace("R$", "")
      .replace(/\s/g, "")
      .replace(/\./g, "")
      .replace(",", ".")
  );

  return Number.isFinite(numero) ? numero : 0;

}


function normalizarTexto(texto) {

  return String(texto || "")
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

}


// ==========================================
// 2. CÁLCULOS FINANCEIROS
// ==========================================

function calcularIndicadores() {

  const lancamentos = obterLancamentos();

  let receitas = 0;
  let despesas = 0;

  let receitasRecebidas = 0;
  let despesasPagas = 0;

  let receitasPendentes = 0;
  let despesasPendentes = 0;

  lancamentos.forEach(linha => {

    const tipo = linha[CONFIG.COLUNAS.TIPO];
    const status = linha[CONFIG.COLUNAS.STATUS];

    const valor = converterValor(
      linha[CONFIG.COLUNAS.VALOR]
    );

    if (tipo === "Receita") {

      receitas += valor;

      if (status === "Recebido") {
        receitasRecebidas += valor;
      }

      else if (status === "Pendente") {
        receitasPendentes += valor;
      }

    }

    else if (tipo === "Despesa") {

      despesas += valor;

      if (status === "Pago") {
        despesasPagas += valor;
      }

      else if (status === "Pendente") {
        despesasPendentes += valor;
      }

    }

  });


  const saldoEfetivado =
    receitasRecebidas - despesasPagas;

  const saldoPrevisto =
    receitas - despesas;


  return {

    receitas,
    despesas,

    receitasRecebidas,
    despesasPagas,

    receitasPendentes,
    despesasPendentes,

    saldoEfetivado,
    saldoPrevisto

  };

}


// ==========================================
// 3. ANÁLISE POR CATEGORIA
// ==========================================

function analisarCategorias() {

  const lancamentos = obterLancamentos();

  const categorias = {};

  lancamentos.forEach(linha => {

    const tipo = linha[CONFIG.COLUNAS.TIPO];
    const categoria = linha[CONFIG.COLUNAS.CATEGORIA];
    const status = linha[CONFIG.COLUNAS.STATUS];

    const valor = converterValor(
      linha[CONFIG.COLUNAS.VALOR]
    );

    if (tipo !== "Despesa") return;

    if (!categoria) return;

    if (!categorias[categoria]) {

      categorias[categoria] = {
        pago: 0,
        pendente: 0,
        total: 0
      };

    }

    if (status === "Pago") {
      categorias[categoria].pago += valor;
    }

    else if (status === "Pendente") {
      categorias[categoria].pendente += valor;
    }

    categorias[categoria].total += valor;

  });

  return categorias;

}


// ==========================================
// 4. ANÁLISE POR ESCOPO
// ==========================================

function analisarEscopos() {

  const lancamentos = obterLancamentos();

  const escopos = {};

  lancamentos.forEach(linha => {

    const tipo = linha[CONFIG.COLUNAS.TIPO];
    const escopo = linha[CONFIG.COLUNAS.ESCOPO];

    const valor = converterValor(
      linha[CONFIG.COLUNAS.VALOR]
    );

    if (!escopo) return;

    if (!escopos[escopo]) {

      escopos[escopo] = {
        receitas: 0,
        despesas: 0,
        saldo: 0
      };

    }

    if (tipo === "Receita") {
      escopos[escopo].receitas += valor;
    }

    else if (tipo === "Despesa") {
      escopos[escopo].despesas += valor;
    }

    escopos[escopo].saldo =
      escopos[escopo].receitas -
      escopos[escopo].despesas;

  });

  return escopos;

}


// ==========================================
// 5. ANÁLISE POR CONTA
// ==========================================

function analisarContas() {

  const lancamentos = obterLancamentos();

  const contas = {};

  lancamentos.forEach(linha => {

    const tipo = linha[CONFIG.COLUNAS.TIPO];
    const status = linha[CONFIG.COLUNAS.STATUS];

    const conta = linha[CONFIG.COLUNAS.CONTA];
    const responsavel = linha[CONFIG.COLUNAS.RESPONSAVEL];

    const valor = converterValor(
      linha[CONFIG.COLUNAS.VALOR]
    );

    if (!conta) return;

    if (!contas[conta]) {

      contas[conta] = {
        responsavel: responsavel,
        saldoAtual: 0,
        saldoPrevisto: 0
      };

    }

    // Saldo previsto considera todas as movimentações.

    if (tipo === "Receita") {
      contas[conta].saldoPrevisto += valor;
    }

    else if (tipo === "Despesa") {
      contas[conta].saldoPrevisto -= valor;
    }


    // Saldo atual considera apenas movimentações efetivadas.

    if (tipo === "Receita" && status === "Recebido") {
      contas[conta].saldoAtual += valor;
    }

    else if (tipo === "Despesa" && status === "Pago") {
      contas[conta].saldoAtual -= valor;
    }

  });

  return contas;

}


// ==========================================
// 6. FILTRAR DESPESAS
// ==========================================

function filtrarDespesas(categoria = "Alimentação") {

  const lancamentos = obterLancamentos();

  const categoriaBuscada = normalizarTexto(categoria);

  return lancamentos.filter(linha => {

    const tipo = linha[CONFIG.COLUNAS.TIPO];

    const categoriaAtual = normalizarTexto(
      linha[CONFIG.COLUNAS.CATEGORIA]
    );

    return (
      tipo === "Despesa" &&
      categoriaAtual === categoriaBuscada
    );

  });

}


// ==========================================
// 7. VALIDAÇÃO DE LANÇAMENTOS
// ==========================================

function validarLancamento(linha) {

  const erros = [];

  const descricao = linha[CONFIG.COLUNAS.DESCRICAO];
  const tipo = linha[CONFIG.COLUNAS.TIPO];
  const valorOriginal = linha[CONFIG.COLUNAS.VALOR];
  const valor = converterValor(valorOriginal);
  const status = linha[CONFIG.COLUNAS.STATUS];

  const tiposValidos = [
    "Receita",
    "Despesa"
  ];

  const statusValidos = [
    "Recebido",
    "Pago",
    "Pendente"
  ];


  if (!descricao || String(descricao).trim() === "") {
    erros.push("Descrição não informada.");
  }

  if (!tiposValidos.includes(tipo)) {
    erros.push("Tipo inválido.");
  }

  if (
    valorOriginal === "" ||
    valorOriginal === null ||
    valor <= 0
  ) {
    erros.push("Valor deve ser maior que zero.");
  }

  if (!statusValidos.includes(status)) {
    erros.push("Status inválido.");
  }

  return {
    valido: erros.length === 0,
    erros: erros
  };

}


// ==========================================
// 8. TESTAR LANÇAMENTOS
// ==========================================

function testarLancamentos() {

  const lancamentos = obterLancamentos();

  lancamentos.forEach((linha, indice) => {

    const resultado = validarLancamento(linha);

    if (!resultado.valido) {

      console.log(
        "Linha " + (indice + 2),
        resultado.erros
      );

    }

  });

  console.log("Total de lançamentos: " + lancamentos.length);

}


// ==========================================
// 9. DASHBOARD - RESUMO PARA TESTES
// ==========================================

function atualizarDashboard() {

  const indicadores = calcularIndicadores();

  const categorias = analisarCategorias();

  const escopos = analisarEscopos();

  const contas = analisarContas();


  console.log("===== FINANCEFLOW =====");

  console.log("Receitas: R$", indicadores.receitas);

  console.log("Despesas: R$", indicadores.despesas);

  console.log(
    "Receitas recebidas: R$",
    indicadores.receitasRecebidas
  );

  console.log(
    "Despesas pagas: R$",
    indicadores.despesasPagas
  );

  console.log(
    "Receitas pendentes: R$",
    indicadores.receitasPendentes
  );

  console.log(
    "Despesas pendentes: R$",
    indicadores.despesasPendentes
  );

  console.log(
    "Saldo efetivado: R$",
    indicadores.saldoEfetivado
  );

  console.log(
    "Saldo previsto: R$",
    indicadores.saldoPrevisto
  );

  console.log("Categorias:", categorias);

  console.log("Escopos:", escopos);

  console.log("Contas:", contas);

  return {
    indicadores,
    categorias,
    escopos,
    contas
  };

}


// ==========================================
// 10. AUTOMAÇÃO DE EDIÇÃO
// ==========================================

function onEdit(e) {

  if (!e || !e.range) return;

  const aba = e.range.getSheet();

  if (aba.getName() !== CONFIG.ABA_LANCAMENTOS) {
    return;
  }

  const linhaInicial = e.range.getRow();

  const linhaFinal = linhaInicial + e.range.getNumRows() - 1;

  if (linhaFinal < 2) return;


  for (
    let numeroLinha = Math.max(2, linhaInicial);
    numeroLinha <= linhaFinal;
    numeroLinha++
  ) {

    const dados = aba
      .getRange(numeroLinha, 1, 1, 10)
      .getValues()[0];

    const resultado = validarLancamento(dados);

    if (!resultado.valido) {

      console.log(
        "Problemas na linha " + numeroLinha,
        resultado.erros
      );

    }

  }

  atualizarDashboard();

}


// ==========================================
// 11. TESTE GERAL
// ==========================================

function testarFinanceFlow() {

  const planilha = SpreadsheetApp.getActiveSpreadsheet();

  planilha.getSheets().forEach(aba => {

    console.log("Aba encontrada: " + aba.getName());

  });

  testarLancamentos();

  atualizarDashboard();

}