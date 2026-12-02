export class UpdateMaterialDto {
    title?: string
    price?: number
    unitOfMeasure?: "kg" | "m2" | "m3"
    weightPerUnitKg?: number
    isHeavyCargo?: boolean
}
