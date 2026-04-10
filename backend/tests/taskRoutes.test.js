const request = require("supertest");
const app = require("../src/app");
const { clearAllTasks } = require("../src/models/taskModel");

describe("Task routes", () => {
    beforeEach(() => {
        clearAllTasks();
    });

    test("POST /tasks creates a task", async () => {
        const response = await request(app)
            .post("/tasks")
            .send({ title: "Learn testing" });

        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty("id");
        expect(response.body.title).toBe("Learn testing");
        expect(response.body.completed).toBe(false);
    });

    test("POST /tasks rejects empty title", async () => {
        const response = await request(app)
            .post("/tasks")
            .send({ title: "   " });

        expect(response.statusCode).toBe(400);
        expect(response.body).toEqual({ error: "Title cannot be empty" });
    });

    test("PATCH /tasks/:id updates completed status", async () => {
        const createResponse = await request(app)
            .post("/tasks")
            .send({ title: "Finish assignment" });

        const response = await request(app)
            .patch(`/tasks/${createResponse.body.id}`)
            .send({ completed: true });

        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual({ message: "Task updated" });
    });

    test("PATCH /tasks/:id/title updates title", async () => {
        const createResponse = await request(app)
            .post("/tasks")
            .send({ title: "Old title" });

        const response = await request(app)
            .patch(`/tasks/${createResponse.body.id}/title`)
            .send({ title: "New title" });

        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual({ message: "Task title updated" });

        const getResponse = await request(app).get("/tasks");
        expect(getResponse.body[0].title).toBe("New title");
    });

    test("DELETE /tasks/:id removes a task", async () => {
        const createResponse = await request(app)
            .post("/tasks")
            .send({ title: "Delete me" });

        const response = await request(app)
            .delete(`/tasks/${createResponse.body.id}`);

        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual({ message: "Task deleted" });
    });
});
