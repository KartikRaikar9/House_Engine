import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Property } from '../properties/property.entity';

@Injectable()
export class RecommendationsService {
  constructor(
    @InjectRepository(Property)
    private readonly propertiesRepository: Repository<Property>,
  ) {}

  async findSimilar(propertyId: string, limit = 10): Promise<Property[]> {
    const base = await this.propertiesRepository.findOne({
      where: { id: propertyId },
    });

    if (!base) {
      throw new NotFoundException('Property not found');
    }

    // If no embedding yet, we cannot compute similarity – return empty array.
    if (!base.descriptionEmbedding) {
      return [];
    }

    // Use pgvector ivfflat index for nearest neighbours by L2 distance.
    // We select similar properties ordered by distance, excluding the base id.
    const rows = await this.propertiesRepository.query(
      `
      SELECT
        p2.*
      FROM properties p1
      JOIN properties p2
        ON p1.id <> p2.id
      WHERE p1.id = $1
        AND p2.description_embedding IS NOT NULL
      ORDER BY p1.description_embedding <-> p2.description_embedding
      LIMIT $2
      `,
      [propertyId, limit],
    );

    return rows;
  }

  async findById(propertyId: string): Promise<Property> {
    const row = await this.propertiesRepository.findOne({
      where: { id: propertyId },
    });

    if (!row) {
      throw new NotFoundException('Property not found');
    }

    return row;
  }

  async searchHybrid(filters: {
    q?: string;
    minPrice?: number;
    maxPrice?: number;
    minBhk?: number;
    maxBhk?: number;
    lat?: number;
    lng?: number;
    radiusKm?: number;
  }): Promise<Property[]> {
    const qb = this.propertiesRepository.createQueryBuilder('p');

    if (filters.q) {
      qb.andWhere(
        `(p.title ILIKE :q OR p.description ILIKE :q OR p.city ILIKE :q OR p.locality ILIKE :q)`,
        { q: `%${filters.q}%` },
      );
    }

    if (typeof filters.minPrice === 'number' && Number.isFinite(filters.minPrice)) {
      qb.andWhere('p.price >= :minPrice', { minPrice: filters.minPrice });
    }

    if (typeof filters.maxPrice === 'number' && Number.isFinite(filters.maxPrice)) {
      qb.andWhere('p.price <= :maxPrice', { maxPrice: filters.maxPrice });
    }

    if (typeof filters.minBhk === 'number' && Number.isFinite(filters.minBhk)) {
      qb.andWhere('p.bhk >= :minBhk', { minBhk: filters.minBhk });
    }

    if (typeof filters.maxBhk === 'number' && Number.isFinite(filters.maxBhk)) {
      qb.andWhere('p.bhk <= :maxBhk', { maxBhk: filters.maxBhk });
    }

    if (
      typeof filters.lat === 'number' &&
      typeof filters.lng === 'number' &&
      Number.isFinite(filters.lat) &&
      Number.isFinite(filters.lng)
    ) {
      const radiusMeters =
        typeof filters.radiusKm === 'number' && Number.isFinite(filters.radiusKm)
          ? Math.max(0, filters.radiusKm) * 1000
          : 5000;

      qb.andWhere(
        `ST_DWithin(
          p.coordinates,
          ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography,
          :radiusMeters
        )`,
        {
          lat: filters.lat,
          lng: filters.lng,
          radiusMeters,
        },
      );
    }

    qb.orderBy('p.createdAt', 'DESC').limit(100);

    return qb.getMany();
  }
}

