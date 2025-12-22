import { Controller, Get } from '@nestjs/common';

@Controller('rider-coordinates')
export class RiderCoordinatesController {
  @Get()
  getRiderCoordinates(): string {
    return 'Hello i am from rider coordinates ';
  }
}
