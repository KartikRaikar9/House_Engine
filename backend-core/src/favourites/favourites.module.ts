import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Favourite } from './favourite.entity';
import { Property } from '../properties/property.entity';
import { FavouritesController } from './favourites.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Favourite, Property])],
  controllers: [FavouritesController],
})
export class FavouritesModule {}

