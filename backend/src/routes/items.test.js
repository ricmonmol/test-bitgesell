const request = require("supertest");
const express = require("express");
const fs = require("fs");

jest.mock("fs", () => ({
  readFile: jest.fn(),
  readFileSync: jest.fn(),
  writeFileSync: jest.fn(),
}));

describe("items", () => {
  const mockData = [
    { id: 1, name: "Laptop Pro", category: "Electronics", price: 2499 },
    {
      id: 2,
      name: "Noise Cancelling Headphones",
      category: "Electronics",
      price: 399,
    },
    { id: 3, name: "Ultra‑Wide Monitor", category: "Electronics", price: 999 },
    { id: 4, name: "Ergonomic Chair", category: "Furniture", price: 799 },
    { id: 5, name: "Standing Desk", category: "Furniture", price: 1199 },
  ];

  beforeEach(() => {
    app = express();
    app.use(express.json());
    fs.readFile.mockReturnValue(JSON.stringify(mockData));
    const itemRouter = require("./items");
    app.use("/", itemRouter);
  });

  it("GET /items, should return all items", async () => {
    const response = await request(app).get("/");
    expect(response.statusCode).toBe(200);
    expect(response.body.length).toBe(5);
  });

  it("GET /items/id should return one item", async () => {
    const response = await request(app).get("/1");
    expect(response.statusCode).toBe(200);
    expect(response.body).toStrictEqual({
      id: 1,
      name: "Laptop Pro",
      category: "Electronics",
      price: 2499,
    });
  });

  it("POST /items should add an item", async () => {
    const body = { name: "Modern Table", category: "Furniture", price: 1500 };
    const response = await request(app).post("/").send(body);
    expect(response.statusCode).toBe(201);
    expect(response.body.name).toStrictEqual("Modern Table");
  });

  it("GET /items, shound return an error status code 500", async () => {
    fs.readFile.mockImplementationOnce(() => {
      throw new Error();
    });
    const response = await request(app).get("/");
    expect(response.statusCode).toBe(500);
  });

  it("GET /items/id should return Item not found", async () => {
    const response = await request(app).get("/6");
    const errorMessage = response.text.match(/Item not found/);
    expect(errorMessage[0]).toBe("Item not found");
  });

  it("POST /items should return an error status code 500", async () => {
    const body = undefined;
    fs.readFile.mockImplementationOnce(() => {
      throw new Error();
    });
    const response = await request(app).post("/").send(body);
    expect(response.statusCode).toBe(500);
  });
});
