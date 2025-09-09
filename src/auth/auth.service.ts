import { Injectable, Req } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AuthService {
    constructor(private prisma: PrismaService) {}
    signup(@Req() req: Request) {
        console.log(req.body);
        return { msg: 'signup' };
    }

    login() {
        return { msg: 'login' };
    }
}
