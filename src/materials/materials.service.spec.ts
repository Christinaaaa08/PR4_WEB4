import { Test, TestingModule } from "@nestjs/testing"
import { NotFoundException } from "@nestjs/common"
import { MaterialsService } from "./materials.service.js"

describe("MaterialsService", () => {
    let service: MaterialsService

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [MaterialsService]
        }).compile()

        service = module.get<MaterialsService>(MaterialsService)
    })

    it("should be defined", () => {
        expect(service).toBeDefined()
    })

    describe("findAll", () => {
        it("should return all initial materials", () => {
            expect(service.findAll().length).toBeGreaterThanOrEqual(3)
        })

        it("should filter by title search query (case-insensitive)", () => {
            const results = service.findAll({ search: "ЦЕМЕНТ" })
            expect(results.length).toBe(1)
            expect(results[0].title).toContain("Цемент")
        })

        it("should filter by isHeavyCargo flag", () => {
            const heavy = service.findAll({ isHeavyCargo: true })
            expect(heavy.length).toBeGreaterThan(0)
            expect(heavy.every(m => m.isHeavyCargo)).toBe(true)
        })

        it("should filter by maxPrice", () => {
            const cheap = service.findAll({ maxPrice: 500 })
            expect(cheap.every(m => m.price <= 500)).toBe(true)
        })
    })

    describe("findOne", () => {
        it("should return a material when it exists", () => {
            const material = service.findOne("1")
            expect(material.id).toBe("1")
        })

        it("should throw NotFoundException when material does not exist", () => {
            expect(() => service.findOne("missing")).toThrow(NotFoundException)
        })
    })

    describe("create", () => {
        it("should create and return a new material with generated id", () => {
            const created = service.create({
                title: "Пісок річковий",
                price: 650,
                unitOfMeasure: "m3",
                weightPerUnitKg: 1500,
                isHeavyCargo: true
            })

            expect(created.id).toBeDefined()
            expect(created.unitOfMeasure).toBe("m3")
            expect(service.findOne(created.id)).toEqual(created)
        })
    })

    describe("update", () => {
        it("should update existing material fields", () => {
            const updated = service.update("1", {
                price: 10.5,
                isHeavyCargo: true
            })

            expect(updated.id).toBe("1")
            expect(updated.price).toBe(10.5)
            expect(updated.isHeavyCargo).toBe(true)
            expect(updated.title).toBe("Цемент ПЦ-500")
        })

        it("should throw NotFoundException when updating non-existent material", () => {
            expect(() => service.update("999", { title: "Ghost" })).toThrow(NotFoundException)
        })
    })

    describe("remove", () => {
        it("should remove existing material", () => {
            service.remove("1")
            expect(() => service.findOne("1")).toThrow(NotFoundException)
        })

        it("should throw NotFoundException when removing non-existent material", () => {
            expect(() => service.remove("999")).toThrow(NotFoundException)
        })
    })
})
