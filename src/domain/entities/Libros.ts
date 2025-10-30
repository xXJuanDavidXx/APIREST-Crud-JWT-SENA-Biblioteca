export class Libros{
	constructor(
	public titulo: string,
	public autor: string,
	public ano_publicacion: number,
	public en_stock: boolean, 
	public id_libro?: number
  ){}
}
