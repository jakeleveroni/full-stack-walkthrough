import { Hono } from "hono";
import { cors } from "hono/cors";
import { createUser, getAllUsers } from "./collections/users-collection";
import { validateCreateUserRequest } from "./services/validation";

// TODO: move to a shared module
export type UserDto = {
  id: number;
  name: string;
  email: string;
  created_at: string;
};

export type CreateUserRequest = Pick<UserDto, "name" | "email">;

const app = new Hono({});

console.log(process.env.NODE_ENV);

if (process.env.NODE_ENV === "development") {
  app.use(
    cors({
      origin: ["http://localhost:3000"],
      allowMethods: ["POST", "GET", "OPTIONS"],
      // credentials: true,
    }),
  );
}

app.get("/api/users", async (c) => {
  try {
    const users = await getAllUsers();
    return c.json({ data: users });
  } catch (error) {
    return c.json(
      { error: "Database error", details: String(error) },
      { status: 500 },
    );
  }
});

app.post("/api/users", async (c) => {
  // curl to test this endpoint:
  //   curl -X POST -H "Content-Type: application/json" -d '{"name":"Jake","email":"jake@example.com"}' http://localhost:3000/api/users
  let rawBody: unknown;
  try {
    rawBody = await c.req.json();
  } catch (error) {
    return Response.json(
      { error: "Invalid JSON body", details: JSON.stringify(error) },
      { status: 400 },
    );
  }

  const validation = validateCreateUserRequest(rawBody);
  if (!validation.ok) {
    return Response.json({ error: validation.error }, { status: 400 });
  }

  try {
    const record = await createUser(validation.value);

    return Response.json({
      message: "User created successfully",
      user: record,
    });
  } catch (error) {
    if (String(error).toLowerCase().includes("duplicate key")) {
      return Response.json(
        { error: "A user with that email already exists" },
        { status: 409 },
      );
    }
    return Response.json(
      { error: "Database error", details: String(error) },
      { status: 500 },
    );
  }
});

export default {
  port: 3001,
  fetch: app.fetch,
};
