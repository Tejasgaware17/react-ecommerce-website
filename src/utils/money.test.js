import { it, expect, describe } from "vitest"
import { formatPrice } from "./money"

describe("formatPrice", () => {
	it("formats 1999 cents as $19.99", () => {
		expect(formatPrice(1999)).toBe("$19.99")
	})

	it("displays 2 decimals", () => {
		expect(formatPrice(1899)).toBe("$18.99")
		expect(formatPrice(100)).toBe("$1.00")
	})

	it("formats 0 cents as $0.00", () => {
		expect(formatPrice(0)).toBe("$0.00")
	})

	it("formats negative number", () => {
		expect(formatPrice(-999)).toBe("-$9.99")
	})
})
