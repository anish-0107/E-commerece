import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Adminservice } from '../adminservice';
import Chart from 'chart.js/auto';
import { FormsModule } from '@angular/forms';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { Order } from '../../models/cart-order';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, DatePipe, UpperCasePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {

  private admserv = inject(Adminservice)
  private cdr = inject(ChangeDetectorRef)

  ngOnInit() {
    this.getAllSales()
    this.allorders()
    this.createSalesChart();

  }


  salesChart: any;
  targetSales: number = 100000;
  totalsales: number = 0;
  totalorders: number = 0;
  orders: Order[] = [];

  allorders() {
    this.admserv.getAllOrders().subscribe({
      next: (data: any) => {
        this.orders = data.data;
        this.cdr.detectChanges();
      }
    });
  }

  getAllSales() {
    this.admserv.getAllsalesData().subscribe({
      next: (data: any) => {
        this.totalsales = Number(data.result.totalsales);
        this.totalorders = Number(data.result.totalorders);
        console.log("data", data.result.totalsales);

        this.cdr.detectChanges()

      }
    })
  }

  createSalesChart() {

    if (this.salesChart) {
      this.salesChart.destroy();
    }

    this.salesChart = new Chart('salesChart', {
      type: 'pie',
      data: {
        labels: ['Completed', 'Remaining'],
        datasets: [{
          data: [
            this.totalsales,
            Math.max(this.targetSales - this.totalsales, 0)
          ],
          backgroundColor: [
            '#4CAF50',
            '#E0E0E0'
          ]
        }]
      },
      options: {
        responsive: true,
        plugins: {
          title: {
            display: true,
            text: `Sales Progress (${this.totalsales}/${this.targetSales})`
          }
        }
      }
    });
  }

}
