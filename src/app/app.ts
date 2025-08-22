import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Producto } from "./shared/components/producto/producto";

@Component({
  selector: 'app-root',
  imports: [Producto],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'single-source-of-true';
}
