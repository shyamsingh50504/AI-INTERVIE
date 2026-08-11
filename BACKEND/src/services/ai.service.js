

const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

async function invokeGenAI() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: "Hello Gemini! Can you explain JavaScript closures with an example?",
            },
          ],
        },
      ],
    });

    console.log(response.text);
  } catch (error) {
    console.error("Gemini Test Error:", error);
  }
}

async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription,
}) {
  try {
    console.log("===== INTERVIEW REPORT INPUT =====");

    console.log("Resume received:", !!resume);
    console.log("Self Description received:", !!selfDescription);
    console.log("Job Description received:", !!jobDescription);

    if (!resume || !selfDescription || !jobDescription) {
      throw new Error(
        "Resume, selfDescription and jobDescription are required."
      );
    }

    const prompt = `
You are an expert technical recruiter and interview preparation assistant.

Analyze the candidate's resume, self-description and job description.

Generate a professional interview preparation report.

CANDIDATE RESUME:
${JSON.stringify(resume, null, 2)}

CANDIDATE SELF DESCRIPTION:
${selfDescription}

JOB DESCRIPTION:
${jobDescription}

Return ONLY valid JSON using exactly this structure:

{
  "matchScore": 0,
  "technicalQuestions": [
    {
      "question": "",
      "intention": "",
      "answer": ""
    }
  ],
  "behavioralQuestions": [
    {
      "question": "",
      "intention": "",
      "answer": ""
    }
  ],
  "skillGaps": [
    {
      "skill": "",
      "severity": "low"
    }
  ],
  "preparationPlan": [
    {
      "day": 1,
      "focus": "",
      "tasks": [
        ""
      ]
    }
  ],
  "title": ""
}

Rules:

- matchScore must be between 0 and 100.
- Generate at least 5 technical questions.
- Generate at least 5 behavioral questions.
- Identify actual skill gaps by comparing the resume with the job description.
- severity must be low, medium or high.
- Create a practical 7-day preparation plan.
- title should be the target job role.
- Do not say that the resume is missing.
- Do not say that the job description is missing.
- Do not say that the self-description is missing.
`;

    console.log("Sending interview report request to Gemini...");

    const response = await ai.models.generateContent({
   
      model: "gemini-3.5-flash-lite",

      contents: prompt,

      config: {
        responseMimeType: "application/json",
      },
    });

    console.log("Gemini response received.");

    let result;

    try {
      result = JSON.parse(response.text);
    } catch (error) {
      console.error("JSON Parse Error:", error);
      console.error("Gemini Raw Response:", response.text);

      throw new Error("Gemini returned invalid JSON.");
    }

    console.log("===== GENERATED INTERVIEW REPORT =====");
    console.dir(result, { depth: null });

    return result;
  } catch (error) {
    console.error("Interview Report Error:", error);

    throw error;
  }
}

module.exports = {
  invokeGenAI,
  generateInterviewReport,
};

