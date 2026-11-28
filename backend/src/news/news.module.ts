import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StorageModule } from '../storage/storage.module.js';
import { News } from './entities/news.entity.js';
import { NewsService } from './news.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([News]), StorageModule],
  providers: [NewsService],
  exports: [NewsService],
})
export class NewsModule {}
