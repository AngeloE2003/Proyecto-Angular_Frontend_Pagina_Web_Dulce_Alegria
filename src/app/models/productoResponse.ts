import { CategoriaResponse } from "./categoriaResponse";

export interface ProductoResponse{
    id_producto:string;
    nombre:string;
    descripcion:string;
    precio:number;
    stock:number;
    imagen_url:string
    categoria: CategoriaResponse;
}