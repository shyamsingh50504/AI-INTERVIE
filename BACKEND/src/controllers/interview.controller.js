

const pdfParse = require("pdf-parse");
const interviewReportmodel = require("../models/interviewReport.model");
const {
    generateInterviewReport: generateAIInterviewReport,
} = require("../services/ai.service");

async function generateInterviewReport(req, res) {
    try {
        const resumeFile = req.file;

        if (!resumeFile) {
            return res.status(400).json({
                message: "Resume file is required",
            });
        }

        // Parse uploaded PDF resume
            const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText();
        // Get data from request body
        const { selfDescription, jobDescription } = req.body;

        // Generate interview report using AI service
        const interviewReportByAI = await generateAIInterviewReport({
            resume: resumeContent.text,
            selfDescription,
            jobDescription,
        });

        const interviewReport = await interviewReportmodel.create({
          user: req.user._id,
          resume: resumeContent.text,
          selfDescription,
          jobDescription,
        ...interviewReportByAI,  
        });
      
      res.status(201).json({
        message: "Interview report generated successfully",
        interviewReport,
      });  

    }
    catch (error) {
        console.error("Error generating interview report:", error);
        res.status(500).json({
            message: "Server error while generating interview report",
        });
    }
  }

module.exports = {
    generateInterviewReport,
};

