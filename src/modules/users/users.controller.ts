import { Controller, Get, Post, Body, Patch, Param, Delete, Headers, UnauthorizedException } from "@nestjs/common"
import { UsersService } from "./users.service";
import { CreateUserDto } from "src/dto/create-user.dto";
import { UpdateUserDto } from "src/dto/update-user.dto";
import { InvoiceDto } from "src/dto/create-invoice.dto";

@Controller("/api/mobile")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  findAll() {
    return this.usersService.findAll()
  }

  @Post('login-api')
  login(@Body() data:any) {
    return this.usersService.login(data)
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Patch(":id")
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto)
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }

  @Post('sync-invoice')
  async syncInvoice(
    @Body() body: InvoiceDto,
    @Headers('authorization') authHeader: string,
  ) {
    // 🔑 1. Kiểm tra token
    if (!authHeader) {
      throw new UnauthorizedException('Thiếu token xác thực');
    }
    
    const token = authHeader.replace('Token ', '');
    await this.usersService.verifyJWT(token)
    if(!body.InvoiceData){
      return {
      Message: 'Sync success',
      ResultCode: -1,
    };
    }

    // 🧾 2. Lưu dữ liệu vào DB
    const dataReturn = await this.usersService.saveInvoice(body);

    // 🧭 3. Trả response
    if(dataReturn){
      return {
      Message: 'Sync success',
      ResultCode: 1,
    };
    }
    return {
      Message: 'Sync fail',
      ResultCode: 2,
    };
    
  }

}
