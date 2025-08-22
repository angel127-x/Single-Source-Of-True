import { Component, inject } from '@angular/core';
import { FormControl, FormControlName, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ServicioProducto } from '../services/productoServices';

@Component({
  selector: 'app-producto-form',
  imports: [ReactiveFormsModule],
  templateUrl: './producto-form.html',
  styleUrl: './producto-form.scss'
})
export class ProductoForm {
  fb: FormGroup
  id: FormControl
  nombre: FormControl
  precio: FormControl
  stock: FormControl

  productoService = inject(ServicioProducto)

  constructor(){
    this.id = new FormControl('')
    this.nombre = new FormControl('')
    this.precio = new FormControl('')
    this.stock = new FormControl('')

    this.fb = new FormGroup({
      id: this.id,
      nombre: this.nombre,
      precio: this.precio,
      stock: this.stock
    })
  }

  enviarForm(){
    console.log(this.fb.value)
    const {id, precio, stock} = this.fb.value
    this.fb.value.id = +id
    this.fb.value.precio = +precio
    this.fb.value.stock = +stock
    console.log(this.fb.value)

    this.productoService.updateProducto(this.fb.value)
  }


}
