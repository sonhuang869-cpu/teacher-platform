'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import {
  DollarIcon,
  TrendingUpIcon,
  FilterIcon,
  DownloadIcon,
  CheckIcon,
  ClockIcon,
} from '@/icons';
import { financialSummary, transactions } from '@/data/mockData';

export default function FinancesPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  const maxEarning = Math.max(...financialSummary.earningsByMonth.map((e) => e.amount));

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Finanças</h1>
            <p className="text-gray-500">Acompanhe seus ganhos e pagamentos</p>
          </div>
          <div className="flex gap-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="input-field w-auto"
            >
              <option value="week">Esta semana</option>
              <option value="month">Este mês</option>
              <option value="quarter">Trimestre</option>
              <option value="year">Este ano</option>
            </select>
            <button className="btn-outline text-sm">
              <DownloadIcon size={18} className="mr-2" />
              Exportar
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Ganhos Totais</p>
                <p className="text-2xl font-bold text-gray-900">
                  R$ {financialSummary.totalEarnings.toLocaleString('pt-BR')}
                </p>
              </div>
              <div className="p-3 bg-primary-100 rounded-xl">
                <DollarIcon className="text-primary-500" size={24} />
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Este Mês</p>
                <p className="text-2xl font-bold text-gray-900">
                  R$ {financialSummary.monthlyEarnings.toLocaleString('pt-BR')}
                </p>
                <div className="flex items-center gap-1 mt-1">
                  <TrendingUpIcon size={16} className="text-green-500" />
                  <span className="text-sm text-green-500">+12%</span>
                </div>
              </div>
              <div className="p-3 bg-green-100 rounded-xl">
                <TrendingUpIcon className="text-green-500" size={24} />
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Pagamentos Pendentes</p>
                <p className="text-2xl font-bold text-yellow-600">
                  R$ {financialSummary.pendingPayments.toLocaleString('pt-BR')}
                </p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-xl">
                <ClockIcon className="text-yellow-600" size={24} />
              </div>
            </div>
          </div>
          <div className="card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">Recebidos</p>
                <p className="text-2xl font-bold text-green-600">
                  R$ {financialSummary.completedPayments.toLocaleString('pt-BR')}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-xl">
                <CheckIcon className="text-green-500" size={24} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Chart */}
          <div className="lg:col-span-2 card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Ganhos por Mês</h2>
              <div className="flex gap-4 text-sm">
                <span className="flex items-center gap-2">
                  <span className="w-3 h-3 bg-primary-500 rounded-full"></span>
                  Ganhos
                </span>
              </div>
            </div>
            <div className="flex items-end justify-between h-64 gap-4">
              {financialSummary.earningsByMonth.map((item, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-gradient-primary rounded-t-lg transition-all hover:opacity-80"
                    style={{
                      height: `${(item.amount / maxEarning) * 100}%`,
                      minHeight: '20px',
                    }}
                  ></div>
                  <span className="text-xs text-gray-500">{item.month}</span>
                  <span className="text-xs font-medium">R$ {item.amount.toLocaleString('pt-BR')}</span>
                </div>
              ))}
            </div>
          </div>

          {/* By Subject */}
          <div className="card">
            <h2 className="text-lg font-semibold mb-6">Por Matéria</h2>
            <div className="space-y-4">
              {financialSummary.earningsBySubject.map((item, index) => {
                const percentage = Math.round(
                  (item.amount / financialSummary.totalEarnings) * 100
                );
                return (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">{item.subject}</span>
                      <span className="text-sm text-gray-500">
                        R$ {item.amount.toLocaleString('pt-BR')}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-primary rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">{percentage}% do total</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Transactions */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Transações Recentes</h2>
            <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary-500">
              <FilterIcon size={16} />
              Filtrar
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                    Aluno
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                    Descrição
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                    Data
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                    Status
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">
                    Valor
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <span className="font-medium text-gray-900">
                        {transaction.studentName}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{transaction.description}</td>
                    <td className="py-3 px-4 text-gray-600">
                      {new Date(transaction.date).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
                          transaction.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : transaction.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                        }`}
                      >
                        {transaction.status === 'completed' && <CheckIcon size={12} />}
                        {transaction.status === 'pending' && <ClockIcon size={12} />}
                        {transaction.status === 'completed'
                          ? 'Concluído'
                          : transaction.status === 'pending'
                          ? 'Pendente'
                          : 'Falhou'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span
                        className={`font-semibold ${
                          transaction.type === 'payment' ? 'text-green-600' : 'text-red-600'
                        }`}
                      >
                        {transaction.type === 'payment' ? '+' : '-'}R${' '}
                        {transaction.amount.toLocaleString('pt-BR')}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
