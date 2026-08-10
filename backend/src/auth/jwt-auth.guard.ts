import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable() //meregistrasikan clas ke dalam NestJS IoC Container sbg provider
export class JwtAuthGuard extends AuthGuard('jwt') {}