import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  //secara default, akan memdaftarkan strategi dalam ekosistem NestJS
  constructor() {
    //mengogonfigurasi instance strategy di level passport
    super({
      //mengambil token dari header Authorization dengan skema Bearer
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(), // Baca token dari Header "Authorization: Bearer <token>"
      ignoreExpiration: false, //memkasa validasi claim 'exp'. request ditolak jika token expired
      secretOrKey: process.env.JWT_SECRET || 'rahasia_super_aman_jangan_disebar',
      //secret key untuk memvalidasi signature token
    });
  }

  async validate(payload: any) { //'payload' berisi decoded JSON object dari body token
    return { id: payload.sub, email: payload.email, role: payload.role };
    //data akan masuk ke request user. mapping 'sub' ke 'id' dilakukan untuk konsistensi internal aplikasi
  }
}