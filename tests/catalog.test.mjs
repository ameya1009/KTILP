import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { COURSES, FAQS, validateCourses, validateFaqs } from "../src/lib/catalog.mjs";

describe("KTILP Course & FAQ Catalog", () => {
  it("exports 7 valid Udemy courses with unique IDs and topics", () => {
    assert.equal(COURSES.length, 7);
    assert.deepEqual(validateCourses(COURSES), { valid: true });
  });

  it("rejects empty catalogs, duplicate course IDs, empty topics, and non-Udemy or non-HTTPS URLs", () => {
    assert.equal(validateCourses([]).valid, false);

    const dup = [COURSES[0], { ...COURSES[1], id: COURSES[0].id }];
    assert.equal(validateCourses(dup).valid, false);

    const noTopics = [{ ...COURSES[0], topics: [] }];
    assert.equal(validateCourses(noTopics).valid, false);

    const badProtocol = [{ ...COURSES[0], url: "http://www.udemy.com/course/test/" }];
    assert.equal(validateCourses(badProtocol).valid, false);

    const wrongHost = [{ ...COURSES[0], url: "https://example.com/course/test/" }];
    assert.equal(validateCourses(wrongHost).valid, false);
  });

  it("exports valid FAQ items and rejects empty or incomplete entries", () => {
    assert.equal(FAQS.length, 4);
    assert.deepEqual(validateFaqs(FAQS), { valid: true });
    assert.equal(validateFaqs([]).valid, false);
    assert.equal(validateFaqs([{ question: "Valid?", answer: "   " }]).valid, false);
  });
});
