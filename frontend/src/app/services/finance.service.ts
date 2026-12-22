import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API_URL = 'http://localhost:8000/financeiro';

export interface ResumoFinanceiro {
  receitas: number;
  despesas: number;
  receitas_recebidas: number;
  despesas_pagas: number;
  saldo_efetivado: number;
  saldo_previsto: number;
}

export interface Lancamento {
  id: number;
  data: string;
  descricao: string;
  tipo: string;
  categoria: string;
  valor: number;
  responsavel: string;
  escopo: string;
  conta: string;
  status: string;
}

@Injectable({
  providedIn: 'root'
})
export class FinanceService {
  private http = inject(HttpClient);

  obterResumo(): Observable<ResumoFinanceiro> {
    return this.http.get<ResumoFinanceiro>(`${API_URL}/resumo`);
  }

  obterLancamentos(): Observable<Lancamento[]> {
    return this.http.get<Lancamento[]>(`${API_URL}/lancamentos`);
  }

  obterCategorias(): Observable<any[]> {
    return this.http.get<any[]>(`${API_URL}/categorias`);
  }

  criarLancamento(lancamento: Omit<Lancamento, 'id'>): Observable<any> {
    return this.http.post(`${API_URL}/lancamentos`, lancamento);
  }
}
