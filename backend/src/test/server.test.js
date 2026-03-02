describe("Tests related to server responses", () => {
  test("server responsds with status code 400 when job title is missing", async () => {
    const response = await fetch("http://localhost:3000/api/interview", {});
    expect(response.status)
      .toBe(400)
      .json({ message: "Job title is required!" });
  });
});
