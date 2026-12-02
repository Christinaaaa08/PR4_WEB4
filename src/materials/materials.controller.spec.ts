import { Test, TestingModule } from "@nestjs/testing"
import { MaterialsController } from "./materials.controller.js"
import { MaterialsService } from "./materials.service.js"

describe("MaterialsController", () => {
    let controller: MaterialsController
    let service: MaterialsService

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [MaterialsController],
            providers: [MaterialsService]
        }).compile()

        controller = module.get<MaterialsController>(MaterialsController)
        service = module.get<MaterialsService>(MaterialsService)
    })

    it("should be defined", () => {
        expect(controller).toBeDefined()
        expect(service).toBeDefined()
    })

    describe("findAll", () => {
        it("should return an array of materials", () => {
            const result = controller.findAll()
            expect(Array.isArray(result)).toBe(true)
            expect(result.length).toBeGreaterThanOrEqual(3)
        })

        it("should parse query params and filter results", () => {
            const heavy = controller.findAll(undefined, "true", undefined)
            expect(heavy.every(m => m.isHeavyCargo)).toBe(true)

            expect(controller.findAll("бетон").length).toBe(1)
        })
    })

    describe("findOne", () => {
        it("should return material with matching id", () => {
            expect(controller.findOne("2").id).toBe("2")
        })
    })

    describe("create", () => {
        it("should create and return the created material", () => {
            const created = controller.create({
                title: "Гіпсокартон 12.5 мм",
                price: 115,
                unitOfMeasure: "m2",
                weightPerUnitKg: 8.5,
                isHeavyCargo: false
            })

            expect(created.title).toBe("Гіпсокартон 12.5 мм")
            expect(created.id).toBeDefined()
        })
    })

    describe("update", () => {
        it("should update material fields", () => {
            expect(controller.update("2", { price: 399 }).price).toBe(399)
        })
    })

    describe("remove", () => {
        it("should call service remove", () => {
            expect(() => controller.remove("3")).not.toThrow()
        })
    })
})
