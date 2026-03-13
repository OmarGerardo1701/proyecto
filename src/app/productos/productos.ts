import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos.html',
  styleUrls: ['./productos.css']
})
export class ProductosComponent {

productos:any[] = [];

producto:any = {
id:'',
nombre:'',
precio:''
}

editando = false;

guardarProducto(){

if(!this.editando){

this.productos.push({...this.producto});

}else{

let index = this.productos.findIndex(p => p.id === this.producto.id);
this.productos[index] = {...this.producto};

this.editando = false;

}

this.producto = {id:'',nombre:'',precio:''};

}

editarProducto(p:any){

this.producto = {...p};
this.editando = true;

}

eliminarProducto(p:any){

this.productos = this.productos.filter(x => x !== p);

}

}