import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import { TransactionService } from '../transaction.service';

Chart.register(...registerables);  // use custom plug ins if needed

@Component({
  selector: 'app-transactions-chart',
  imports: [CurrencyPipe],
  templateUrl: './transactions-chart.component.html',
  styleUrls: ['./transactions-chart.component.scss']
})
export class TransactionsChartComponent implements AfterViewInit {
  @ViewChild('transactionsCanvas') transactionsCanvas!: ElementRef;
  @ViewChild('barCanvas') barCanvas!: ElementRef;
  @ViewChild('pieCanvas') pieCanvas!: ElementRef;

  dailyData: any[] = [];
  monthlyData: any[] = [];
  totalUsers: number = 0;
  totalRevenue: number = 0;

  constructor(readonly transactionService: TransactionService) {}

  ngAfterViewInit() {
    this.transactionService.getDailyTransactions().subscribe(data => {
      this.dailyData = data;
      this.renderLineChart();
    });
    this.transactionService.getMonthlyTransactions().subscribe(data => {
      this.monthlyData = data;
      this.renderBarChart();
      this.renderPieChart();
    });
    this.transactionService.getUsersCount().subscribe(count => {
      this.totalUsers = count;
    });
    this.transactionService.getRevenues().subscribe(rev => {
      this.totalRevenue = rev;
    });
  }

  renderLineChart() {
    const ctx = this.transactionsCanvas.nativeElement.getContext('2d');
    const labels = this.dailyData.map(d => d.date.split('T')[0]);
    const amounts = this.dailyData.map(d => d.totalAmount);
    const counts = this.dailyData.map(d => d.transactionCount);
    new Chart(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Total Amount',
            data: amounts,
            fill: true,
            borderColor: '#4bc0c0',
            backgroundColor: 'rgba(75,192,192,0.15)',
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: '#4bc0c0',
            pointBorderColor: '#fff',
            pointHoverRadius: 7,
            pointHoverBackgroundColor: '#36a2eb',
            pointHoverBorderColor: '#fff',
          },
          {
            label: 'Transaction Count',
            data: counts,
            fill: true,
            borderColor: '#ff6384',
            backgroundColor: 'rgba(255,99,132,0.12)',
            tension: 0.4,
            pointRadius: 5,
            pointBackgroundColor: '#ff6384',
            pointBorderColor: '#fff',
            pointHoverRadius: 7,
            pointHoverBackgroundColor: '#f77825',
            pointHoverBorderColor: '#fff',
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top', labels: { font: { size: 16 } } },
          tooltip: { enabled: true, callbacks: { label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y}` } },
        },
        scales: {
          x: { grid: { color: '#e0e0e0' }, title: { display: true, text: 'Date', font: { size: 16 } } },
          y: { grid: { color: '#e0e0e0' }, title: { display: true, text: 'Value', font: { size: 16 } } }
        }
      }
    });
  }

  renderBarChart() {
    const ctx = this.barCanvas.nativeElement.getContext('2d');
    const labels = this.monthlyData.map(d =>
    {
      const date = new Date(d.year, d.month -1);
      return date.toLocaleString('default', { month: 'short', year: 'numeric' });
    });
    const amounts = this.monthlyData.map(d => d.totalAmount);
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Monthly Total Amount',
            data: amounts,
            backgroundColor: labels.map((_, i) => `rgba(54,162,235,${0.7 - i*0.03})`),
            borderColor: '#2a7bb6',
            borderWidth: 2,
            borderRadius: 6,
            maxBarThickness: 40,
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top', labels: { font: { size: 16 } } },
          tooltip: { enabled: true, callbacks: { label: (ctx) => `${ctx.dataset.label}: ${ctx.parsed.y}` } },
        },
        scales: {
          x: { grid: { color: '#e0e0e0' }, title: { display: true, text: 'Month', font: { size: 16 } } },
          y: { grid: { color: '#e0e0e0' }, title: { display: true, text: 'Amount', font: { size: 16 } } }
        }
      }
    });
  }

  renderPieChart() {
    const ctx = this.pieCanvas.nativeElement.getContext('2d');
    const labels = this.monthlyData.map(d =>
    {
      const date = new Date(d.year, d.month -1);
      return date.toLocaleString('default', { month: 'short', year: 'numeric' });
    });
    const amounts = this.monthlyData.map(d => d.totalAmount);
    const colors = [
      '#ff6384', '#36a2eb', '#cc65fe', '#ffce56', '#4bc0c0', '#f77825', '#8e5ea2', '#2a7bb6', '#8e5ea2', '#f77825'
    ];
    new Chart(ctx, {
      type: 'pie',
      data: {
        labels,
        datasets: [
          {
            label: 'Total Amount',
            data: amounts,
            backgroundColor: labels.map((_, i) => colors[i % colors.length]),
            borderColor: '#fff',
            borderWidth: 2,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        aspectRatio: 1.2,
        plugins: {
          legend: { position: 'top', labels: { font: { size: 16 } } },
          tooltip: { enabled: true, callbacks: { label: (ctx) => `${ctx.label}: ${ctx.parsed}` } },
        }
      }
    });
  }

}
