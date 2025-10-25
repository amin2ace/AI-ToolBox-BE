import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async validateUser(email: string, displayName: string, avatar: string): Promise<any> {
    let user = await this.usersService.findByEmail(email);
    if (!user) {
      user = await this.usersService.create({
        email,
        name: displayName,
        avatar,
        createdAt: new Date(),
        updatedAt: new Date(),
        consents: {
          automatedAccountCreation: false,
          newsPrefs: {
            sources: [],
            frequency: 'daily',
          },
        },
        connectors: [],
      });
    }
    return user;
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user._id };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}
