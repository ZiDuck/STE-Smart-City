import { CurrentUser } from '@/decorators/current-user.decorator';
import { ApiAuth } from '@/decorators/http.decorators';
import {
    Body,
    Controller,
    Delete,
    Get,
    HttpStatus,
    Param,
    ParseUUIDPipe,
    Patch,
    Post,
} from '@nestjs/common';
import { ApiParam, ApiTags } from '@nestjs/swagger';
import { CreateUserReqDto } from './dto/create-user.req.dto';
import { UpdateUserReqDto } from './dto/update-user.req.dto';
import { UserResDto } from './dto/user.res.dto';
import { UserService } from './user.service';

@ApiTags('users')
@Controller({
    path: 'users',
    version: '1',
})
export class UserController {
    constructor(private readonly userService: UserService) {}

    @ApiAuth({
        type: UserResDto,
        summary: 'Get current user',
    })
    @Get('me')
    async getCurrentUser(
        @CurrentUser('id') userId: string,
    ): Promise<UserResDto> {
        return await this.userService.findOne(userId);
    }

    @Post()
    @ApiAuth({
        type: UserResDto,
        summary: 'Create user',
        statusCode: HttpStatus.CREATED,
    })
    async createUser(
        @Body() createUserDto: CreateUserReqDto,
    ): Promise<UserResDto> {
        return await this.userService.create(createUserDto);
    }

    @Get()
    @ApiAuth({
        type: UserResDto,
        summary: 'List users',
    })
    async findAllUsers(): Promise<UserResDto[]> {
        return await this.userService.findAll();
    }

    @Get(':id')
    @ApiAuth({ type: UserResDto, summary: 'Find user by id' })
    @ApiParam({ name: 'id', type: 'String' })
    async findUser(
        @Param('id', ParseUUIDPipe) id: string,
    ): Promise<UserResDto> {
        return await this.userService.findOne(id);
    }

    @Patch(':id')
    @ApiAuth({ type: UserResDto, summary: 'Update user' })
    @ApiParam({ name: 'id', type: 'String' })
    updateUser(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() reqDto: UpdateUserReqDto,
    ) {
        return this.userService.update(id, reqDto);
    }

    @Delete(':id')
    @ApiAuth({
        summary: 'Delete user',
        errorResponses: [400, 401, 403, 404, 500],
    })
    @ApiParam({ name: 'id', type: 'String' })
    removeUser(@Param('id', ParseUUIDPipe) id: string) {
        return this.userService.remove(id);
    }

    @ApiAuth()
    @Post('me/change-password')
    async changePassword() {
        return 'change-password';
    }
}
