import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, CurrencyPipe, DatePipe, registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import {
  FinanceService,
  ResumoFinanceiro,
  Lancamento
} from './services/finance.service';

registerLocaleData(localePt);

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  private financeService = inject(FinanceService);

  resumo: ResumoFinanceiro | null = null;
  lancamentos: Lancamento[] = [];

  carregando = true;
  erro = '';

  ngOnInit(): void {
    this.carregarDados();
  }

  carregarDados(): void {
    this.carregando = true;
    this.erro = '';

    this.financeService.obterResumo().subscribe({
      next: (dados) => {
        this.resumo = dados;
      },
      error: (erro) => {
        console.error('Erro ao carregar resumo:', erro);
        this.erro = 'Não foi possível carregar o resumo financeiro.';
        this.carregando = false;
      }
    });

    this.financeService.obterLancamentos().subscribe({
      next: (dados) => {
        this.lancamentos = dados;
        this.carregando = false;
      },
      error: (erro) => {
        console.error('Erro ao carregar lançamentos:', erro);
        this.erro = 'Não foi possível carregar os lançamentos.';
        this.carregando = false;
      }
    });
  }

  get lancamentosRecentes(): Lancamento[] {
    return [...this.lancamentos]
      .sort((a, b) =>
        new Date(b.data).getTime() - new Date(a.data).getTime()
      )
      .slice(0, 5);
  }
}
