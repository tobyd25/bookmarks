import { describe, it, expect } from "vitest";
import { buildApp } from "../src/app.js";

describe("App Basic Tests", () => {
	it("should return 404 for unknown routes", async () => {
		const app = await buildApp();
		
		const response = await app.inject({
			method: "GET",
			url: "/does-not-exist",
		});

		expect(response.statusCode).toBe(404);
		
		await app.close();
	});
});