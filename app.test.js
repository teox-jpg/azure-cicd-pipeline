const request = require("supertest");
const app = require("./app");

describe("API Tests", () => {

    test("GET / returns application information", async () => {
        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);
        expect(response.body.application).toBe("Azure CI/CD Pipeline");
        expect(response.body.status).toBe("running");
    });

    test("GET /health returns healthy status", async () => {
        const response = await request(app).get("/health");

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe("healthy");
    });

});