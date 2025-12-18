import { Controller, Get, Post, Body, Param, Delete, Put, Query } from '@nestjs/common';
import { VehiculesService } from './vehicules.service';
import { CreateVehiculeDto } from '../model/create-vehicule.dto';

@Controller('vehicules')
export class VehiculesController {
  constructor(private readonly service: VehiculesService) {}

  @Post('create')
  create(@Body() data: CreateVehiculeDto) {
    return this.service.createVehicule(data);
  }


  @Get('showVehicules')
  findAll() {
    return this.service.findAll();
  }


  @Get('showVehicules/:id')
  findOne(@Param('id') id: string) {
    return this.service.findById(id);
  }


  @Put('UpdateVehicule/:id')
  update(
    @Param('id') id: string,
    @Body() data: CreateVehiculeDto,
  ) {
    return this.service.updateVehicule(id, data);
  }


  @Delete('DeleteVehicule/:id')
  delete(@Param('id') id: string) {
    return this.service.deleteVehicule(id);
  }


  @Get('search')
  search(
    @Query('brand') brand: string,
    @Query('model') model: string,
  ) {
    return this.service.searchVehicule(brand, model);
  }


  @Post('calculateRent/:id')
  calculateRent(
    @Param('id') id: string,
    @Body('days') days: number,
  ) {
    return this.service.calculateRent(id, days);
  }

  @Get('recent')
  recent() {
    return this.service.findRecentVehicules();
  }


  @Get('total')
  total() {
    return this.service.countAvailableVehicules();
  }


  @Put('unavailable/:id')
  markUnavailable(@Param('id') id: string) {
    return this.service.markUnavailable(id);
  }
}
