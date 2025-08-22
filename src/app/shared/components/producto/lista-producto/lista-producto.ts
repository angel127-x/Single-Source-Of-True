import { Component, input } from '@angular/core';
import { IProducto } from '../models/producto';

@Component({
  selector: 'app-lista-producto',
  imports: [],
  templateUrl: './lista-producto.html',
  styleUrl: './lista-producto.scss'
})
export class ListaProducto {

  public listaProducto = input<IProducto[]>()

}
