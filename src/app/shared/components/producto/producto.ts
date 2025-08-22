import { Component, computed, inject, Signal } from '@angular/core';
import { ListaProducto } from './lista-producto/lista-producto';
import { ServicioProducto } from './services/productoServices';
import { IProducto } from './models/producto';
import { ProductoForm } from "./producto-form/producto-form";

@Component({
  selector: 'app-producto',
  imports: [ListaProducto, ProductoForm],
  templateUrl: './producto.html',
  styleUrl: './producto.scss',
})
export class Producto {
  productoService = inject(ServicioProducto);

  listaProducto: Signal<IProducto[] | undefined> = computed(() =>
    this.productoService.getFormattedProducto()
  );

}
