import { Controller, Delete, Get, Param, ParseIntPipe, Post, Req, UseGuards } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Favourite } from './favourite.entity';
import { Property } from '../properties/property.entity';
import { JwtAuthGuard } from '../auth/jwt.guard';

@UseGuards(JwtAuthGuard)
@Controller('me/favourites')
export class FavouritesController {
  constructor(
    @InjectRepository(Favourite)
    private readonly favouritesRepository: Repository<Favourite>,
    @InjectRepository(Property)
    private readonly propertiesRepository: Repository<Property>,
  ) {}

  @Get()
  async list(@Req() req: any) {
    const userId = req.user.sub as string;
    const rows = await this.favouritesRepository.find({
      where: { userId },
      relations: ['property'],
    });
    return rows.map((f) => f.property);
  }

  @Post(':propertyId')
  async add(
    @Req() req: any,
    @Param('propertyId', ParseIntPipe) propertyId: number,
  ) {
    const userId = req.user.sub as string;
    const property = await this.propertiesRepository.findOne({
      where: { id: String(propertyId) },
    });
    if (!property) {
      return { ok: false, message: 'Property not found' };
    }
    const existing = await this.favouritesRepository.findOne({
      where: { userId, propertyId: String(propertyId) },
    });
    if (existing) {
      return { ok: true };
    }
    const fav = this.favouritesRepository.create({
      userId,
      propertyId: String(propertyId),
    });
    await this.favouritesRepository.save(fav);
    return { ok: true };
  }

  @Delete(':propertyId')
  async remove(
    @Req() req: any,
    @Param('propertyId', ParseIntPipe) propertyId: number,
  ) {
    const userId = req.user.sub as string;
    await this.favouritesRepository.delete({
      userId,
      propertyId: String(propertyId),
    });
    return { ok: true };
  }
}

