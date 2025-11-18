import request from "supertest";
import app from "../src/app.js";
import test from 'node:test';
import assert from 'node:assert/strict';

test("Contract sanity - GET /pets returns objects with id, name, tag", async (t) => {
  const res = await request(app).get("/pets");
  assert.equal(res.status, 200);
  const first = res.body[0];
  assert.ok('id' in first, 'object should have id property');
  assert.ok('name' in first, 'object should have name property');
  assert.ok('tag' in first, 'object should have tag property');
});

test("Contract - POST /pets returns Pet schema with id, name, tag", async (t) => {
  const res = await request(app)
    .post("/pets")
    .send({ name: "TestPet", tag: "test" });
  assert.equal(res.status, 201);
  assert.ok('id' in res.body, 'response should have id property');
  assert.ok('name' in res.body, 'response should have name property');
  assert.ok('tag' in res.body, 'response should have tag property');
  assert.equal(typeof res.body.id, 'number', 'id should be a number');
  assert.equal(typeof res.body.name, 'string', 'name should be a string');
  assert.equal(typeof res.body.tag, 'string', 'tag should be a string');
  assert.equal(res.body.name, 'TestPet');
  assert.equal(res.body.tag, 'test');
});
