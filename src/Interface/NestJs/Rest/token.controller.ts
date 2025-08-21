import { Body, Controller, Post } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class FindProductsQuery {
  @ApiProperty({
    description: 'e-mail',
    example: 'cosner1@gmail.com',
  })
  @IsEmail()
  email: string;
}

@Controller('token')
export class TokenController {
  constructor(private readonly jwtService: JwtService) {}

  @Post('generate')
  public generate(@Body() payload: FindProductsQuery) {
    const token = this.jwtService.sign(payload);
    return { token };
  }
}
