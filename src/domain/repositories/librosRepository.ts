import { Libros } from "../entities/Libros";


export interface LibrosRepository {
  getAll(): Promise<Libros[]>;
  getById(id: number): Promise<Libros>;
  create(libro: Libros): Promise<Libros>;
  update(id: number, libro: Libros): Promise<Libros>;
  delete(id: number): Promise<void>;
}
