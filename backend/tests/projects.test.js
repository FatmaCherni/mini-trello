const request = require("supertest");
const app = require("../src/app");
const prisma = require("../src/lib/prisma");

const admin = { name: "Admin", email: "test-admin@example.com", password: "123456" };
const member = { name: "Member", email: "test-member@example.com", password: "123456" };
const outsider = { name: "Outsider", email: "test-outsider@example.com", password: "123456" };

let adminToken, memberToken, outsiderToken, memberId, projectId, listId, taskId;

const auth = (token) => ({ Authorization: `Bearer ${token}` });

async function signup(u) {
  const res = await request(app).post("/auth/register").send(u);
  return res.body;
}

beforeAll(async () => {
  await prisma.user.deleteMany({ where: { email: { in: [admin.email, member.email, outsider.email] } } });
  adminToken = (await signup(admin)).token;
  const m = await signup(member);
  memberToken = m.token;
  memberId = m.user.id;
  outsiderToken = (await signup(outsider)).token;
});

afterAll(async () => {
  if (projectId) await prisma.project.deleteMany({ where: { id: projectId } });
  await prisma.user.deleteMany({ where: { email: { in: [admin.email, member.email, outsider.email] } } });
  await prisma.$disconnect();
});

describe("Projets et rôles", () => {
  it("refuse la création sans token", async () => {
    const res = await request(app).post("/projects").send({ name: "Projet" });
    expect(res.status).toBe(401);
  });

  it("crée un projet (le créateur est ADMIN)", async () => {
    const res = await request(app).post("/projects").set(auth(adminToken)).send({ name: "Projet test" });
    expect(res.status).toBe(201);
    projectId = res.body.id;

    const detail = await request(app).get(`/projects/${projectId}`).set(auth(adminToken));
    expect(detail.body.members[0].role).toBe("ADMIN");
  });

  it("refuse l'accès à un non-membre (404)", async () => {
    const res = await request(app).get(`/projects/${projectId}`).set(auth(outsiderToken));
    expect(res.status).toBe(404);
  });

  it("liste uniquement mes projets", async () => {
    const res = await request(app).get("/projects").set(auth(outsiderToken));
    expect(res.status).toBe(200);
    expect(res.body.find((p) => p.id === projectId)).toBeUndefined();
  });

  it("crée une liste et une tâche", async () => {
    const list = await request(app).post(`/projects/${projectId}/lists`).set(auth(adminToken)).send({ title: "À faire" });
    expect(list.status).toBe(201);
    listId = list.body.id;

    const task = await request(app).post(`/lists/${listId}/tasks`).set(auth(adminToken)).send({ title: "Écrire les tests" });
    expect(task.status).toBe(201);
    taskId = task.body.id;
  });

  it("refuse d'assigner une tâche à un non-membre (400)", async () => {
    const res = await request(app).put(`/tasks/${taskId}`).set(auth(adminToken)).send({ assigneeId: memberId });
    expect(res.status).toBe(400);
  });

  it("un MEMBER ne peut pas supprimer le projet (403)", async () => {
    await prisma.projectMember.create({ data: { userId: memberId, projectId, role: "MEMBER" } });
    const res = await request(app).delete(`/projects/${projectId}`).set(auth(memberToken));
    expect(res.status).toBe(403);
  });

  it("un MEMBER peut créer une tâche", async () => {
    const res = await request(app).post(`/lists/${listId}/tasks`).set(auth(memberToken)).send({ title: "Tâche du membre" });
    expect(res.status).toBe(201);
  });

  it("un ADMIN peut supprimer le projet", async () => {
    const res = await request(app).delete(`/projects/${projectId}`).set(auth(adminToken));
    expect(res.status).toBe(204);
    projectId = null;
  });
});