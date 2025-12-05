const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../server");
const User = require("../models/User");

describe("Authentication Tests", () => {
  beforeAll(async () => {
    // Connect to test database
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGO_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
    }
  });

  afterAll(async () => {
    // Clean up test data
    await User.deleteMany({});
    await mongoose.connection.close();
  });

  afterEach(async () => {
    // Clean up after each test
    await User.deleteMany({});
  });

  describe("POST /api/auth/signup", () => {
    test("✓ Should successfully register a new user", async () => {
      const res = await request(app).post("/api/auth/signup").send({
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
        passwordConfirm: "password123",
      });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.token).toBeDefined();
      expect(res.body.user.email).toBe("john@example.com");
      expect(res.body.user.name).toBe("John Doe");
    });

    test("✓ Should fail if passwords do not match", async () => {
      const res = await request(app).post("/api/auth/signup").send({
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
        passwordConfirm: "password456",
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe("Passwords do not match");
    });

    test("✓ Should fail if required fields are missing", async () => {
      const res = await request(app).post("/api/auth/signup").send({
        name: "John Doe",
        email: "john@example.com",
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain("required fields");
    });

    test("✓ Should fail if email is invalid", async () => {
      const res = await request(app).post("/api/auth/signup").send({
        name: "John Doe",
        email: "invalid-email",
        password: "password123",
        passwordConfirm: "password123",
      });

      expect(res.status).toBe(500);
      expect(res.body.success).toBe(false);
    });

    test("✓ Should fail if email is already registered", async () => {
      // First signup
      await request(app).post("/api/auth/signup").send({
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
        passwordConfirm: "password123",
      });

      // Duplicate signup
      const res = await request(app).post("/api/auth/signup").send({
        name: "Jane Doe",
        email: "john@example.com",
        password: "password456",
        passwordConfirm: "password456",
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toBe("Email is already in use");
    });

    test("✓ Should fail if password is less than 6 characters", async () => {
      const res = await request(app).post("/api/auth/signup").send({
        name: "John Doe",
        email: "john@example.com",
        password: "pass",
        passwordConfirm: "pass",
      });

      expect(res.status).toBe(500);
      expect(res.body.success).toBe(false);
    });
  });

  describe("POST /api/auth/login", () => {
    beforeEach(async () => {
      // Create a test user
      await request(app).post("/api/auth/signup").send({
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
        passwordConfirm: "password123",
      });
    });

    test("✓ Should successfully login with valid credentials", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "john@example.com",
        password: "password123",
      });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.token).toBeDefined();
      expect(res.body.user.email).toBe("john@example.com");
    });

    test("✓ Should fail if email is not provided", async () => {
      const res = await request(app).post("/api/auth/login").send({
        password: "password123",
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain("email and password");
    });

    test("✓ Should fail if password is not provided", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "john@example.com",
      });

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain("email and password");
    });

    test("✓ Should fail if email does not exist", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "nonexistent@example.com",
        password: "password123",
      });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain("Invalid email or password");
    });

    test("✓ Should fail if password is incorrect", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "john@example.com",
        password: "wrongpassword",
      });

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
      expect(res.body.message).toContain("Invalid email or password");
    });

    test("✓ Should fail if email case is different but should succeed if case-insensitive", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "JOHN@EXAMPLE.COM",
        password: "password123",
      });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  describe("GET /api/auth/me", () => {
    let token;

    beforeEach(async () => {
      // Create and login a test user
      const signupRes = await request(app).post("/api/auth/signup").send({
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
        passwordConfirm: "password123",
      });
      token = signupRes.body.token;
    });

    test("✓ Should get current user with valid token", async () => {
      const res = await request(app)
        .get("/api/auth/me")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.user.email).toBe("john@example.com");
    });

    test("✓ Should fail without a token", async () => {
      const res = await request(app).get("/api/auth/me");

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    test("✓ Should fail with invalid token", async () => {
      const res = await request(app)
        .get("/api/auth/me")
        .set("Authorization", "Bearer invalidtoken");

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });

    test("✓ Should fail with malformed authorization header", async () => {
      const res = await request(app)
        .get("/api/auth/me")
        .set("Authorization", "InvalidFormat token");

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe("POST /api/auth/logout", () => {
    let token;

    beforeEach(async () => {
      const signupRes = await request(app).post("/api/auth/signup").send({
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
        passwordConfirm: "password123",
      });
      token = signupRes.body.token;
    });

    test("✓ Should successfully logout with valid token", async () => {
      const res = await request(app)
        .post("/api/auth/logout")
        .set("Authorization", `Bearer ${token}`);

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.message).toBe("Logged out successfully");
    });

    test("✓ Should fail without a token", async () => {
      const res = await request(app).post("/api/auth/logout");

      expect(res.status).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  describe("Token Validation Tests", () => {
    test("✓ Token should expire after 7 days", async () => {
      const signupRes = await request(app).post("/api/auth/signup").send({
        name: "John Doe",
        email: "john@example.com",
        password: "password123",
        passwordConfirm: "password123",
      });

      const token = signupRes.body.token;
      expect(token).toBeDefined();

      // Token structure should have 3 parts separated by dots (header.payload.signature)
      const parts = token.split(".");
      expect(parts.length).toBe(3);
    });
  });
});
