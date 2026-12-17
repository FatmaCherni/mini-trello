const request = require("supertest");
const app = require("../src/app");
const prisma = require("../src/lib/prisma");

const user = { name: "Test User", email: "test-auth@example.com", password: "123456" };

beforeAll(async () => {
  await prisma.user.deleteMany({ where: { email: user.email } });
});

afterAll(async () => {
  await prisma.user.deleteMany({ where: { email: user.email } });
  await prisma.$disconnect();
});

describe("Auth", () => {
  it("inscrit un utilisateur et renvoie un token", async () => {
    const res = await request(app).post("/auth/register").send(user);
    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
    expect(res.body.user.email).toBe(user.email);
  });

  it("refuse un email déjà utilisé", async () => {
    const res = await request(app).post("/auth/register").send(user);
    expect(res.status).toBe(409);
  });

  it("refuse des données invalides", async () => {
    const res = await request(app).post("/auth/register").send({ email: "pas-un-email" });
    expect(res.status).toBe(400);
  });

  it("connecte avec les bons identifiants", async () => {
    const res = await request(app).post("/auth/login").send({ email: user.email, password: user.password });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it("refuse un mauvais mot de passe", async () => {
    const res = await request(app).post("/auth/login").send({ email: user.email, password: "faux" });
    expect(res.status).toBe(401);
  });

  it("protège /auth/me sans token", async () => {
    const res = await request(app).get("/auth/me");
    expect(res.status).toBe(401);
  });
});