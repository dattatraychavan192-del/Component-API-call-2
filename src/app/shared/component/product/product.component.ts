import { Component, Input, OnInit } from '@angular/core';
import { Iproduct } from '../model/product.interface';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
@Input()ProdctArr !: Iproduct;
  constructor() { }

  ngOnInit(): void {
  }

}
