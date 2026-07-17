export interface ClienteResponse{
    id_cliente?: number;
    dni: string;
    nombre_completo: string;
    correo: string;
    telefono: string;
    direccion: string;

    contrasena?: string;
}