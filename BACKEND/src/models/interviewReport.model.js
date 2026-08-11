// const mongoose = require('mongoose');
// /**
//  * @description This is the schema for the interview report model. It contains the following fields:
//  * - job discriptin
//  *  resume text 
//  * self description
 
//     Technical question
//     behavioral question
//     skill gap
//     prepration plan 

//  *  */
//     const tachnicalQuestionSchema = new mongoose.Schema({
//     question: {
//         type: String,
//         required: [true, 'Question is required'],
//     },
//      intension: {
//         type: String,
//         required: [true, 'Intension is required'],
//     },  

//     answer: {
//         type: String,
//         required: [true, 'Answer is required'],
//     },

// },{
//     _id: false
// })
// const behavioralQuestionSchema = new mongoose.Schema({
//          question: {
//         type: String,
//         required: [true, 'Question is required'],
//     },
//      intension: {
//         type: String,
//         required: [true, 'Intension is required'],
//     },  

//     answer: {
//         type: String,
//         required: [true, 'Answer is required'],
//     },

// },{
//     _id: false  
// })

// const skillGapSchema = new mongoose.Schema({
//     skill: {
//         type: String,   
//         required: [true, 'Skill is required'],
//     },
//     severity: {
//         type: String,
//         enum: ['low', 'medium', 'high'],
//         required: [true, 'Severity is required'],
//     },
// },{
//     _id: false
// })


// const preprationPlanSchema = new mongoose.Schema({
//     day: {
//         type: Number,
//         required: [true, 'Day is required'],
//     },
//      focous: {
//         type: String,
//         required: [true, 'Focous is required'],
//     },
//     task:[{
//         type: String,
//         required: [true, 'Task is required'],   
//     }],
// })  

//     const interviewReportSchema = new mongoose.Schema({
//         jobDescription: {
//             type: String,
//             required: true,
//         },  
//         resume: {
//             type: String,
//             required: true,
//         },
//         selfDescription: {
//             type: String,
//             required: true,
//         },
//          matchscore: {
//             type: Number,
//             min: 0,
//             max: 100,
//             required: true, 
//         },
//         technicalQuestion: [tachnicalQuestionSchema],
//         behavioralQuestion: [behavioralQuestionSchema],
//         skillGap: [skillGapSchema],
//         preprationPlan: [preprationPlanSchema],
//     }
//     , {
//         timestamps: true,
//     }
//     );

//     const InterviewReport = mongoose.model('InterviewReport', interviewReportSchema);      
//     module.exports = InterviewReport;  








const mongoose = require("mongoose");

/**
 * Interview Report Schema
 */

const technicalQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Question is required"],
    },

    intention: {
      type: String,
      required: [true, "Intention is required"],
    },

    answer: {
      type: String,
      required: [true, "Answer is required"],
    },
  },
  {
    _id: false,
  }
);

const behavioralQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, "Question is required"],
    },

    intention: {
      type: String,
      required: [true, "Intention is required"],
    },

    answer: {
      type: String,
      required: [true, "Answer is required"],
    },
  },
  {
    _id: false,
  }
);

const skillGapSchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: [true, "Skill is required"],
    },

    severity: {
      type: String,
      enum: ["low", "medium", "high"],
      required: [true, "Severity is required"],
    },
  },
  {
    _id: false,
  }
);

const preparationPlanSchema = new mongoose.Schema(
  {
    day: {
      type: Number,
      required: [true, "Day is required"],
    },

    focus: {
      type: String,
      required: [true, "Focus is required"],
    },

    tasks: [
      {
        type: String,
        required: [true, "Task is required"],
      },
    ],
  },
  {
    _id: false,
  }
);

const interviewReportSchema = new mongoose.Schema(
  {
    jobDescription: {
      type: String,
      required: true,
    },

    resume: {
      type: String,
      required: true,
    },

    selfDescription: {
      type: String,
      required: true,
    },

    matchScore: {
      type: Number,
      min: 0,
      max: 100,
      required: true,
    },

    technicalQuestions: [technicalQuestionSchema],

    behavioralQuestions: [behavioralQuestionSchema],

    skillGaps: [skillGapSchema],

    preparationPlan: [preparationPlanSchema],
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",

    },
  },
  {
    timestamps: true,
  }
);

const InterviewReport = mongoose.model(
  "InterviewReport",
  interviewReportSchema
);

module.exports = InterviewReport;