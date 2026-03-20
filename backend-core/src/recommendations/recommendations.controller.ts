import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { RecommendationsService } from './recommendations.service';
import { Property } from '../properties/property.entity';

@Controller('properties')
export class RecommendationsController {
  constructor(private readonly recommendationsService: RecommendationsService) {}

  @Get(':id')
  async getById(@Param('id') id: string): Promise<Property> {
    return this.recommendationsService.findById(id);
  }

  @Get('search/hybrid')
  async searchHybrid(
    @Query('q') q?: string,
    @Query('min_price') minPriceRaw?: string,
    @Query('max_price') maxPriceRaw?: string,
    @Query('min_bhk') minBhkRaw?: string,
    @Query('max_bhk') maxBhkRaw?: string,
    @Query('lat') latRaw?: string,
    @Query('lng') lngRaw?: string,
    @Query('radius_km') radiusKmRaw?: string,
  ): Promise<Property[]> {
    const parse = (value?: string): number | undefined => {
      if (value === undefined || value === null || value === '') {
        return undefined;
      }
      const parsed = Number(value);
      return Number.isFinite(parsed) ? parsed : undefined;
    };

    return this.recommendationsService.searchHybrid({
      q: q?.trim() || undefined,
      minPrice: parse(minPriceRaw),
      maxPrice: parse(maxPriceRaw),
      minBhk: parse(minBhkRaw),
      maxBhk: parse(maxBhkRaw),
      lat: parse(latRaw),
      lng: parse(lngRaw),
      radiusKm: parse(radiusKmRaw),
    });
  }

  @Get(':id/similar')
  async getSimilar(
    @Param('id') id: string,
    @Query('limit', new ParseIntPipe({ optional: true })) limit?: number,
  ): Promise<Property[]> {
    const lim = Number.isFinite(limit as number) && (limit as number) > 0 ? (limit as number) : 10;
    return this.recommendationsService.findSimilar(id, lim);
  }
}

