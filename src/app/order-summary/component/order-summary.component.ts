import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../service/order.service';
import { OrderDTO } from '../model/OrderDTO';
import { NgFor, NgIf } from '@angular/common';
@Component({
  selector: 'app-order-summary',
  imports: [NgFor, NgIf],
  templateUrl: './order-summary.component.html',
  styleUrls: ['./order-summary.component.css'],
})
export class OrderSummaryComponent {
  orderSummary?: OrderDTO;
  obj: any;
  total?: any;
  showDialog: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit() {
    const data = this.route.snapshot.queryParams['data'];
    this.obj = JSON.parse(data);
    this.obj.userId = 1;
    this.orderSummary = this.obj;

    this.total = this.orderSummary.foodItemList.reduce(
      (accumulator, currentValue) => {
        return accumulator + currentValue.quantity * currentValue.price;
      },
      0
    );
  }

  saveOrder() {
  
    this.orderSummary.foodItemsList =   this.orderSummary.foodItemList; 
    delete this.orderSummary.foodItemList;
    this.orderService.saveOrder(this.orderSummary).subscribe(
      (response) => {
        this.showDialog = true;
      },
      (error) => {
        console.error('Failed to save data:', error);
      }
    );
  }
goBack() {
    this.router.navigate(['/food-catalogue', this.obj.restaurant.id]);
  }
  closeDialog() {
    this.showDialog = false;
    this.router.navigate(['/']); // Replace '/home' with the actual route for your home page
  }
}
