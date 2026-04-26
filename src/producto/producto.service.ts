import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Producto } from './entities/producto.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductoService {
  constructor(@InjectRepository(Producto) private repo: Repository<Producto>){}

  async create(createProductoDto: CreateProductoDto) {
    const producto = this.repo.create(createProductoDto)
    return await this.repo.save(producto)
  }

  async findAll() {
    return await this.repo.find()
  }

  async findOne(id: number) {
    const producto = await this.repo.findOneBy({id});
    if(!producto){
      throw new NotFoundException('Producto no encontrado');
    }

    return producto;
  }

  async update(id: number, updateProductoDto: UpdateProductoDto):Promise <Producto|null> {
    await this.update(id, updateProductoDto);

    return this.findOne(id);
  }

  async remove(id: number) {
    const producto= await this.findOne(id);

    return await this.repo.remove(producto);
  }
}
