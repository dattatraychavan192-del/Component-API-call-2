import { Component, OnInit } from '@angular/core';
import { Iproduct } from '../model/product.interface';
import { ProductService } from '../../service/product.service';
import { log } from 'node:console';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  productData : Iproduct[] = [];
  constructor(private _products : ProductService) {} 

  ngOnInit(): void {
    this._products.fetchProduct()
    .subscribe({
      next: res =>{
        console.log(res);
        this.productData = res
      },
      error : (err)=>{
        console.log(err);
      }
    })
  }


}
