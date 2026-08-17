import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { HttpClient } from '@angular/common/http';
import { Iproduct } from '../component/model/product.interface';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
PRODUCT_BASE_URL = "https://fakestoreapi.com/"
PRODUCT_URL = `${this.PRODUCT_BASE_URL}/products`
  constructor(private _http : HttpClient) { }


  fetchProduct():Observable<Iproduct[]>{
    return this._http.get<Iproduct[]>(this.PRODUCT_URL)
  }
}
