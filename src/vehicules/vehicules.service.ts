import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { Vehicule } from '../model/vehicule.model';
import { CreateVehiculeDto } from '../model/create-vehicule.dto';
import { VehiculesGateway } from './vehicules.gateway';

@Injectable()
export class VehiculesService {
  constructor(
    @InjectRepository(Vehicule)
    private readonly vehiculeRepository: MongoRepository<Vehicule>,
    private readonly vehiculesGateway: VehiculesGateway,
  ) {}

  async create(dto: CreateVehiculeDto): Promise<Vehicule> {
    return this.vehiculeRepository.save(dto as any);
  }

  // create vehicule (kept for controller compatibility)
  async createVehicule(data: CreateVehiculeDto): Promise<Vehicule> {
    return this.vehiculeRepository.save(data as any);
  }

  // get all vehicules
  async findAll(): Promise<Vehicule[]> {
    return this.vehiculeRepository.find();
  }

  // get vehicule by id
  async findById(id: string): Promise<Vehicule> {
    const vehicule = await this.vehiculeRepository.findOneBy({
      _id: new ObjectId(id),
    } as any);
    if (!vehicule) {
      throw new NotFoundException(`Vehicule with ID ${id} not found`);
    }
    return vehicule;
  }

  // update vehicule
  async updateVehicule(id: string, data: Partial<Vehicule>): Promise<Vehicule> {
    await this.vehiculeRepository.update(
      { _id: new ObjectId(id) } as any,
      data as any,
    );
    return this.findById(id);
  }

  // delete vehicule
  async deleteVehicule(id: string): Promise<string> {
    const res = await this.vehiculeRepository.delete({ _id: new ObjectId(id) } as any);
    if (!res.affected) {
      throw new NotFoundException(`Vehicule with ID ${id} not found`);
    }
    return 'Vehicule deleted successfully';
  }

  // search by brand and model
  async searchVehicule(brand?: string, model?: string): Promise<Vehicule[]> {
    const where: any = {};
    if (brand) where.brand = brand;
    if (model) where.model = model;
    return this.vehiculeRepository.find({ where });
  }

  // calculate rent price
  async calculateRent(id: string, days: number): Promise<number> {
    const vehicule = await this.findById(id);
    return vehicule.pricePerDay * days;
  }

  // recent vehicules (year > 2020)
  async findRecentVehicules(): Promise<Vehicule[]> {
    return this.vehiculeRepository.find({
      where: { year: { $gt: 2020 } as any } as any,
    });
  }

  // count available vehicules
  async countAvailableVehicules(): Promise<number> {
    return this.vehiculeRepository.count({ where: { available: true } });
  }

  // socket use case: mark unavailable
  async markUnavailable(id: string): Promise<Vehicule> {
    await this.vehiculeRepository.update(
      { _id: new ObjectId(id) } as any,
      { available: false } as any,
    );
    const vehicule = await this.findById(id);
    this.vehiculesGateway.notifyVehiculeUnavailable({
      id,
      brand: vehicule.brand,
      model: vehicule.model,
    });
    return vehicule;
  }
}
