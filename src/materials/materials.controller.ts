import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    HttpStatus,
    Param,
    Patch,
    Post,
    Put,
    Query
} from "@nestjs/common"
import { MaterialsService } from "./materials.service.js"
import { CreateMaterialDto } from "./dto/create-material.dto.js"
import { UpdateMaterialDto } from "./dto/update-material.dto.js"

@Controller("materials")
export class MaterialsController {
    constructor(private materialsService: MaterialsService) {}

    @Get()
    findAll(
        @Query("search") search?: string,
        @Query("isHeavyCargo") isHeavyCargo?: string,
        @Query("maxPrice") maxPrice?: string
    ) {
        // з query все приходить рядком, тому переводимо вручну
        let heavy: boolean | undefined = undefined
        if (isHeavyCargo !== undefined) {
            heavy = isHeavyCargo === "true" || isHeavyCargo === "1"
        }

        let price: number | undefined = undefined
        if (maxPrice !== undefined) {
            price = Number(maxPrice)
        }

        return this.materialsService.findAll({ search, isHeavyCargo: heavy, maxPrice: price })
    }

    @Get(":id")
    findOne(@Param("id") id: string) {
        return this.materialsService.findOne(id)
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() createMaterialDto: CreateMaterialDto) {
        return this.materialsService.create(createMaterialDto)
    }

    @Patch(":id")
    update(@Param("id") id: string, @Body() updateMaterialDto: UpdateMaterialDto) {
        return this.materialsService.update(id, updateMaterialDto)
    }

    @Put(":id")
    replace(@Param("id") id: string, @Body() updateMaterialDto: UpdateMaterialDto) {
        return this.materialsService.update(id, updateMaterialDto)
    }

    @Delete(":id")
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param("id") id: string) {
        this.materialsService.remove(id)
    }
}
