import type { Card } from './types';

// Topic names are internal metadata; fronts show only the problem.
// Stable IDs retain the existing progress history for the same concepts.
const cards: Card[] = [
  {
    "id": "A1-1",
    "skill": "A.1",
    "section": "A",
    "type": "Understand",
    "title": "Domain and range",
    "prompt": "For $(1,4),(2,4),(3,7)$, give the domain and range.",
    "hint": "Collect the first coordinates, then the second coordinates.",
    "answer": "Domain: $\\{1,2,3\\}$. Range: $\\{4,7\\}$.",
    "explanation": "Domain collects inputs; range collects outputs. The repeated output 4 appears once.",
    "takeaway": "List each value once.",
    "graphOnFront": false
  },
  {
    "id": "A1-2",
    "skill": "A.1",
    "section": "A",
    "type": "Understand",
    "title": "Fractions: forbidden inputs",
    "prompt": "Which real input is not allowed in $f(x)=\\frac1{x-2}$?",
    "hint": "What would make the denominator zero?",
    "answer": "$x=2$.",
    "explanation": "At x = 2, the denominator is zero. Every other real input gives a defined output.",
    "takeaway": "A denominator cannot equal zero.",
    "graphOnFront": false
  },
  {
    "id": "A1-3",
    "skill": "A.1",
    "section": "A",
    "type": "Understand",
    "title": "Square roots: check inside",
    "prompt": "What is the real domain of $f(x)=\\sqrt{x-3}$?",
    "hint": "The expression under a real square root must be at least zero.",
    "answer": "$x\\geq3$.",
    "explanation": "The condition $x-3\\geq0$ gives $x\\geq3$. The boundary works because $\\sqrt0=0$.",
    "takeaway": "Include allowed endpoints.",
    "graphOnFront": false
  },
  {
    "id": "A1-4",
    "skill": "A.1",
    "section": "A",
    "type": "Understand",
    "title": "Domain and range on a graph",
    "prompt": "Give the domain and range of the segment shown. Both endpoints are included.",
    "hint": "Imagine its horizontal and vertical shadows.",
    "answer": "Domain: $[-2,3]$. Range: $[-1,4]$.",
    "explanation": "The graph covers x-values from −2 to 3 and y-values from −1 to 4.",
    "takeaway": "Square brackets include the endpoints.",
    "graph": {
      "label": "Closed line segment from negative two, negative one to three, four",
      "lines": [
        {
          "m": 1,
          "b": 1,
          "from": -2,
          "to": 3
        }
      ],
      "points": [
        {
          "x": -2,
          "y": -1
        },
        {
          "x": 3,
          "y": 4
        }
      ]
    },
    "graphOnFront": true
  },
  {
    "id": "A2-1",
    "skill": "A.2",
    "section": "A",
    "type": "Understand",
    "title": "One input, one output",
    "prompt": "Is $\\{(1,2),(1,5),(3,6)\\}$ a function?",
    "hint": "Check the outputs assigned to input 1.",
    "answer": "No.",
    "explanation": "Input 1 has two different outputs, 2 and 5. A function assigns exactly one output to each allowed input.",
    "takeaway": "One input cannot have conflicting outputs.",
    "graphOnFront": false
  },
  {
    "id": "A2-2",
    "skill": "A.2",
    "section": "A",
    "type": "Understand",
    "title": "Outputs may repeat",
    "prompt": "Is $\\{(1,4),(2,4),(3,4)\\}$ a function?",
    "hint": "Check each input separately.",
    "answer": "Yes.",
    "explanation": "Each input has exactly one output. Different inputs are allowed to share the output 4.",
    "takeaway": "Repeated outputs are fine.",
    "graphOnFront": false
  },
  {
    "id": "A2-3",
    "skill": "A.2",
    "section": "A",
    "type": "Understand",
    "title": "The vertical line test",
    "prompt": "A vertical line meets a graph at two points. Is the graph a function of x?",
    "hint": "Those two points have the same x-coordinate.",
    "answer": "No.",
    "explanation": "The same input has two different outputs. That breaks the function rule.",
    "takeaway": "The vertical line test checks one output per input.",
    "graphOnFront": false
  },
  {
    "id": "A2-4",
    "skill": "A.2",
    "section": "A",
    "type": "Understand",
    "title": "A constant is still a function",
    "prompt": "For the graph shown, is y a function of x? What is the output at x = −4?",
    "hint": "Read the line's height at that input.",
    "answer": "Yes; the output is 3.",
    "explanation": "Every x has one output, always 3. A function may be constant.",
    "takeaway": "A function does not have to change.",
    "graph": {
      "label": "Horizontal line y equals three",
      "lines": [
        {
          "m": 0,
          "b": 3
        }
      ]
    },
    "graphOnFront": true
  },
  {
    "id": "A3-1",
    "skill": "A.3",
    "section": "A",
    "type": "Understand",
    "title": "Substitute the whole input",
    "prompt": "If $f(x)=2x^2-3$, find $f(-2)$.",
    "hint": "Substitute the whole input in parentheses.",
    "answer": "$f(-2)=5$.",
    "explanation": "$2(-2)^2-3=2(4)-3=5$. The square includes the negative sign inside parentheses.",
    "takeaway": "Keep negative inputs together.",
    "graphOnFront": false
  },
  {
    "id": "A3-2",
    "skill": "A.3",
    "section": "A",
    "type": "Understand",
    "title": "Read function notation",
    "prompt": "$f(5)=12$. Which number is the input, and which is the output?",
    "hint": "The input is inside the parentheses.",
    "answer": "Input: 5. Output: 12.",
    "explanation": "The notation says that feeding 5 into rule f produces 12.",
    "takeaway": "Function notation does not mean multiplication.",
    "graphOnFront": false
  },
  {
    "id": "A3-3",
    "skill": "A.3",
    "section": "A",
    "type": "Understand",
    "title": "An expression as input",
    "prompt": "If $f(x)=2x$, simplify $f(a+1)$.",
    "hint": "Replace x with the entire expression a + 1.",
    "answer": "$2a+2$.",
    "explanation": "$f(a+1)=2(a+1)=2a+2$. Both parts of the input are multiplied by 2.",
    "takeaway": "Substitute the whole input before simplifying.",
    "graphOnFront": false
  },
  {
    "id": "A3-4",
    "skill": "A.3",
    "section": "A",
    "type": "Understand",
    "title": "Undefined is not zero",
    "prompt": "For $f(x)=\\frac4{x+1}$, is $f(-1)$ zero or undefined?",
    "hint": "Check the denominator.",
    "answer": "Undefined.",
    "explanation": "At x = −1 the denominator is zero. Division by zero gives no real output.",
    "takeaway": "Undefined is different from zero.",
    "graphOnFront": false
  },
  {
    "id": "A4-1",
    "skill": "A.4",
    "section": "A",
    "type": "Understand",
    "title": "Read an output from a graph",
    "prompt": "Using the graph, find $f(2)$.",
    "hint": "Start at x = 2 and read the graph's height.",
    "answer": "$f(2)=3$.",
    "explanation": "The point $(2,3)$ is on the graph: input 2 gives output 3.",
    "takeaway": "Read the y-value at the given x.",
    "graph": {
      "label": "Line y equals x plus one with point two, three",
      "lines": [
        {
          "m": 1,
          "b": 1
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 3,
          "label": "(2, 3)"
        }
      ]
    },
    "graphOnFront": true
  },
  {
    "id": "A4-2",
    "skill": "A.4",
    "section": "A",
    "type": "Understand",
    "title": "Read an input from a graph",
    "prompt": "Using the graph, which x satisfies $f(x)=3$?",
    "hint": "Find height 3, then read its input.",
    "answer": "$x=2$.",
    "explanation": "The graph reaches y = 3 at $(2,3)$. The solution is the input 2.",
    "takeaway": "A target output asks for an input.",
    "graph": {
      "label": "Line y equals x plus one with point two, three",
      "lines": [
        {
          "m": 1,
          "b": 1
        }
      ],
      "points": [
        {
          "x": 2,
          "y": 3,
          "label": "(2, 3)"
        }
      ]
    },
    "graphOnFront": true
  },
  {
    "id": "A4-3",
    "skill": "A.4",
    "section": "A",
    "type": "Understand",
    "title": "Keep coordinates in order",
    "prompt": "A graph contains $(-2,4)$. Complete: $f(\\square)=\\square$.",
    "hint": "A point is written (input, output).",
    "answer": "$f(-2)=4$.",
    "explanation": "The first coordinate is the input and the second is the output.",
    "takeaway": "Keep coordinate order unchanged.",
    "graphOnFront": false
  },
  {
    "id": "A4-4",
    "skill": "A.4",
    "section": "A",
    "type": "Understand",
    "title": "X-intercepts are zeros",
    "prompt": "The graph crosses the x-axis at $(3,0)$. Find $f(3)$.",
    "hint": "Every point on the x-axis has y = 0.",
    "answer": "$f(3)=0$.",
    "explanation": "The point gives input 3 and output 0. Thus 3 is a zero of the function.",
    "takeaway": "An x-intercept marks a zero output.",
    "graphOnFront": false
  },
  {
    "id": "A5-1",
    "skill": "A.5",
    "section": "A",
    "type": "Understand",
    "title": "A table is a list of points",
    "prompt": "Using the graph, give the outputs for x = 0 and x = 2.",
    "hint": "Read the height at each input.",
    "answer": "At 0: 1. At 2: 5.",
    "explanation": "The graph contains $(0,1)$ and $(2,5)$, giving those two table rows.",
    "takeaway": "Each table row is a point on the graph.",
    "graph": {
      "label": "Line y equals two x plus one with three table points",
      "lines": [
        {
          "m": 2,
          "b": 1
        }
      ],
      "points": [
        {
          "x": -1,
          "y": -1
        },
        {
          "x": 0,
          "y": 1
        },
        {
          "x": 2,
          "y": 5
        }
      ]
    },
    "graphOnFront": true
  },
  {
    "id": "A5-2",
    "skill": "A.5",
    "section": "A",
    "type": "Understand",
    "title": "Signs belong to coordinates",
    "prompt": "Copy the point $(2,-3)$ into a table row: x = ?, y = ?.",
    "hint": "Keep both coordinates and their signs.",
    "answer": "x = 2, y = −3.",
    "explanation": "The first coordinate goes in the x column; the second goes in the y column.",
    "takeaway": "Negative outputs lie below the x-axis.",
    "graphOnFront": false
  },
  {
    "id": "A5-3",
    "skill": "A.5",
    "section": "A",
    "type": "Understand",
    "title": "Horizontal graph, constant table",
    "prompt": "For the graph $y=-2$, what outputs belong at x = 0 and x = 4?",
    "hint": "A horizontal line stays at one height.",
    "answer": "Both outputs are −2.",
    "explanation": "The value of y stays −2 while x changes.",
    "takeaway": "Horizontal graph, constant outputs.",
    "graphOnFront": false
  },
  {
    "id": "A5-4",
    "skill": "A.5",
    "section": "A",
    "type": "Understand",
    "title": "Open and filled dots",
    "prompt": "At x = 1, a graph has an open dot at y = 2 and a filled dot at y = 4. Find $f(1)$.",
    "hint": "Which dot includes a point on the graph?",
    "answer": "$f(1)=4$.",
    "explanation": "The filled point belongs to the graph. The open point is excluded.",
    "takeaway": "Use the included point for the function value.",
    "graphOnFront": false
  },
  {
    "id": "A6-1",
    "skill": "A.6",
    "section": "A",
    "type": "Understand",
    "title": "Read a flat section",
    "prompt": "A distance-from-home graph is flat for 2 minutes. Does the distance from home change?",
    "hint": "Focus on the vertical-axis quantity.",
    "answer": "No.",
    "explanation": "A flat section means the measured distance stays constant. The person might be resting or moving at a fixed distance from home.",
    "takeaway": "Read exactly what the axis measures.",
    "graphOnFront": false
  },
  {
    "id": "A6-2",
    "skill": "A.6",
    "section": "A",
    "type": "Understand",
    "title": "Read a falling section",
    "prompt": "A distance-from-home versus time graph slopes downward. Is the person getting closer to home or farther away?",
    "hint": "The distance value decreases as time passes.",
    "answer": "Closer to home.",
    "explanation": "Lower y-values mean a smaller distance from home.",
    "takeaway": "Distance from home is different from total distance traveled.",
    "graphOnFront": false
  },
  {
    "id": "A6-3",
    "skill": "A.6",
    "section": "A",
    "type": "Understand",
    "title": "Height versus slope",
    "prompt": "Two rising straight distance-from-home graphs use the same scales. Which has the faster increase: slope 1 or slope 3?",
    "hint": "Compare distance change per time unit.",
    "answer": "The graph with slope 3.",
    "explanation": "Its distance from home increases by 3 units per time unit, instead of 1.",
    "takeaway": "Compare slope, not height.",
    "graphOnFront": false
  },
  {
    "id": "A6-4",
    "skill": "A.6",
    "section": "A",
    "type": "Understand",
    "title": "A starting fee on a graph",
    "prompt": "A taxi fare is 4 dollars plus 2 dollars per mile. Does its fare graph pass through $(0,0)$?",
    "hint": "What does the fare rule give at zero miles?",
    "answer": "No; it starts at $(0,4)$.",
    "explanation": "The fixed fee is already 4 dollars before adding any mileage charge.",
    "takeaway": "A starting amount creates a vertical intercept.",
    "graphOnFront": false
  },
  {
    "id": "A7-1",
    "skill": "A.7",
    "section": "A",
    "type": "Understand",
    "title": "Find a zero in a table",
    "prompt": "A table gives $f(0)=2$, $f(1)=0$, $f(2)=3$. Which listed x solves $f(x)=0$?",
    "hint": "Find zero in the outputs.",
    "answer": "$x=1$.",
    "explanation": "The row with input 1 has output zero.",
    "takeaway": "Match the target output, then read its input.",
    "graphOnFront": false
  },
  {
    "id": "A7-2",
    "skill": "A.7",
    "section": "A",
    "type": "Understand",
    "title": "When two functions agree",
    "prompt": "At x = 0, f = 1 and g = 4. At x = 1, f = 3 and g = 3. Which listed x solves $f(x)=g(x)$?",
    "hint": "Compare the outputs at the same input.",
    "answer": "$x=1$.",
    "explanation": "Both functions give output 3 at input 1.",
    "takeaway": "The two outputs must match in the same row.",
    "graphOnFront": false
  },
  {
    "id": "A7-3",
    "skill": "A.7",
    "section": "A",
    "type": "Understand",
    "title": "Target output, missing input",
    "prompt": "A table gives $f(3)=8$. Give one solution of $f(x)=8$.",
    "hint": "The target 8 is already the output.",
    "answer": "$x=3$.",
    "explanation": "Input 3 is known to produce the target output 8.",
    "takeaway": "The solution is an input, not the target output.",
    "graphOnFront": false
  },
  {
    "id": "A7-4",
    "skill": "A.7",
    "section": "A",
    "type": "Understand",
    "title": "A table has limits",
    "prompt": "Only $f(0)=1$ and $f(1)=2$ are known. Must $f(2)=3$?",
    "hint": "Were you told the function is linear?",
    "answer": "No.",
    "explanation": "Both $f(x)=x+1$ and $f(x)=x^2+1$ fit the two rows, but they give different outputs at x = 2.",
    "takeaway": "A few rows do not prove a rule for all inputs.",
    "graphOnFront": false
  },
  {
    "id": "A8-1",
    "skill": "A.8",
    "section": "A",
    "type": "Understand",
    "title": "Bracket a zero",
    "prompt": "A continuous function has $f(1.4)=-0.1$ and $f(1.5)=0.1$. Between which inputs must a zero lie?",
    "hint": "The output changes from negative to positive.",
    "answer": "Between 1.4 and 1.5.",
    "explanation": "A continuous graph must pass through zero to go from below the axis to above it.",
    "takeaway": "A sign change brackets a zero when continuity is known.",
    "graphOnFront": false
  },
  {
    "id": "A8-2",
    "skill": "A.8",
    "section": "A",
    "type": "Understand",
    "title": "Tighten an estimate",
    "prompt": "A continuous function has $f(2.30)=-0.2$, $f(2.31)=-0.01$, $f(2.32)=0.1$. Give the narrowest displayed bracket for a zero.",
    "hint": "Choose the nearest inputs with opposite output signs.",
    "answer": "Between 2.31 and 2.32.",
    "explanation": "Those outputs lie on opposite sides of zero across an interval only 0.01 wide.",
    "takeaway": "A narrower bracket locates a zero more closely.",
    "graphOnFront": false
  },
  {
    "id": "A8-3",
    "skill": "A.8",
    "section": "A",
    "type": "Understand",
    "title": "Approximate versus exact",
    "prompt": "$f(1.41)=-0.01$. Is 1.41 an exact zero of f?",
    "hint": "What must an exact zero produce?",
    "answer": "No.",
    "explanation": "Its output is close to zero but is not zero.",
    "takeaway": "Use approximation language when equality is not exact.",
    "graphOnFront": false
  },
  {
    "id": "A8-4",
    "skill": "A.8",
    "section": "A",
    "type": "Understand",
    "title": "No sign change is not proof",
    "prompt": "$f(-1)=1$ and $f(1)=1$. Could f still have a zero between −1 and 1?",
    "hint": "Try thinking about $f(x)=x^2$.",
    "answer": "Yes.",
    "explanation": "For $f(x)=x^2$, both given outputs are 1, but $f(0)=0$.",
    "takeaway": "Samples can miss a graph touching zero between them.",
    "graphOnFront": false
  },
  {
    "id": "A9-1",
    "skill": "A.9",
    "section": "A",
    "type": "Understand",
    "title": "Average rate of change",
    "prompt": "A function's output rises from 2 to 8 as x goes from 1 to 3. Find its average rate of change.",
    "hint": "Divide output change by input change.",
    "answer": "3 output units per input unit.",
    "explanation": "$\\frac{8-2}{3-1}=\\frac62=3$.",
    "takeaway": "Average rate = output change divided by input change.",
    "graphOnFront": false
  },
  {
    "id": "A9-2",
    "skill": "A.9",
    "section": "A",
    "type": "Understand",
    "title": "Average does not mean constant",
    "prompt": "For $f(x)=x^2$, find the average rate of change from x = 1 to x = 3.",
    "hint": "Use outputs 1 and 9 at the endpoints.",
    "answer": "4.",
    "explanation": "$\\frac{9-1}{3-1}=4$. This summarizes the interval even though the graph is curved.",
    "takeaway": "An average rate need not be constant inside the interval.",
    "graphOnFront": false
  },
  {
    "id": "A9-3",
    "skill": "A.9",
    "section": "A",
    "type": "Understand",
    "title": "Keep endpoint order consistent",
    "prompt": "To calculate average rate, complete: $\\frac{f(5)-f(2)}{\\square}$.",
    "hint": "Use the same endpoint order in both differences.",
    "answer": "$5-2$, or 3.",
    "explanation": "The numerator changes from input 2 to input 5, so the denominator must do the same.",
    "takeaway": "Reversing only one difference changes the sign incorrectly.",
    "graphOnFront": false
  },
  {
    "id": "A9-4",
    "skill": "A.9",
    "section": "A",
    "type": "Understand",
    "title": "Units and the sign",
    "prompt": "A tank drops from 10 to 4 liters in 2 minutes. Find its average rate of volume change.",
    "hint": "Use final volume minus initial volume.",
    "answer": "−3 liters per minute.",
    "explanation": "$\\frac{4-10}{2}=-3$. The negative sign records decreasing volume.",
    "takeaway": "Include units and interpret the sign.",
    "graphOnFront": false
  },
  {
    "id": "B1-1",
    "skill": "B.1",
    "section": "B",
    "type": "Understand",
    "title": "Keep the balance",
    "prompt": "Solve $2x+5=13$.",
    "hint": "Subtract 5 from both sides, then divide by 2.",
    "answer": "$x=4$.",
    "explanation": "$2x=8$, so $x=4$. Each operation keeps the two sides equal.",
    "takeaway": "Keep the equation balanced.",
    "graphOnFront": false
  },
  {
    "id": "B1-2",
    "skill": "B.1",
    "section": "B",
    "type": "Understand",
    "title": "Variables on both sides",
    "prompt": "Solve $2(x+1)=x+5$.",
    "hint": "Expand the parentheses first.",
    "answer": "$x=3$.",
    "explanation": "$2x+2=x+5$, so subtracting x and 2 gives $x=3$.",
    "takeaway": "Distribute before collecting terms.",
    "graphOnFront": false
  },
  {
    "id": "B1-3",
    "skill": "B.1",
    "section": "B",
    "type": "Understand",
    "title": "A contradiction: no solution",
    "prompt": "Does $2x+3=2x+7$ have one solution, no solution, or all real solutions?",
    "hint": "Subtract 2x from both sides.",
    "answer": "No solution.",
    "explanation": "It leaves $3=7$, which is false for every x.",
    "takeaway": "A contradiction means no solution.",
    "graphOnFront": false
  },
  {
    "id": "B1-4",
    "skill": "B.1",
    "section": "B",
    "type": "Understand",
    "title": "An identity: every input works",
    "prompt": "Does $2(x+3)=2x+6$ hold for one x or every real x?",
    "hint": "Expand the left side.",
    "answer": "Every real x.",
    "explanation": "Both sides become the identical expression $2x+6$.",
    "takeaway": "An identity holds for every allowed input.",
    "graphOnFront": false
  },
  {
    "id": "B2-1",
    "skill": "B.2",
    "section": "B",
    "type": "Understand",
    "title": "Undo operations",
    "prompt": "Fill the steps: $4x-7=9$, then $4x=\\square$, then $x=\\square$.",
    "hint": "Undo subtraction before multiplication.",
    "answer": "16, then 4.",
    "explanation": "Add 7 to both sides, then divide both sides by 4.",
    "takeaway": "Inverse operations isolate the variable.",
    "graphOnFront": false
  },
  {
    "id": "B2-2",
    "skill": "B.2",
    "section": "B",
    "type": "Understand",
    "title": "Distribute to every term",
    "prompt": "Complete: $2(x+3)=2x+\\square$.",
    "hint": "The 2 multiplies both terms inside.",
    "answer": "6.",
    "explanation": "$2\\times x+2\\times3=2x+6$.",
    "takeaway": "Distribute to every term, including its sign.",
    "graphOnFront": false
  },
  {
    "id": "B2-3",
    "skill": "B.2",
    "section": "B",
    "type": "Understand",
    "title": "Equivalent equations",
    "prompt": "Do $3x=12$ and $x=4$ have the same solution?",
    "hint": "Can a reversible step connect them?",
    "answer": "Yes.",
    "explanation": "Dividing both sides of $3x=12$ by 3 gives $x=4$; multiplying by 3 returns the original equation.",
    "takeaway": "Reversible steps preserve the solution set.",
    "graphOnFront": false
  },
  {
    "id": "B2-4",
    "skill": "B.2",
    "section": "B",
    "type": "Understand",
    "title": "Undo a fraction",
    "prompt": "Solve $\\frac x3+2=5$.",
    "hint": "Subtract 2 before undoing division by 3.",
    "answer": "$x=9$.",
    "explanation": "$\\frac x3=3$, so multiplying both sides by 3 gives $x=9$.",
    "takeaway": "Undo division with multiplication.",
    "graphOnFront": false
  },
  {
    "id": "B3-1",
    "skill": "B.3",
    "section": "B",
    "type": "Understand",
    "title": "Fixed amount plus rate",
    "prompt": "A club charges 2 dollars to join and 3 dollars per visit. You pay 11 dollars. How many visits?",
    "hint": "Remove the one-time fee first.",
    "answer": "3 visits.",
    "explanation": "$2+3v=11$ gives $3v=9$, so $v=3$.",
    "takeaway": "Total = fixed fee + rate × quantity.",
    "graphOnFront": false
  },
  {
    "id": "B3-2",
    "skill": "B.3",
    "section": "B",
    "type": "Understand",
    "title": "Translate relationships first",
    "prompt": "A rectangle has width w, length w + 1 and perimeter 10. Find w.",
    "hint": "Count two widths and two lengths.",
    "answer": "$w=2$.",
    "explanation": "$2w+2(w+1)=10$ gives $4w+2=10$, so $w=2$.",
    "takeaway": "Translate the length relationship before calculating.",
    "graphOnFront": false
  },
  {
    "id": "B3-3",
    "skill": "B.3",
    "section": "B",
    "type": "Understand",
    "title": "Let units guide the operation",
    "prompt": "You earn 5 dollars per hour. How many hours earn 20 dollars?",
    "hint": "Rate multiplied by hours gives total pay.",
    "answer": "4 hours.",
    "explanation": "$5h=20$, so $h=4$. Dollars per hour × hours gives dollars.",
    "takeaway": "Units help choose the operation.",
    "graphOnFront": false
  },
  {
    "id": "B3-4",
    "skill": "B.3",
    "section": "B",
    "type": "Understand",
    "title": "Check the story, too",
    "prompt": "An equation gives −2 tickets as the number bought. Is that a possible purchase?",
    "hint": "A ticket count cannot be negative.",
    "answer": "No.",
    "explanation": "The result conflicts with the situation. Recheck the equation and the given information.",
    "takeaway": "An algebraic answer must also make sense in context.",
    "graphOnFront": false
  },
  {
    "id": "B4-1",
    "skill": "B.4",
    "section": "B",
    "type": "Understand",
    "title": "Rearrange a formula",
    "prompt": "Rearrange $A=lw$ to make w the subject. Assume $l\\ne0$.",
    "hint": "Undo multiplication by l.",
    "answer": "$w=\\frac Al$.",
    "explanation": "Divide both sides by l. The condition excludes division by zero.",
    "takeaway": "State restrictions when dividing by a variable expression.",
    "graphOnFront": false
  },
  {
    "id": "B4-2",
    "skill": "B.4",
    "section": "B",
    "type": "Understand",
    "title": "Keep the difference together",
    "prompt": "Rearrange $y=2x+1$ to make x the subject.",
    "hint": "Subtract 1, then divide by 2.",
    "answer": "$x=\\frac{y-1}{2}$.",
    "explanation": "$y-1=2x$, so divide the entire difference by 2.",
    "takeaway": "Keep the whole numerator together.",
    "graphOnFront": false
  },
  {
    "id": "B4-3",
    "skill": "B.4",
    "section": "B",
    "type": "Understand",
    "title": "Reverse the operations",
    "prompt": "Rearrange $C=2(F-3)$ to make F the subject.",
    "hint": "Divide by 2 before undoing subtraction.",
    "answer": "$F=\\frac C2+3$.",
    "explanation": "First $\\frac C2=F-3$; then add 3 to both sides.",
    "takeaway": "Undo the operations in reverse order.",
    "graphOnFront": false
  },
  {
    "id": "B4-4",
    "skill": "B.4",
    "section": "B",
    "type": "Understand",
    "title": "Divide the whole numerator",
    "prompt": "Rearrange $P=2l+2w$ to make l the subject.",
    "hint": "Subtract 2w, then divide by 2.",
    "answer": "$l=\\frac{P-2w}{2}=\\frac P2-w$.",
    "explanation": "Both terms in the numerator are divided by 2.",
    "takeaway": "Division applies to the whole sum or difference.",
    "graphOnFront": false
  },
  {
    "id": "C1-1",
    "skill": "C.1",
    "section": "C",
    "type": "Understand",
    "title": "Open circle: boundary excluded",
    "prompt": "Describe the number-line graph of $x<3$.",
    "hint": "Decide whether 3 is included and which values are smaller.",
    "answer": "Open circle at 3; shade left.",
    "explanation": "The strict comparison excludes 3 and includes every smaller real number.",
    "takeaway": "Strict comparison → open boundary.",
    "graph": {
      "kind": "numberline",
      "label": "Open circle at three, shaded left",
      "interval": {
        "boundary": 3,
        "direction": "left",
        "closed": false
      }
    },
    "graphOnFront": false
  },
  {
    "id": "C1-2",
    "skill": "C.1",
    "section": "C",
    "type": "Understand",
    "title": "Filled circle: boundary included",
    "prompt": "Describe the number-line graph of $x\\geq-2$.",
    "hint": "Check the equality part and the larger-number direction.",
    "answer": "Filled circle at −2; shade right.",
    "explanation": "The equality includes −2; larger values lie to its right.",
    "takeaway": "“Or equal to” includes the boundary.",
    "graph": {
      "kind": "numberline",
      "label": "Filled circle at negative two, shaded right",
      "interval": {
        "boundary": -2,
        "direction": "right",
        "closed": true
      }
    },
    "graphOnFront": false
  },
  {
    "id": "C1-3",
    "skill": "C.1",
    "section": "C",
    "type": "Understand",
    "title": "Choose the shaded direction",
    "prompt": "For $x>-1$, should shading go left or right of −1?",
    "hint": "Try the value zero.",
    "answer": "Right.",
    "explanation": "Zero satisfies the inequality and lies to the right of −1.",
    "takeaway": "A test value can confirm the shaded direction.",
    "graphOnFront": false
  },
  {
    "id": "C1-4",
    "skill": "C.1",
    "section": "C",
    "type": "Understand",
    "title": "A ray is a whole set",
    "prompt": "Does $x\\leq2$ include 1.5, or only whole numbers?",
    "hint": "Shading includes the values between tick marks.",
    "answer": "It includes 1.5.",
    "explanation": "$1.5\\leq2$ is true. A shaded ray includes all real values in that region.",
    "takeaway": "An inequality can have infinitely many real solutions.",
    "graphOnFront": false
  },
  {
    "id": "C2-1",
    "skill": "C.2",
    "section": "C",
    "type": "Understand",
    "title": "Read a number-line graph",
    "prompt": "Write the inequality shown by this number line.",
    "hint": "Read the boundary, circle and shaded side.",
    "answer": "$x\\leq1$.",
    "explanation": "The filled circle includes 1; leftward shading includes smaller numbers.",
    "takeaway": "Read boundary, inclusion and direction.",
    "graph": {
      "kind": "numberline",
      "label": "Filled circle at one, shaded left",
      "interval": {
        "boundary": 1,
        "direction": "left",
        "closed": true
      }
    },
    "graphOnFront": true
  },
  {
    "id": "C2-2",
    "skill": "C.2",
    "section": "C",
    "type": "Understand",
    "title": "Open circle, shaded right",
    "prompt": "Write the inequality: open circle at −3, shaded right.",
    "hint": "Open excludes the boundary; right means greater.",
    "answer": "$x>-3$.",
    "explanation": "The set contains numbers larger than −3 without including −3.",
    "takeaway": "Match the symbol to the shaded set.",
    "graphOnFront": false
  },
  {
    "id": "C2-3",
    "skill": "C.2",
    "section": "C",
    "type": "Understand",
    "title": "Check with a shaded value",
    "prompt": "Write the inequality: filled circle at 4, shaded right.",
    "hint": "The value 5 should satisfy your inequality.",
    "answer": "$x\\geq4$.",
    "explanation": "The filled circle includes 4, and shading right includes every larger value.",
    "takeaway": "Check with a value inside the shading.",
    "graphOnFront": false
  },
  {
    "id": "C2-4",
    "skill": "C.2",
    "section": "C",
    "type": "Understand",
    "title": "Swap sides, reverse the symbol",
    "prompt": "Rewrite $2>x$ with x on the left.",
    "hint": "Keep the same comparison in words.",
    "answer": "$x<2$.",
    "explanation": "Both forms say x is smaller than 2.",
    "takeaway": "Swap sides and reverse the comparison symbol.",
    "graphOnFront": false
  },
  {
    "id": "C3-1",
    "skill": "C.3",
    "section": "C",
    "type": "Understand",
    "title": "Solve while preserving order",
    "prompt": "Solve $3x+2<8$.",
    "hint": "Subtract 2, then divide by positive 3.",
    "answer": "$x<2$.",
    "explanation": "$3x<6$, then $x<2$. Positive division preserves the direction.",
    "takeaway": "Matching addition and positive scaling preserve order.",
    "graphOnFront": false
  },
  {
    "id": "C3-2",
    "skill": "C.3",
    "section": "C",
    "type": "Understand",
    "title": "Why the inequality reverses",
    "prompt": "Solve $-2x<6$.",
    "hint": "Dividing by a negative reverses the comparison.",
    "answer": "$x>-3$.",
    "explanation": "Divide both sides by −2 and reverse < to >. For instance, x = 0 satisfies the original inequality.",
    "takeaway": "Negative scaling reverses numerical order.",
    "graphOnFront": false
  },
  {
    "id": "C3-3",
    "skill": "C.3",
    "section": "C",
    "type": "Understand",
    "title": "Operations decide the rule",
    "prompt": "Solve $x-4<2$. Does the inequality sign reverse?",
    "hint": "You only need to add 4 to both sides.",
    "answer": "$x<6$; no reversal.",
    "explanation": "Adding the same number to both sides preserves order.",
    "takeaway": "A term “moving across” is not the rule for reversing the sign.",
    "graphOnFront": false
  },
  {
    "id": "C3-4",
    "skill": "C.3",
    "section": "C",
    "type": "Understand",
    "title": "Reverse without losing equality",
    "prompt": "Solve $5-2x\\geq11$.",
    "hint": "Subtract 5, then divide by −2.",
    "answer": "$x\\leq-3$.",
    "explanation": "$-2x\\geq6$. Negative division reverses the direction while keeping equality.",
    "takeaway": "Reversing ≥ gives ≤.",
    "graphOnFront": false
  },
  {
    "id": "C4-1",
    "skill": "C.4",
    "section": "C",
    "type": "Understand",
    "title": "Solve first, then graph",
    "prompt": "Solve $2x+1\\leq7$ and describe its number-line graph.",
    "hint": "Solve first, then decide inclusion and direction.",
    "answer": "$x\\leq3$: filled circle at 3, shaded left.",
    "explanation": "Subtract 1 and divide by positive 2. Equality includes the endpoint.",
    "takeaway": "Algebra finds the boundary; the final comparison determines the graph.",
    "graph": {
      "kind": "numberline",
      "label": "Filled circle at three, shaded left",
      "interval": {
        "boundary": 3,
        "direction": "left",
        "closed": true
      }
    },
    "graphOnFront": false
  },
  {
    "id": "C4-2",
    "skill": "C.4",
    "section": "C",
    "type": "Understand",
    "title": "A negative coefficient, then a graph",
    "prompt": "Solve $-3x>6$ and describe its number-line graph.",
    "hint": "Reverse the comparison when dividing by −3.",
    "answer": "$x<-2$: open circle at −2, shaded left.",
    "explanation": "The negative divisor reverses > into <. The strict comparison excludes −2.",
    "takeaway": "Graph the final inequality, not the original symbol.",
    "graphOnFront": false
  },
  {
    "id": "C4-3",
    "skill": "C.4",
    "section": "C",
    "type": "Understand",
    "title": "Check the boundary",
    "prompt": "For $4x-1<7$, should the circle at the boundary 2 be open or filled?",
    "hint": "Substitute x = 2 into the original inequality.",
    "answer": "Open.",
    "explanation": "At x = 2, the comparison is $7<7$, which is false.",
    "takeaway": "Include an endpoint only when it satisfies the original inequality.",
    "graphOnFront": false
  },
  {
    "id": "C4-4",
    "skill": "C.4",
    "section": "C",
    "type": "Understand",
    "title": "All real numbers—or none",
    "prompt": "Which inequality has all real solutions: $x+2<x+5$ or $x+2>x+5$?",
    "hint": "Subtract x from both sides of each.",
    "answer": "$x+2<x+5$. The other has no solution.",
    "explanation": "The first leaves the true statement $2<5$; the second leaves the false statement $2>5$.",
    "takeaway": "After cancellation, a true constant comparison means all reals; a false one means none.",
    "graphOnFront": false
  },
  {
    "id": "D1-1",
    "skill": "D.1",
    "section": "D",
    "type": "Understand",
    "title": "Slope: change per input unit",
    "prompt": "A line rises 6 units while x increases by 2. Find its slope.",
    "hint": "Divide rise by run.",
    "answer": "3.",
    "explanation": "$m=\\frac62=3$: the output rises 3 for every input increase of 1.",
    "takeaway": "Slope is output change per input unit.",
    "graphOnFront": false
  },
  {
    "id": "D1-2",
    "skill": "D.1",
    "section": "D",
    "type": "Understand",
    "title": "Slope from two points",
    "prompt": "Find the slope through $(1,5)$ and $(3,1)$.",
    "hint": "Use the same point order in both differences.",
    "answer": "−2.",
    "explanation": "$m=\\frac{1-5}{3-1}=\\frac{-4}{2}=-2$.",
    "takeaway": "Negative slope falls as you move right.",
    "graphOnFront": false
  },
  {
    "id": "D1-3",
    "skill": "D.1",
    "section": "D",
    "type": "Understand",
    "title": "Horizontal versus vertical",
    "prompt": "Give the slope of a horizontal line and of a vertical line.",
    "hint": "Compare zero rise with zero run.",
    "answer": "Horizontal: 0. Vertical: undefined.",
    "explanation": "No rise gives a zero ratio. No run would require division by zero.",
    "takeaway": "Zero slope and undefined slope are different.",
    "graphOnFront": false
  },
  {
    "id": "D1-4",
    "skill": "D.1",
    "section": "D",
    "type": "Understand",
    "title": "Slope in a function rule",
    "prompt": "For $f(x)=7-3x$, how much does the output change when x increases by 1?",
    "hint": "Look at the coefficient of x, including its sign.",
    "answer": "It decreases by 3.",
    "explanation": "The coefficient −3 is the constant change per input unit.",
    "takeaway": "The constant 7 sets the starting output, not the rate.",
    "graphOnFront": false
  },
  {
    "id": "D2-1",
    "skill": "D.2",
    "section": "D",
    "type": "Understand",
    "title": "Graph from intercept and slope",
    "prompt": "To graph $y=2x-1$, give the y-intercept and one more point.",
    "hint": "Start at x = 0, then use the slope.",
    "answer": "For example, $(0,-1)$ and $(1,1)$.",
    "explanation": "At x = 0, y = −1. Moving right 1 and up 2 reaches the second point.",
    "takeaway": "One point and a slope determine a line.",
    "graph": {
      "label": "Line y equals two x minus one through zero, negative one and one, one",
      "lines": [
        {
          "m": 2,
          "b": -1
        }
      ],
      "points": [
        {
          "x": 0,
          "y": -1,
          "label": "(0, −1)"
        },
        {
          "x": 1,
          "y": 1,
          "label": "(1, 1)"
        }
      ]
    },
    "graphOnFront": false
  },
  {
    "id": "D2-2",
    "skill": "D.2",
    "section": "D",
    "type": "Understand",
    "title": "Fractional slope as steps",
    "prompt": "On $y=-\\frac12x+3$, start at $(0,3)$. Which point is 2 units to the right?",
    "hint": "The output drops by 1 for every 2-unit run.",
    "answer": "$(2,2)$.",
    "explanation": "Right 2 and down 1 gives slope $-\\frac12$.",
    "takeaway": "Read fractional slope as signed rise over run.",
    "graphOnFront": false
  },
  {
    "id": "D2-3",
    "skill": "D.2",
    "section": "D",
    "type": "Understand",
    "title": "Place the y-intercept correctly",
    "prompt": "What is the y-intercept of $y=3x+2$: $(0,2)$ or $(2,0)$?",
    "hint": "Set x equal to zero.",
    "answer": "$(0,2)$.",
    "explanation": "At x = 0, the equation gives y = 2.",
    "takeaway": "A y-intercept has x-coordinate zero.",
    "graphOnFront": false
  },
  {
    "id": "D2-4",
    "skill": "D.2",
    "section": "D",
    "type": "Understand",
    "title": "Two points and linearity",
    "prompt": "A known linear function passes through $(0,1)$ and $(1,3)$. Draw a line or a curve through them?",
    "hint": "The relationship is already known to be linear.",
    "answer": "A straight line.",
    "explanation": "Two distinct points fix one straight line. The linearity assumption rules out curves through the same points.",
    "takeaway": "Two points alone do not prove an unknown relationship is linear.",
    "graphOnFront": false
  },
  {
    "id": "D3-1",
    "skill": "D.3",
    "section": "D",
    "type": "Understand",
    "title": "Build y = mx + b",
    "prompt": "Write a line's equation with slope 4 and y-intercept −3.",
    "hint": "Insert the values into $y=mx+b$.",
    "answer": "$y=4x-3$.",
    "explanation": "The slope multiplies x; the intercept is the constant.",
    "takeaway": "Keep both signs when writing the rule.",
    "graphOnFront": false
  },
  {
    "id": "D3-2",
    "skill": "D.3",
    "section": "D",
    "type": "Understand",
    "title": "A point is not always the intercept",
    "prompt": "A line has slope 2 and passes through $(3,7)$. Find its equation.",
    "hint": "Substitute the point into $y=2x+b$.",
    "answer": "$y=2x+1$.",
    "explanation": "$7=2(3)+b$ gives $b=1$.",
    "takeaway": "A known point is not automatically the y-intercept.",
    "graphOnFront": false
  },
  {
    "id": "D3-3",
    "skill": "D.3",
    "section": "D",
    "type": "Understand",
    "title": "An equation from two points",
    "prompt": "Find the line through $(0,5)$ and $(2,1)$.",
    "hint": "The first point already gives the intercept.",
    "answer": "$y=-2x+5$.",
    "explanation": "The slope is $(1-5)/(2-0)=-2$, and b = 5.",
    "takeaway": "Two points supply a rate and an anchor.",
    "graphOnFront": false
  },
  {
    "id": "D3-4",
    "skill": "D.3",
    "section": "D",
    "type": "Understand",
    "title": "Rate versus starting amount",
    "prompt": "A service costs 6 dollars once plus 3 dollars per use u. Write its total cost C.",
    "hint": "Which charge repeats with every use?",
    "answer": "$C=3u+6$.",
    "explanation": "The rate 3 multiplies uses; the fixed 6 is added once.",
    "takeaway": "Repeated amount → slope. Fixed amount → intercept.",
    "graphOnFront": false
  },
  {
    "id": "D4-1",
    "skill": "D.4",
    "section": "D",
    "type": "Understand",
    "title": "Equal steps, equal changes",
    "prompt": "A linear function has slope −3. If $f(0)=7$, find $f(1)$.",
    "hint": "One input step changes the output by the slope.",
    "answer": "$f(1)=4$.",
    "explanation": "Increasing x by 1 changes the output by −3, so $7-3=4$.",
    "takeaway": "For a linear function, unit-interval output change equals slope.",
    "graphOnFront": false
  },
  {
    "id": "D4-2",
    "skill": "D.4",
    "section": "D",
    "type": "Understand",
    "title": "Read the constant change",
    "prompt": "A known linear function gives outputs 7, 4, 1 at inputs 0, 1, 2. Find $f(3)$.",
    "hint": "Compare successive outputs.",
    "answer": "$f(3)=-2$.",
    "explanation": "Each unit input step drops the output by 3; $1-3=-2$.",
    "takeaway": "Equal input steps have equal output changes.",
    "graphOnFront": false
  },
  {
    "id": "D4-3",
    "skill": "D.4",
    "section": "D",
    "type": "Understand",
    "title": "Unequal steps need ratios",
    "prompt": "Points are $(0,1),(2,5),(5,11)$. Are the rates between successive points equal?",
    "hint": "Divide each output change by its input change.",
    "answer": "Yes; both rates are 2.",
    "explanation": "$\\frac{5-1}{2-0}=2$ and $\\frac{11-5}{5-2}=2$.",
    "takeaway": "Unequal input steps require comparing ratios.",
    "graphOnFront": false
  },
  {
    "id": "D4-4",
    "skill": "D.4",
    "section": "D",
    "type": "Understand",
    "title": "Scale up the input interval",
    "prompt": "A linear function has slope 3. How much does y change when x increases by 4?",
    "hint": "Repeat the per-unit change four times.",
    "answer": "It increases by 12.",
    "explanation": "$\\Delta y=m\\Delta x=3\\times4=12$.",
    "takeaway": "Rate × input change = output change.",
    "graphOnFront": false
  }
];

export default cards;
