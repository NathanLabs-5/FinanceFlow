import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  FinanceService,
  ResumoFinanceiro,
  Lancamento
} from './services/finance.service';

interface Mensagem {
  autor: 'usuario' | 'assistente';
  texto: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  private financeService = inject(FinanceService);
  private cdr = inject(ChangeDetectorRef);

  mensagem = '';
  carregando = false;
  erro = '';

  mensagens: Mensagem[] = [];

  sugestoes = [
    'Consultar meu saldo',
    'Ver meus lançamentos',
    'Analisar meus gastos',
    'Registrar uma despesa'
  ];

  mostrandoFormulario = false;

  novoLancamento = {
    data: new Date().toISOString().slice(0, 10),
    descricao: '',
    tipo: 'Despesa',
    categoria: '',
    valor: 0,
    responsavel: 'Nathan',
    escopo: 'Individual',
    conta: 'Nubank',
    status: 'Pendente'
  };

  enviarMensagem(): void {
    const texto = this.mensagem.trim();

    if (!texto || this.carregando) return;

    this.mensagens.push({
      autor: 'usuario',
      texto
    });

    this.mensagem = '';

    this.processarMensagem(texto);
  }

  executarSugestao(texto: string): void {
    this.mensagem = texto;
    this.enviarMensagem();
  }

  private processarMensagem(texto: string): void {
    const consulta = texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    if (
      consulta.includes('registrar') ||
      consulta.includes('cadastrar') ||
      consulta.includes('adicionar')
    ) {
      this.mostrandoFormulario = true;

      this.responder(
        'Claro! Vamos registrar uma nova movimentação. Preencha os dados abaixo.'
      );

      return;
    }

    if (consulta.includes('saldo')) {
      this.consultarSaldo();
      return;
    }

    if (
      consulta.includes('lancamento') ||
      consulta.includes('movimentacao') ||
      consulta.includes('historico')
    ) {
      this.consultarLancamentos();
      return;
    }

    if (
      consulta.includes('categoria') ||
      consulta.includes('gasto') ||
      consulta.includes('despesa')
    ) {
      this.consultarCategorias();
      return;
    }

    this.responder(
      'Ainda não consegui identificar essa solicitação. Você pode consultar seu saldo, visualizar lançamentos, analisar gastos ou registrar uma movimentação.'
    );
  }

  private consultarSaldo(): void {
    this.carregando = true;

    this.financeService.obterResumo().subscribe({
      next: (dados: ResumoFinanceiro) => {
        this.responder(
          `Aqui está seu resumo financeiro:

Saldo efetivado: ${this.moeda(dados.saldo_efetivado)}
Saldo previsto: ${this.moeda(dados.saldo_previsto)}

Receitas totais: ${this.moeda(dados.receitas)}
Despesas totais: ${this.moeda(dados.despesas)}`
        );

        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: () => this.erroApi()
    });
  }

  private consultarLancamentos(): void {
    this.carregando = true;

    this.financeService.obterLancamentos().subscribe({
      next: (dados: Lancamento[]) => {
        if (!dados.length) {
          this.responder('Você ainda não possui lançamentos cadastrados.');
          this.carregando = false;
          this.cdr.detectChanges();
          return;
        }

        const resultado = dados
          .slice(-10)
          .reverse()
          .map(item =>
            `${item.data} — ${item.descricao}: ${this.moeda(item.valor)} (${item.status})`
          )
          .join('\n');

        this.responder(
          `Encontrei ${dados.length} movimentações. Aqui estão as mais recentes:\n\n${resultado}`
        );

        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: () => this.erroApi()
    });
  }

  private consultarCategorias(): void {
    this.carregando = true;

    this.financeService.obterCategorias().subscribe({
      next: (dados: any) => {
        const categorias = Object.entries(
          dados as Record<string, number>
        );

        if (!categorias.length) {
          this.responder('Não encontrei gastos por categoria.');
          this.carregando = false;
          this.cdr.detectChanges();
          return;
        }

        const resultado = categorias
          .map(([categoria, valor]) =>
            `${categoria}: ${this.moeda(Number(valor))}`
          )
          .join('\n');

        this.responder(
          `Veja seus gastos por categoria:\n\n${resultado}`
        );

        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: () => this.erroApi()
    });
  }

  salvarLancamento(): void {
    if (
      !this.novoLancamento.descricao.trim() ||
      !this.novoLancamento.categoria.trim() ||
      this.novoLancamento.valor <= 0
    ) {
      this.responder(
        'Preencha a descrição, categoria e um valor maior que zero.'
      );
      return;
    }

    this.carregando = true;

    this.financeService.criarLancamento(this.novoLancamento).subscribe({
      next: () => {
        this.responder(
          'Movimentação cadastrada com sucesso! Seus dados foram enviados para o FinanceFlow.'
        );

        this.mostrandoFormulario = false;

        this.novoLancamento = {
          data: new Date().toISOString().slice(0, 10),
          descricao: '',
          tipo: 'Despesa',
          categoria: '',
          valor: 0,
          responsavel: 'Nathan',
          escopo: 'Individual',
          conta: 'Nubank',
          status: 'Pendente'
        };

        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: () => this.erroApi()
    });
  }

  private responder(texto: string): void {
    this.mensagens.push({
      autor: 'assistente',
      texto
    });
  }

  private moeda(valor: number): string {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(valor);
  }

  private erroApi(): void {
    this.carregando = false;

    this.responder(
      'Não consegui acessar o serviço financeiro. Verifique se o backend está funcionando.'
    );

    this.cdr.detectChanges();
  }
}
