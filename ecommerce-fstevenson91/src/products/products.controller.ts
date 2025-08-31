import {Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dtos/products.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { Roles } from 'src/common/decorators/roles.decorators';
import { AuthGuard } from 'src/auth/auth.guard';
import { RolesGuard } from 'src/auth/roles.guard';
import { Role } from 'src/roles';



@Controller('products') 

export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get('seeder')
  create(){
    return this.productsService.productSeed();
  }
  
  @Get() 
     getProducts(
      @Query("page") page?: string, 
      @Query('limit') limit?: string) { 
         if (page && limit) {
             return this.productsService.getProducts(+page, +limit);
         }
         return this.productsService.getProducts(1, 5); 
     }

  @Get(':id')
  getProductById(@Param('id') id: string) {
    return this.productsService.getProductById(id);
  }

  @Post()
  @UseGuards(AuthGuard, RolesGuard)
  @ApiBearerAuth('access-token')
  @Roles(Role.Admin)
  createProduct(@Body() createProductDto: CreateProductDto) {
    return this.productsService.createProduct(createProductDto);
   }
  }
