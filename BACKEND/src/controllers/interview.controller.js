
const pdfParse = require('pdf-parse');

const { generateInterviewReport } = require('../services/ai.service');



async function generateInterviewReport(req , res) {

const resumefile = req.file; // Access the uploaded resume file
const resumeCantent = await pdfParse(req.file.buffer); // Parse the resume content
const { selfDescription, jobDescription } = req.body; // Access self-description and job description from the request body

constinterviewReportByAI = await generateInterviewReport({
    resume: resumeCantent.text,
    selfDescription,
    jobDescription,
  });   
}    

module.exports = { generateInterviewReport };