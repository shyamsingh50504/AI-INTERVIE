
// const{z} = require("zod");
// const {zodToJsonSchema} = require("zod-to-json-schema");




// const ai = new GoogleGenAI({
//   apiKey: process.env.GOOGLE_API_KEY,
// });

// async function invokeGenAI() {

//   try {

//     const response = await ai.models.generateContent({

//       model: "",

//       contents: [
//         {
//           role: "user",
//           parts: [
//             {
//               text: "Hello Gemini!can you explain java script closures with an example?",
//             },
//           ],
//         },
//       ],

//     });

//     console.log(response.text);

//   } catch (error) {

//     console.log(error);

//   }
// }

// const interviewReportSchema = z.object({
//     matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job describe"),
//     technicalQuestions: z.array(z.object({
//         question: z.string().describe("The technical question can be asked in the interview"),
//         intention: z.string().describe("The intention of interviewer behind asking this question"),
//         answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
//     })).describe("Technical questions that can be asked in the interview along with their intention and how to answer them"),
//     behavioralQuestions: z.array(z.object({
//         question: z.string().describe("The technical question can be asked in the interview"),
//         intention: z.string().describe("The intention of interviewer behind asking this question"),
//         answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
//     })).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them"),
//     skillGaps: z.array(z.object({
//         skill: z.string().describe("The skill which the candidate is lacking"),
//         severity: z.enum([ "low", "medium", "high" ]).describe("The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances")
//     })).describe("List of skill gaps in the candidate's profile along with their severity"),
//     preparationPlan: z.array(z.object({
//         day: z.number().describe("The day number in the preparation plan, starting from 1"),
//         focus: z.string().describe("The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc."),
//         tasks: z.array(z.string()).describe("List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.")
//     })).describe("A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively"),
//     title: z.string().describe("The title of the job for which the interview report is generated"),
// })


// async function generateInterviewReport({resume, selfDescription, jobDescription}){ 

//     const prompt = `Based on the following resume, self-description, and job description, please generate an interview report:\n\nResume: ${resume}\n\nSelf-Description: ${selfDescription}\n\nJob-Description: ${jobDescription}`
// const response = await ai.models.generateContent({
//     model: "",
//     contents:prompt,

//     config: {
//         responseMimeType:"application/json",
//         responseSchema: zodToJsonSchema(interviewReportSchema, "InterviewReport")   

//     }
// })
//  console.log(JSON.parse(response.text));
    
// }
// module.exports = {
//   invokeGenAI,
//     interviewReportSchema,
//     generateInterviewReport,
    
// };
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
              text: "Hello Gemini! can you explain JavaScript closures with an example?",
            },
          ],
        },
      ],

    });

    console.log(response.text);

  } catch (error) {

    console.log(error);

  }
}

async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription,
}) {

  try {

    const prompt = `
Based on the following resume, self-description, and job description, generate a professional interview report in JSON format.

Resume:
${JSON.stringify(resume, null, 2)}

Self-Description:
${selfDescription}

Job-Description:
${jobDescription}

Return JSON with:
- matchScore
- technicalQuestions
- behavioralQuestions
- skillGaps
- preparationPlan
- title
`;

    const response = await ai.models.generateContent({

      model: "gemini-2.5-flash",

      contents: prompt,

      config: {

        responseMimeType: "application/json",

      },

    });

    const result = JSON.parse(response.text);

    console.log(result);

    return result;

  } catch (error) {

    console.log(error);

  }
}

module.exports = {

  
  invokeGenAI,
  generateInterviewReport,
 
};






