import { HttpClient } from '@angular/common/http';
import { inject, Injectable, OnInit, signal } from '@angular/core';
import { IProducto } from '../models/producto';

@Injectable({
  providedIn: 'root',
})
export class ServicioProducto {
  private http = inject(HttpClient);
  private API_URL = 'https://6839215a6561b8d882af2603.mockapi.io/api/prueba/';

  state = signal({
    producto: new Map<number, IProducto>(),
  });

  constructor(){
    this.getProductos()
  }

  getFormattedProducto() {
    return Array.from(this.state().producto.values());
  }

  getProductos(): void {
    this.http.get<IProducto[]>(`${this.API_URL}Producto`).subscribe({
      next: productos => {
        productos.forEach(producto => {
          this.state().producto.set(producto.id, producto)
        });
        this.state.set({ producto: this.state().producto });
      }
    })

    // of(producto).subscribe({
    //   next: (result) => {
    //     result.forEach((prodcuto) =>
    //       this.state().producto.set(prodcuto.id, prodcuto)
          
    //     );
    //     this.state.set({ producto: this.state().producto });
    //     console.log(this.state)
    //   },
    // });
  }

  getProducto(): void {
  this.http.get<IProducto[]>(`${this.API_URL}Producto`).subscribe({
    next: (productos) => {
      const newMap = new Map<number, IProducto>();
      productos.forEach(producto => newMap.set(producto.id, producto));
      this.state.set({ producto: newMap });
    },
    error: (err) => {
      console.error('Error al obtener productos:', err);
    }
  });
}

  // updateProducto(producto: Producto) {
  //   const updateProducto = this.http.put<Producto>(
  //     `${this.API_URL}Producto/${producto.id}`,
  //     producto
  //   );

  //   of(updateProducto).subscribe({
  //     next: (result) => {
  //       this.state.update((state) => {
  //         state.producto.set(result.id, result);
  //         return { producto: state.producto };
  //       });
  //     },
  //   });
  // }

  updateProducto(producto: any) {
    this.http
      .put<IProducto>(`${this.API_URL}Producto/${producto.id}`, producto)
      .subscribe({
        next: (result) => {
          this.state.update((state) => {
            state.producto.set(result.id, result);
            return { producto: state.producto };
          });
        },
        error: (err) => {
          console.error('Error al actualizar producto:', err);
        },
      });
  }

  deleteProducto(id: number) {
    this.http.delete<IProducto>(`${this.API_URL}Producto/${id}`).subscribe({
      next: (result) => {
        this.state.update((state) => {
          state.producto.delete(id);
          return { producto: state.producto };
        });
      },
      error: (err) => {
          console.error('Error al eliminar:', err);
        },
    });
  }
}
