import { Usuarios } from "../entities/Usuarios";

export interface UsuariosRepository {
  getAll(): Promise<Usuarios[]>;
  getById(id: number): Promise<Usuarios>;
  create(usuario: Usuarios): Promise<Usuarios>;
  update(id: number, usuario: Usuarios): Promise<Usuarios>;
  delete(id: number): Promise<void>;
}
