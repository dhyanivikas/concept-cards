import type { CourseManifest } from '../../types';

const manifest: CourseManifest = {
  "id": "math-algebra2",
  "subjectId": "math",
  "subjectTitle": "Math",
  "title": "Algebra 2",
  "level": "High school",
  "problemCount": 84,
  "sections": [
    {
      "id": "A",
      "title": "Function concepts",
      "description": "Make sense of inputs, outputs, graphs, and change.",
      "color": "sage",
      "minutes": "5–8 min",
      "art": "functions"
    },
    {
      "id": "B",
      "title": "Linear equations",
      "description": "Keep the balance. Find what makes an equation true.",
      "color": "blue",
      "minutes": "4–6 min",
      "art": "equations"
    },
    {
      "id": "C",
      "title": "Linear inequalities",
      "description": "Think in possibilities, boundaries, and direction.",
      "color": "peach",
      "minutes": "4–6 min",
      "art": "inequalities"
    },
    {
      "id": "D",
      "title": "Linear functions",
      "description": "Connect a steady rate of change to a line.",
      "color": "lavender",
      "minutes": "4–6 min",
      "art": "linear"
    }
  ],
  "skills": {
    "A.1": {
      "title": "Domain and range",
      "sectionId": "A"
    },
    "A.2": {
      "title": "Identify functions",
      "sectionId": "A"
    },
    "A.3": {
      "title": "Evaluate functions",
      "sectionId": "A"
    },
    "A.4": {
      "title": "Find values using function graphs",
      "sectionId": "A"
    },
    "A.5": {
      "title": "Complete a table for a function graph",
      "sectionId": "A"
    },
    "A.6": {
      "title": "Identify graphs: word problems",
      "sectionId": "A"
    },
    "A.7": {
      "title": "Find solutions using a table",
      "sectionId": "A"
    },
    "A.8": {
      "title": "Approximate solutions using a table",
      "sectionId": "A"
    },
    "A.9": {
      "title": "Average rate of change",
      "sectionId": "A"
    },
    "B.1": {
      "title": "Solve linear equations",
      "sectionId": "B"
    },
    "B.2": {
      "title": "Solve linear equations: complete the solution",
      "sectionId": "B"
    },
    "B.3": {
      "title": "Solve linear equations: word problems",
      "sectionId": "B"
    },
    "B.4": {
      "title": "Rearrange multi-variable equations",
      "sectionId": "B"
    },
    "C.1": {
      "title": "Graph inequalities",
      "sectionId": "C"
    },
    "C.2": {
      "title": "Write inequalities from graphs",
      "sectionId": "C"
    },
    "C.3": {
      "title": "Solve linear inequalities",
      "sectionId": "C"
    },
    "C.4": {
      "title": "Graph solutions to linear inequalities",
      "sectionId": "C"
    },
    "D.1": {
      "title": "Find the slope of a linear function",
      "sectionId": "D"
    },
    "D.2": {
      "title": "Graph a linear function",
      "sectionId": "D"
    },
    "D.3": {
      "title": "Write the equation of a linear function",
      "sectionId": "D"
    },
    "D.4": {
      "title": "Linear functions over unit intervals",
      "sectionId": "D"
    }
  }
};

export default manifest;
