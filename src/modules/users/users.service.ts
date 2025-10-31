import { Injectable, NotFoundException, HttpStatus, UnauthorizedException } from "@nestjs/common"
import { InjectRepository } from "@nestjs/typeorm"
import { In, Repository } from "typeorm"
import { CreateUserDto } from "src/dto/create-user.dto"
import { UpdateUserDto } from "src/dto/update-user.dto"
import { User } from "src/database/entities/users/user.entity"
import { JwtService } from "@nestjs/jwt"
import { InvoiceDto } from "src/dto/create-invoice.dto"
import { ParkingSyncInvoice } from "src/database/entities/users/parking_syncinvoice.entity"

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    @InjectRepository(ParkingSyncInvoice)
    private invoiceRepository: Repository<ParkingSyncInvoice>,
    private jwtService: JwtService,
  ) {}

  async create(createUserDto: CreateUserDto) {
    const user = this.usersRepository.create({ ...createUserDto})
    const result = await this.usersRepository.save(user)
    return {
      statusCode: HttpStatus.CREATED,
      message: "User created successfully",
      data: result,
    }
  }

  async findAll() {
  const query = this.usersRepository.createQueryBuilder("user")

  const users = await query.getMany()

  return {
    statusCode: HttpStatus.OK,
    message: "All users fetched successfully",
    data: users,
  }
}
  async login(data:any) {
    const users = await this.usersRepository.findOne({
      where: { username:In([data?.username]),password:In([data?.password]) }
    })
     const payload = { username: users.username, sub: users.id };
      const refreshToken = this.jwtService.sign(payload, {
        expiresIn: process.env['JWT_REFRESH_TOKEN_EXPIRES_IN'],
      });
    return {
      token: refreshToken
    }
  }

  async findOne(id: string) {
    const user = await this.usersRepository.findOne({
      where: { id }
    })

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`)
    }

    return {
      statusCode: HttpStatus.OK,
      message: "User fetched successfully",
      data: user,
    }
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id).then(res => res.data)
    Object.assign(user, updateUserDto)
    const result = await this.usersRepository.save(user)
    return {
      statusCode: HttpStatus.OK,
      message: "User updated successfully",
      data: result,
    }
  }

  async remove(id: string) {
    // const user = await this.findOne(id).then(res => res.data)
    await this.usersRepository.delete({id})
    return {
      statusCode: HttpStatus.OK,
      message: "User deleted successfully",
      data: null,
    }
  }

  async saveInvoice(data: InvoiceDto) {
    const record = new ParkingSyncInvoice();
    record.refId = data.keyMaster;
    record.invoiceData = JSON.stringify(data.InvoiceData ?? null);
    record.resultCode = data.ResultCode;

    return this.invoiceRepository.save(record);
  }

  async verifyJWT(token:string){
    try {
          this.jwtService.verify(token);
          return true
        } catch {
          throw new UnauthorizedException('Token không hợp lệ hoặc hết hạn');
        }
  }


}
