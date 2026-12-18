const QUESTIONS = [
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A packaging line automation project costs $240,000 and is expected to save $80,000 per year. What is the simple payback period?",
    "options": {
      "A": "0.33 years",
      "B": "3.0 years",
      "C": "2.4 years",
      "D": "4.8 years"
    },
    "answer": "B",
    "explanation": "Simple payback is investment divided by annual savings, 240,000 / 80,000 = 3.0 years. Inverting the ratio or mixing in other figures gives the other values.",
    "id": 1
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A controls upgrade costs $300,000 and produces a net annual benefit of $45,000. What is the simple return on investment per year?",
    "options": {
      "A": "6.7 percent",
      "B": "45 percent",
      "C": "15 percent",
      "D": "1.5 percent"
    },
    "answer": "C",
    "explanation": "Simple ROI is annual net benefit divided by investment, 45,000 / 300,000 = 0.15, or 15 percent. 6.7 percent is the reciprocal of 15 percent expressed as a multiple, which is not the return.",
    "id": 2
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A project costs $100,000 today and returns $60,000 at the end of each of two years. At a 10 percent discount rate, what is the NPV?",
    "options": {
      "A": "About $4,100",
      "B": "About $20,000",
      "C": "About -$4,100",
      "D": "About $104,100"
    },
    "answer": "A",
    "explanation": "Discounted inflows are 60,000 / 1.10 + 60,000 / 1.21 = 54,545 + 49,587 = 104,132. Subtracting the 100,000 investment gives an NPV of about 4,100. The 20,000 figure ignores discounting.",
    "id": 3
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "What does the internal rate of return of a project represent?",
    "options": {
      "A": "The average yearly profit divided by the starting investment",
      "B": "The rate of inflation assumed over the life of the project",
      "C": "The rate that the company pays on its borrowed funds",
      "D": "The discount rate at which the net present value equals zero"
    },
    "answer": "D",
    "explanation": "IRR is the discount rate that makes NPV zero. If it exceeds the hurdle rate, the project earns more than the required return. It is not an accounting average, inflation or a borrowing cost.",
    "id": 4
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A project has an IRR of 12 percent, and the company's hurdle rate is 15 percent. What is the usual conclusion?",
    "options": {
      "A": "The project is approved, since a positive IRR adds value",
      "B": "The project is approved if its payback is under five years",
      "C": "The project meets the hurdle rate because 12 percent is above the inflation rate",
      "D": "The project misses the required return and fails the financial test"
    },
    "answer": "D",
    "explanation": "An IRR below the hurdle rate means the project earns less than the minimum return the company requires. A positive IRR on its own, or a short payback, does not change that.",
    "id": 5
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "How does the discounted payback period compare with the simple payback period for the same project?",
    "options": {
      "A": "It is longer, because later savings are discounted",
      "B": "It is shorter, because discounting speeds up the cash flows",
      "C": "It is the same, because both use identical cash flows",
      "D": "It is unrelated, because discounting applies to costs"
    },
    "answer": "A",
    "explanation": "Discounting lowers the value of later cash flows, so more time is needed to recover the investment. With a positive discount rate, discounted payback is always longer.",
    "id": 6
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "Option 1 costs $500,000 to buy and $60,000 per year to operate for 10 years. Option 2 costs $700,000 and $30,000 per year. Ignoring discounting, which has the lower 10-year life-cycle cost?",
    "options": {
      "A": "Option 1, at $1,100,000 against $1,000,000",
      "B": "Option 1, since its purchase price is lower",
      "C": "Option 2, at $1,000,000 against $1,100,000",
      "D": "Both are equal at $1,000,000 over 10 years"
    },
    "answer": "C",
    "explanation": "Option 1 totals 500,000 + 600,000 = 1,100,000 and Option 2 totals 700,000 + 300,000 = 1,000,000. Life-cycle cost includes operating cost, so the higher purchase price can still win.",
    "id": 7
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "Which set of items belongs in a preliminary scope statement for an automation project?",
    "options": {
      "A": "Detailed loop drawings, wiring schedules and panel layouts",
      "B": "Objectives, boundaries, deliverables, assumptions and exclusions",
      "C": "Factory acceptance test procedures and punch lists",
      "D": "Alarm setpoints, tuning values and operator training notes"
    },
    "answer": "B",
    "explanation": "A scope statement sets what the project will and will not do, in broad terms. Drawings, test procedures and tuning values are produced later in the lifecycle.",
    "id": 8
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A request states: 'Automate the packaging line so that rework drops from 6 percent to 2 percent.' What is the primary business driver?",
    "options": {
      "A": "Replacement of obsolete drives",
      "B": "Regulatory compliance with a new standard",
      "C": "Improved quality and reduced rework cost",
      "D": "Reduced operator exposure to hazards"
    },
    "answer": "C",
    "explanation": "The justification is built on cutting rework, which is a quality and cost driver. The request does not mention obsolescence, regulation or safety.",
    "id": 9
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A plant can buy a standard packaged skid with vendor controls or design its own skid and controls in house. Which factor most favors buying?",
    "options": {
      "A": "The process is unique and gives the plant a competitive advantage",
      "B": "The process is standard, proven and not a source of advantage",
      "C": "The plant already has specialist staff who are idle",
      "D": "The plant wants full ownership of every design detail"
    },
    "answer": "B",
    "explanation": "Buying makes sense when the function is standard, proven elsewhere and not a source of advantage, particularly with limited internal resources. Unique processes and spare capacity favor building.",
    "id": 10
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "When comparing automation alternatives for a cost/benefit study, which baseline should always be included?",
    "options": {
      "A": "The most expensive option, which sets the upper limit",
      "B": "The option that the vendor recommends",
      "C": "The option that matches last year's budget",
      "D": "The do-nothing option, which sets the baseline"
    },
    "answer": "D",
    "explanation": "Benefits are measured relative to a baseline, usually continuing the current method. Without it the analysis cannot show what the investment adds.",
    "id": 11
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "Which class of cost estimate is normally used at the feasibility stage to screen concepts?",
    "options": {
      "A": "Class 5, with the lowest level of project definition",
      "B": "Class 1, with the highest level of project definition",
      "C": "Class 3, which is used for the control budget",
      "D": "Class 2, which is used for bid evaluation"
    },
    "answer": "A",
    "explanation": "AACE classes run from Class 5 (concept screening, widest accuracy range) to Class 1 (check estimate). Feasibility uses Class 5 or 4.",
    "id": 12
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "Which accuracy range is typical for an AACE Class 5 estimate?",
    "options": {
      "A": "Roughly minus 10 to minus 20 percent and plus 10 to plus 30 percent",
      "B": "Roughly minus 20 to minus 50 percent and plus 30 to plus 100 percent",
      "C": "Roughly minus 15 to minus 30 percent and plus 20 to plus 50 percent",
      "D": "Roughly minus 3 to minus 10 percent and plus 3 to plus 15 percent"
    },
    "answer": "B",
    "explanation": "Class 5 has the widest range. The other ranges are typical of Class 3, Class 4 and Class 1 in that order, where more definition narrows the range.",
    "id": 13
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "Management wants the estimate for a new PLC platform with no vendor quotes yet. A cost is derived from the cost of a similar completed project, scaled by size. Which method is this?",
    "options": {
      "A": "Definitive unit-price estimating",
      "B": "Bottom-up estimating from vendor quotations",
      "C": "Parametric or analogous estimating",
      "D": "Earned value estimating"
    },
    "answer": "C",
    "explanation": "Scaling a similar project's cost uses analogy or parametric relationships, which suits early estimates. Bottom-up and unit-price methods need detailed scope and quotes.",
    "id": 14
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A small standalone machine needs very fast discrete logic and has a handful of analog inputs. Which technology option fits best in a feasibility comparison?",
    "options": {
      "A": "A PLC",
      "B": "A full DCS",
      "C": "A SCADA master with remote terminal units",
      "D": "A cloud-based historian"
    },
    "answer": "A",
    "explanation": "PLCs are well suited to fast discrete machine control at modest cost. A DCS targets large continuous processes, and SCADA and historians handle supervision and data.",
    "id": 15
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A refinery unit has several hundred PID loops, integrated operator displays and a need for high availability. Which technology option is the best match?",
    "options": {
      "A": "A single small PLC",
      "B": "A standalone HMI panel",
      "C": "A relay logic panel",
      "D": "A DCS"
    },
    "answer": "D",
    "explanation": "DCS platforms are built for large continuous processes with many control loops, shared engineering databases and redundancy. A small PLC or relay panel cannot meet the scale.",
    "id": 16
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A water utility must supervise pumping stations spread over 200 km with intermittent communications. Which technology is the best match?",
    "options": {
      "A": "A DCS with the I/O concentrated in one control room",
      "B": "SCADA with remote terminal units or PLCs at each site",
      "C": "Local control at each station with no central view",
      "D": "A relay panel at each station with annual inspection"
    },
    "answer": "B",
    "explanation": "SCADA is designed for geographically dispersed assets with telemetry, central supervision and local controllers. A DCS suits compact plants.",
    "id": 17
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A study compares cases where annual savings are 20 percent lower or higher than the base estimate to see how NPV changes. What is this technique?",
    "options": {
      "A": "Sensitivity analysis",
      "B": "Critical path analysis",
      "C": "Root cause analysis",
      "D": "Failure mode analysis"
    },
    "answer": "A",
    "explanation": "Sensitivity analysis varies key assumptions to show how much the result depends on them. The other techniques address schedules, causes and failures.",
    "id": 18
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "The team identifies better safety culture and easier audit reporting as benefits of automation, but cannot put a dollar value on them. How should they be handled in the study?",
    "options": {
      "A": "Assign an arbitrary dollar value so that the NPV can include them",
      "B": "Drop them because they are hard to measure",
      "C": "List them separately as qualitative benefits alongside the financial results",
      "D": "Add them to the cost side to offset the savings"
    },
    "answer": "C",
    "explanation": "Intangible benefits can influence the decision but should not be given invented numbers. Reporting them separately keeps the financial model honest.",
    "id": 19
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A company has already spent $150,000 on an earlier study of the same line. How should this be treated in the cost/benefit analysis?",
    "options": {
      "A": "As a cost that is added to the project investment",
      "B": "As a benefit that reduces the project cost",
      "C": "As a contingency that is held in reserve",
      "D": "As a sunk cost that is excluded from the decision"
    },
    "answer": "D",
    "explanation": "Money already spent cannot be recovered whichever option is chosen, so only future costs and benefits should drive the decision.",
    "id": 20
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "Which change control practice protects the scope that was agreed at feasibility?",
    "options": {
      "A": "A baselined scope with a formal change approval process",
      "B": "Allowing each stakeholder to add items as they arise",
      "C": "Leaving the scope open until the design is complete",
      "D": "Recording changes after they have been built"
    },
    "answer": "A",
    "explanation": "A baseline gives a reference against which changes are judged, and formal approval weighs cost and schedule impact before scope grows.",
    "id": 21
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "Present value of benefits is $1,350,000 and present value of costs is $1,200,000. What is the benefit-cost ratio?",
    "options": {
      "A": "About 0.89",
      "B": "About 0.13",
      "C": "About 1.13",
      "D": "About 1.35"
    },
    "answer": "C",
    "explanation": "The ratio is 1,350,000 / 1,200,000 = 1.125, so it exceeds 1 and the project returns more than it costs. 0.89 is the inverse, and 0.13 is net benefit divided by cost.",
    "id": 22
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "What does the minimum attractive rate of return (MARR) represent?",
    "options": {
      "A": "The highest rate at which the company can borrow money",
      "B": "The average return on every past project",
      "C": "The rate of inflation expected during the project",
      "D": "The lowest return a company accepts to approve an investment"
    },
    "answer": "D",
    "explanation": "MARR, or hurdle rate, is the threshold return a project must exceed. It reflects the cost of capital and risk, not borrowing limits or past averages.",
    "id": 23
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "An automation project will remove two operator positions on a line. Each position works 2,080 hours per year at a loaded cost of $32 per hour. What is the annual labor saving?",
    "options": {
      "A": "$66,560",
      "B": "$133,120",
      "C": "$99,840",
      "D": "$266,240"
    },
    "answer": "B",
    "explanation": "Two positions times 2,080 hours times $32 gives $133,120. One position would save $66,560, and the other figures use incorrect position counts.",
    "id": 24
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A line currently makes 90 units per hour and will make 108 after automation. The margin is $4 per unit and the line runs 6,000 hours per year. What is the added annual margin?",
    "options": {
      "A": "$72,000",
      "B": "$2,160,000",
      "C": "$24,000",
      "D": "$432,000"
    },
    "answer": "D",
    "explanation": "The gain is 18 units per hour, so 18 x 4 x 6,000 = 432,000. The other values drop a factor or use the wrong base.",
    "id": 25
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "Scrap on a line making 1,200,000 units per year will fall from 5 percent to 2 percent. Each scrapped unit costs $3 in materials. What is the annual saving?",
    "options": {
      "A": "$180,000",
      "B": "$36,000",
      "C": "$108,000",
      "D": "$72,000"
    },
    "answer": "C",
    "explanation": "A 3 percent drop on 1,200,000 units is 36,000 fewer scrapped units, and at $3 each the saving is $108,000. $36,000 omits the unit cost.",
    "id": 26
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "Annual savings are $150,000, but the project adds $30,000 per year in support fees and $20,000 in maintenance. The investment is $400,000. What is the simple payback period?",
    "options": {
      "A": "2.7 years",
      "B": "4.0 years",
      "C": "3.0 years",
      "D": "8.0 years"
    },
    "answer": "B",
    "explanation": "Net annual benefit is 150,000 - 30,000 - 20,000 = 100,000, so payback is 400,000 / 100,000 = 4.0 years. Ignoring the running costs would give 2.7 years.",
    "id": 27
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "Two mutually exclusive projects are being compared. Project A has an IRR of 18 percent and an NPV of $200,000. Project B has an IRR of 14 percent and an NPV of $350,000. Both exceed the hurdle rate. What does standard practice recommend?",
    "options": {
      "A": "Choose Project B, because it adds the most value in dollars",
      "B": "Choose Project A, because a higher return rate is the better sign",
      "C": "Choose neither, because the IRR values differ",
      "D": "Choose Project A, because it has the smaller investment"
    },
    "answer": "A",
    "explanation": "For mutually exclusive projects, the higher NPV creates more value, even when the IRR is lower, because IRR ignores scale. Both can be accepted on return, but only one can be built.",
    "id": 28
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "What is a principal weakness of the simple payback period?",
    "options": {
      "A": "It is hard to calculate if savings are the same every year",
      "B": "It needs a discount rate that is hard to estimate",
      "C": "It ignores discounting and cash flows after payback",
      "D": "It rewards projects with the largest total savings"
    },
    "answer": "C",
    "explanation": "Simple payback only measures how long it takes to recover the investment. It does not discount cash flows and ignores what happens afterward, so it can favor short-lived projects.",
    "id": 29
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A weighted decision matrix scores Alternative X 8, 6 and 9 and Alternative Y 7, 9 and 6 on three criteria weighted 50, 30 and 20 percent. Which result is correct?",
    "options": {
      "A": "Alternative X scores 7.4 and Alternative Y scores 7.6, so Alternative Y ranks higher",
      "B": "Both options score 7.5, so they rank equally",
      "C": "Alternative X scores 23 and Alternative Y scores 22, which cannot be compared",
      "D": "Alternative X scores 7.6 and Alternative Y scores 7.4, so Alternative X ranks higher"
    },
    "answer": "D",
    "explanation": "X: 8x0.5 + 6x0.3 + 9x0.2 = 4.0 + 1.8 + 1.8 = 7.6. Y: 7x0.5 + 9x0.3 + 6x0.2 = 3.5 + 2.7 + 1.2 = 7.4. The weighted totals favor Alternative X.",
    "id": 30
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "An engineer receives $50,000 in three years and applies an 8 percent annual discount rate. What is the present value?",
    "options": {
      "A": "About $39,700",
      "B": "About $62,990",
      "C": "About $40,300",
      "D": "About $46,300"
    },
    "answer": "A",
    "explanation": "PV = 50,000 / 1.08^3 = 50,000 / 1.2597 = 39,692. $62,990 compounds instead of discounting, $40,300 uses simple interest, and $46,300 discounts only one year.",
    "id": 31
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "Why must the discount rate and the cash flows in an NPV analysis be treated consistently?",
    "options": {
      "A": "The discount rate should be lower than the inflation rate",
      "B": "Both should be nominal or both real, so inflation is treated once",
      "C": "Cash flows should be shown in the same currency as the discount rate",
      "D": "The discount rate is applied to costs and not to benefits"
    },
    "answer": "B",
    "explanation": "Mixing a nominal rate with real cash flows, or the reverse, distorts the NPV. Consistency keeps inflation treated the same way on both sides.",
    "id": 32
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "What is the main purpose of the feasibility phase in the automation lifecycle?",
    "options": {
      "A": "To produce the detailed design drawings for construction",
      "B": "To decide whether to proceed before major funds are committed",
      "C": "To complete factory acceptance testing of the system",
      "D": "To train operators on the finished system"
    },
    "answer": "B",
    "explanation": "Feasibility screens concepts, scope, cost and benefit so management can decide to go, change or stop. Design, testing and training occur in later phases.",
    "id": 33
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A manager asks the team to include a statement of what is not part of the project, such as civil work and the upgrade of existing field wiring. What is this called?",
    "options": {
      "A": "Project assumptions",
      "B": "Acceptance criteria",
      "C": "Change orders",
      "D": "Scope exclusions"
    },
    "answer": "D",
    "explanation": "Stating exclusions clarifies boundaries so that stakeholders do not assume that unmentioned work is included. Assumptions, acceptance criteria and change orders are different items.",
    "id": 34
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A feasibility report lists that 'operators will accept a new HMI layout after two days of training'. How should this be recorded?",
    "options": {
      "A": "As an assumption, to be confirmed and tracked",
      "B": "As a verified fact that no longer needs review",
      "C": "As an exclusion from the project scope",
      "D": "As a deliverable with a defined acceptance test"
    },
    "answer": "A",
    "explanation": "An unverified condition that the plan depends on is an assumption. Logging it lets the team revisit it if the facts change.",
    "id": 35
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "Which cost belongs in a life-cycle cost analysis but is often missed in a purchase price comparison?",
    "options": {
      "A": "The color of the control panels and operator terminals",
      "B": "The sales commission paid to the vendor",
      "C": "Licenses, support contracts, spares and eventual replacement",
      "D": "The salary of the project sponsor"
    },
    "answer": "C",
    "explanation": "Life-cycle cost covers all the costs of owning the system. Recurring licenses, support, spares and disposal can outweigh the initial price.",
    "id": 36
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "The team compares three alternatives and finds that the cheapest option does not meet the stated throughput requirement. How should it be treated?",
    "options": {
      "A": "It is selected because it has the lowest cost",
      "B": "It is kept and the throughput requirement is lowered",
      "C": "It is screened out for failing a mandatory requirement",
      "D": "It is scored with a bonus for being cheap"
    },
    "answer": "C",
    "explanation": "Mandatory requirements act as a filter before options are ranked on cost and benefit. An option that fails them is not feasible for the stated need.",
    "id": 37
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A sponsor asks for a quick estimate of the project cost with only a one-line description. Which type of estimate can be produced?",
    "options": {
      "A": "An order-of-magnitude estimate with a very wide range",
      "B": "A definitive estimate within a few percent",
      "C": "A bottom-up estimate using vendor quotations",
      "D": "A control budget used for tracking costs"
    },
    "answer": "A",
    "explanation": "Without defined scope, only a rough order-of-magnitude figure is possible, which carries a wide accuracy range. Definitive and bottom-up estimates require detail.",
    "id": 38
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "A benefit is claimed because 'the new system will cut downtime', but no baseline downtime data exists. What should the analyst do?",
    "options": {
      "A": "Use the vendor's marketing claim as the baseline",
      "B": "Assume downtime is zero after the project",
      "C": "Remove the benefits from the study",
      "D": "Measure baseline downtime, then base the benefit on it"
    },
    "answer": "D",
    "explanation": "A benefit is the difference between the current and future state, so the current state must be measured. Vendor claims and guesses do not establish credible savings.",
    "id": 39
  },
  {
    "domain": "feas_scope_cost_benefit",
    "question": "Which statement about contingency in a feasibility stage estimate is most accurate?",
    "options": {
      "A": "Contingency is not needed until construction starts",
      "B": "A larger contingency fits, as the scope is less defined",
      "C": "Contingency should be the same percentage at every stage",
      "D": "Contingency replaces the need for an accuracy range"
    },
    "answer": "B",
    "explanation": "Estimates made early carry more uncertainty, so allowances are larger and are narrowed as the project definition improves.",
    "id": 40
  },
  {
    "domain": "feas_technical_justification",
    "question": "A feasibility study compares an automation investment of $240,000 with expected net annual savings of $60,000. What is the simple payback period?",
    "options": {
      "A": "4.0 years, found by dividing the investment by the annual net savings",
      "B": "3.2 years, found by adding a 20 percent allowance to the annual savings",
      "C": "5.0 years, found by adding a 25 percent contingency to the investment",
      "D": "2.5 years, found by dividing the annual savings by a $24,000 base cost"
    },
    "answer": "A",
    "explanation": "Simple payback is investment divided by annual net savings: 240,000 / 60,000 = 4.0 years. The other values come from adjusting one of the inputs without any basis in the data.",
    "id": 41
  },
  {
    "domain": "feas_technical_justification",
    "question": "A project costs $100,000 today and returns a single $121,000 payment at the end of year 2. The required return is 10 percent per year. What is the NPV?",
    "options": {
      "A": "Zero, because 121,000 discounted two years at 10 percent equals 100,000",
      "B": "$21,000, because the cash received exceeds the cash spent",
      "C": "$11,000, because 10 percent is applied once to the $100,000",
      "D": "Negative $2,100, because the payment arrives late in the period"
    },
    "answer": "A",
    "explanation": "Discounting 121,000 by 1.10 twice gives 100,000, so NPV is zero and the project earns exactly the required return. Subtracting undiscounted amounts ignores the time value of money.",
    "id": 42
  },
  {
    "domain": "feas_technical_justification",
    "question": "In a financial justification, the internal rate of return (IRR) of a project is best described as",
    "options": {
      "A": "the average yearly accounting profit divided by the original investment",
      "B": "the discount rate at which the net present value of the cash flows equals zero",
      "C": "the rate the lender charges to finance the automation equipment",
      "D": "the discount rate that doubles the invested amount over the project life"
    },
    "answer": "B",
    "explanation": "IRR is the rate that makes NPV zero. Profit divided by investment is the accounting rate of return, and a lender's rate is the cost of borrowing, which is a different quantity.",
    "id": 43
  },
  {
    "domain": "feas_technical_justification",
    "question": "A manager wants to approve projects using simple payback only. Which weakness should the analyst point out?",
    "options": {
      "A": "It uses a discount rate that is too high for automation projects",
      "B": "It counts the operating costs twice when savings are estimated",
      "C": "It needs a detailed design before a figure can be produced",
      "D": "It ignores cash flows after the payback date and the time value of money"
    },
    "answer": "D",
    "explanation": "Simple payback only measures how quickly the investment is recovered. It gives no credit for later benefits and does not discount cash flows, so a long-lived project can look worse than a short-lived one.",
    "id": 44
  },
  {
    "domain": "feas_technical_justification",
    "question": "Alternative Alpha needs $500,000 of capital and $40,000 per year of operating and maintenance cost for 10 years. Alternative Beta needs $380,000 of capital and $55,000 per year over the same period. Using undiscounted life-cycle cost, which is lower?",
    "options": {
      "A": "Alternative Alpha at $900,000, compared with $930,000 for Alternative Beta",
      "B": "Alternative Beta at $930,000, compared with $900,000 for Alternative Alpha",
      "C": "Alternative Beta, because its capital cost is $120,000 lower than Alpha",
      "D": "Both are equal, because the capital difference offsets the yearly cost"
    },
    "answer": "A",
    "explanation": "Alpha: 500,000 + 10 x 40,000 = 900,000. Beta: 380,000 + 10 x 55,000 = 930,000. A lower purchase price does not decide the comparison when running costs differ.",
    "id": 45
  },
  {
    "domain": "feas_technical_justification",
    "question": "A plant has no controls engineers and needs a one-time control upgrade. Which factor most strongly supports hiring a system integrator instead of building in house?",
    "options": {
      "A": "The integrator can promise a lower plant operating cost each year",
      "B": "In-house staff cannot legally modify an existing control system",
      "C": "Integrator work avoids the need for a defined project scope",
      "D": "The skills are needed once, so hiring and training staff would not pay back"
    },
    "answer": "D",
    "explanation": "A one-time need with no existing skill base favors buying the service. Buying does not remove the need for a scope, and no outside party can promise operating cost results.",
    "id": 46
  },
  {
    "domain": "feas_technical_justification",
    "question": "A stand-alone packaging machine has about 40 discrete I/O points, fast cycle times, and no plant-wide data needs. Which technology fits best at feasibility level?",
    "options": {
      "A": "A redundant DCS with an engineering workstation cluster",
      "B": "A SCADA package with several remote terminal units",
      "C": "A plant historian with a dedicated server pair",
      "D": "A compact PLC programmed in ladder logic"
    },
    "answer": "D",
    "explanation": "Small, fast, discrete machine control is the classic PLC application. A DCS and a historian are sized for plant-wide integrated process control and data storage, which this machine does not need.",
    "id": 47
  },
  {
    "domain": "feas_technical_justification",
    "question": "A refinery unit has thousands of analog control loops, needs integrated alarm management, and requires redundant controllers and a single shared database. Which platform fits best?",
    "options": {
      "A": "A distributed control system (DCS)",
      "B": "A stand-alone PLC for each loop group",
      "C": "A panel with hard-wired relay logic",
      "D": "A set of HMI terminals connected to local meters"
    },
    "answer": "A",
    "explanation": "A DCS is built for large continuous processes, with a common database, integrated alarming and redundant controllers. Separate PLCs and relay panels do not offer the same integration.",
    "id": 48
  },
  {
    "domain": "feas_technical_justification",
    "question": "A water utility must monitor and control pumping stations spread across 200 km and reached by radio links. Which technology is the best match for the preliminary strategy?",
    "options": {
      "A": "A DCS with the controllers in a single control room",
      "B": "SCADA with remote terminal units at each station",
      "C": "A single PLC wired to each station over field cable",
      "D": "A batch recipe system with local operator panels alone"
    },
    "answer": "B",
    "explanation": "SCADA with RTUs is designed for geographically dispersed assets and telemetry over radio, while a DCS assumes controllers on a local high-speed network.",
    "id": 49
  },
  {
    "domain": "feas_technical_justification",
    "question": "A programmable automation controller (PAC) is best described as",
    "options": {
      "A": "a safety relay that has been certified to a higher integrity level",
      "B": "a computer that stores historical process data for later reports",
      "C": "a field transmitter that adds a digital communication layer",
      "D": "a controller combining PLC logic, motion, and process functions"
    },
    "answer": "D",
    "explanation": "PAC is a marketing and engineering term for a multi-discipline controller on a single platform. It is not a historian, a safety relay, or a transmitter.",
    "id": 50
  },
  {
    "domain": "feas_technical_justification",
    "question": "Early in a feasibility study the project definition is only about 0 to 2 percent complete. Under the AACE classification, which class of estimate applies?",
    "options": {
      "A": "Class 3, a budget authorization estimate",
      "B": "Class 5, a concept screening estimate",
      "C": "Class 2, a control or bid estimate",
      "D": "Class 1, a check estimate"
    },
    "answer": "B",
    "explanation": "AACE Class 5 matches the lowest maturity of project definition (0 to 2 percent) and is used for concept screening. Classes 3, 2 and 1 need much more definition.",
    "id": 51
  },
  {
    "domain": "feas_technical_justification",
    "question": "Which AACE estimate class is typically linked to budget authorization, with project definition in the range of 10 to 40 percent?",
    "options": {
      "A": "Class 5",
      "B": "Class 4",
      "C": "Class 3",
      "D": "Class 1"
    },
    "answer": "C",
    "explanation": "Class 3 is the budget authorization or control estimate. Class 5 is concept screening, Class 4 is study or feasibility, and Class 1 is the most mature check or bid estimate.",
    "id": 52
  },
  {
    "domain": "feas_technical_justification",
    "question": "A team needs an estimate to choose among alternatives in a feasibility study, with project definition about 1 to 15 percent complete. Which AACE class is the normal fit?",
    "options": {
      "A": "Class 5, a concept screening estimate",
      "B": "Class 2, a control or bid estimate",
      "C": "Class 4, a study or feasibility estimate",
      "D": "Class 1, a check estimate"
    },
    "answer": "C",
    "explanation": "Class 4 is described as study or feasibility with definition from about 1 to 15 percent. Class 5 is for earlier concept screening.",
    "id": 53
  },
  {
    "domain": "feas_technical_justification",
    "question": "How does the expected accuracy range of an AACE estimate change as project definition improves?",
    "options": {
      "A": "The range widens because more detail adds more uncertain items",
      "B": "The range stays the same, but the contingency is removed",
      "C": "The range moves upward because late scope usually adds cost",
      "D": "The low and high ends of the range narrow as the class number gets lower"
    },
    "answer": "D",
    "explanation": "Class 1 estimates have tighter typical ranges than Class 5 estimates, because better definition removes uncertainty. A Class 5 range may run from about minus 20 to 50 percent to plus 30 to 100 percent.",
    "id": 54
  },
  {
    "domain": "feas_technical_justification",
    "question": "Discounted benefits are $1.8 million and discounted costs are $1.5 million. What is the benefit/cost ratio?",
    "options": {
      "A": "0.83, found by dividing discounted costs by discounted benefits",
      "B": "0.30, found by dividing the net gain by discounted benefits",
      "C": "1.2, found by dividing discounted benefits by discounted costs",
      "D": "3.3, found by adding discounted benefits and discounted costs"
    },
    "answer": "C",
    "explanation": "BCR = 1.8 / 1.5 = 1.2. A ratio above 1.0 means benefits exceed costs. Inverting the fraction or adding the figures does not give the ratio.",
    "id": 55
  },
  {
    "domain": "feas_technical_justification",
    "question": "A project needs $600,000 and is expected to deliver $90,000 of net benefit each year. What is the simple annual return on investment?",
    "options": {
      "A": "15 percent",
      "B": "6.7 percent",
      "C": "9 percent",
      "D": "54 percent"
    },
    "answer": "A",
    "explanation": "Annual ROI is 90,000 / 600,000 = 0.15, or 15 percent. The 6.7 figure is the ratio inverted, and the others do not follow from the inputs.",
    "id": 56
  },
  {
    "domain": "feas_technical_justification",
    "question": "An analyst changes the energy price by plus and minus 20 percent to see how the NPV responds. This technique is called",
    "options": {
      "A": "life-cycle costing",
      "B": "sensitivity analysis",
      "C": "requirements traceability",
      "D": "work breakdown structuring"
    },
    "answer": "B",
    "explanation": "Varying one input to see its effect on the result is sensitivity analysis. It shows which assumptions drive the decision.",
    "id": 57
  },
  {
    "domain": "feas_technical_justification",
    "question": "Compared with simple payback at a positive discount rate, the discounted payback period for the same project is",
    "options": {
      "A": "shorter, because discounting increases the value of later savings",
      "B": "identical, because both methods recover the same investment",
      "C": "unrelated, because discounted payback ignores the investment",
      "D": "longer, because future savings are worth less in today's money"
    },
    "answer": "D",
    "explanation": "Discounting reduces the value of each future cash flow, so more years are needed to recover the same investment.",
    "id": 58
  },
  {
    "domain": "feas_technical_justification",
    "question": "For an independent project with conventional cash flows, which NPV result supports acceptance at the company's cost of capital?",
    "options": {
      "A": "NPV equal to the original investment",
      "B": "NPV less than zero but above minus 10 percent",
      "C": "NPV greater than zero",
      "D": "NPV equal to the first year's savings"
    },
    "answer": "C",
    "explanation": "A positive NPV at the required return means the project adds value beyond what investors demand. A negative NPV would destroy value.",
    "id": 59
  },
  {
    "domain": "feas_technical_justification",
    "question": "Two mutually exclusive projects have NPVs of $2.1 million (Project A) and $1.7 million (Project B). Project B has the higher IRR. Which should normally be chosen?",
    "options": {
      "A": "Project B, because a higher IRR is the better guide to value",
      "B": "Neither, because the two figures disagree and cannot be compared",
      "C": "Project A, because it adds the most value in absolute terms",
      "D": "Both, because they can be combined into a single project"
    },
    "answer": "C",
    "explanation": "When projects are mutually exclusive and the cash flows differ in scale or timing, the larger NPV is the more reliable guide for creating value.",
    "id": 60
  },
  {
    "domain": "feas_technical_justification",
    "question": "A risk screen rates a technical risk at probability 4 on a 1 to 5 scale and impact 3 on a 1 to 5 scale. What is the risk score using probability times impact?",
    "options": {
      "A": "7",
      "B": "12",
      "C": "9",
      "D": "20"
    },
    "answer": "B",
    "explanation": "Probability times impact is 4 x 3 = 12. Adding the two values gives 7, which is not how the matrix works.",
    "id": 61
  },
  {
    "domain": "feas_technical_justification",
    "question": "Which item belongs in the technical study of a feasibility phase?",
    "options": {
      "A": "Loop diagrams for each instrument in the new process area",
      "B": "A survey of existing control equipment, obsolescence, and network capacity",
      "C": "Wiring termination schedules for the new marshalling cabinets and junction boxes",
      "D": "A signed site acceptance test report for the completed control system"
    },
    "answer": "B",
    "explanation": "A technical study looks at the current state and the feasibility of options. Loop diagrams, wiring schedules, and acceptance reports belong to later design and deployment phases.",
    "id": 62
  },
  {
    "domain": "feas_technical_justification",
    "question": "A manual packing line uses 4 operators at $52,000 loaded cost each. Automation will leave 1 operator and costs $468,000 plus $12,000 per year in maintenance. What is the simple payback?",
    "options": {
      "A": "3.0 years",
      "B": "3.25 years",
      "C": "4.5 years",
      "D": "2.25 years"
    },
    "answer": "B",
    "explanation": "Labor saved is 3 x 52,000 = 156,000. Less 12,000 maintenance gives 144,000 net per year. Payback is 468,000 / 144,000 = 3.25 years.",
    "id": 63
  },
  {
    "domain": "feas_technical_justification",
    "question": "What is the present value of $50,000 received three years from now, discounted at 8 percent per year (rounded to the nearest dollar)?",
    "options": {
      "A": "$38,000",
      "B": "$40,000",
      "C": "$39,692",
      "D": "$62,986"
    },
    "answer": "C",
    "explanation": "PV = 50,000 / 1.08^3 = 50,000 / 1.2597 = about $39,692. A straight-line reduction of 8 percent per year gives $38,000, which ignores compounding.",
    "id": 64
  },
  {
    "domain": "feas_technical_justification",
    "question": "Automation will cut annual downtime from 120 hours to 40 hours. Each hour of downtime costs $3,500 in lost margin. What is the annual benefit?",
    "options": {
      "A": "$140,000",
      "B": "$420,000",
      "C": "$80,000",
      "D": "$280,000"
    },
    "answer": "D",
    "explanation": "Hours avoided are 120 - 40 = 80. Multiplied by $3,500 gives $280,000. The other figures use a wrong number of hours.",
    "id": 65
  },
  {
    "domain": "feas_technical_justification",
    "question": "A line makes 2,000,000 units per year, and automated inspection reduces scrap from 4 percent to 1.5 percent. Material cost per unit is $3. What is the yearly material savings?",
    "options": {
      "A": "$330,000",
      "B": "$60,000",
      "C": "$90,000",
      "D": "$150,000"
    },
    "answer": "D",
    "explanation": "The scrap drop is 2.5 percent of 2,000,000, or 50,000 units. At $3 each that is $150,000.",
    "id": 66
  },
  {
    "domain": "feas_technical_justification",
    "question": "Which of the following is the best example of an intangible benefit in a justification analysis?",
    "options": {
      "A": "Lower electricity cost after a motor upgrade",
      "B": "Reduced overtime hours on the packaging line",
      "C": "Reduced scrap material cost per unit",
      "D": "Improved customer perception of product consistency"
    },
    "answer": "D",
    "explanation": "Intangible benefits are real but hard to put a dollar value on, such as reputation. The others can be measured directly in cost data.",
    "id": 67
  },
  {
    "domain": "feas_technical_justification",
    "question": "A cost of $800,000 was estimated in today's dollars. Costs escalate 5 percent per year, and spending occurs three years from now. What is the escalated cost?",
    "options": {
      "A": "About $920,000",
      "B": "About $840,000",
      "C": "About $1,012,000",
      "D": "About $926,100"
    },
    "answer": "D",
    "explanation": "800,000 x 1.05^3 = 800,000 x 1.157625 = $926,100. Simple addition of 15 percent gives $920,000 and ignores compounding.",
    "id": 68
  },
  {
    "domain": "feas_technical_justification",
    "question": "A similar plant with capacity 10 units cost $4 million. Using the six-tenths rule, what is the approximate cost of a 40-unit plant?",
    "options": {
      "A": "About $16.0 million",
      "B": "About $7.0 million",
      "C": "About $9.2 million",
      "D": "About $12.0 million"
    },
    "answer": "C",
    "explanation": "Cost2 = Cost1 x (40/10)^0.6 = 4 x 2.30 = about $9.2 million. A linear scale-up would give $16 million and ignores economy of scale.",
    "id": 69
  },
  {
    "domain": "feas_technical_justification",
    "question": "A project has an IRR of 14 percent and the company's hurdle rate is 12 percent. What does this indicate?",
    "options": {
      "A": "The project clears the hurdle, so its NPV at 12 percent is positive",
      "B": "The project fails, since its IRR exceeds the hurdle rate",
      "C": "The NPV at 12 percent is zero, so more data is needed",
      "D": "The project should be delayed until the hurdle rate reaches 14 percent"
    },
    "answer": "A",
    "explanation": "An IRR above the hurdle rate means the project returns more than required, which corresponds to a positive NPV at the hurdle rate for conventional cash flows.",
    "id": 70
  },
  {
    "domain": "feas_technical_justification",
    "question": "A $1,000,000 project returns $400,000 at the end of each of years 1 to 4. What is the simple payback?",
    "options": {
      "A": "2.5 years",
      "B": "2.0 years",
      "C": "4.0 years",
      "D": "1.6 years"
    },
    "answer": "A",
    "explanation": "After two years, $800,000 has been recovered. The remaining $200,000 is half of year 3's $400,000, so payback is 2.5 years.",
    "id": 71
  },
  {
    "domain": "feas_technical_justification",
    "question": "Why should a cost/benefit analysis include a 'do nothing' alternative?",
    "options": {
      "A": "It shows that the existing system needs no further maintenance cost over time",
      "B": "It removes the need to estimate the cost of each of the other options",
      "C": "It sets a baseline so each automation option is measured as a change from it",
      "D": "It is required by the NPV formula to give a result above zero"
    },
    "answer": "C",
    "explanation": "Benefits are changes relative to continuing as is, so the baseline cost of doing nothing, including growing maintenance and risk, is what makes the comparison meaningful.",
    "id": 72
  },
  {
    "domain": "feas_technical_justification",
    "question": "Which finding would a feasibility technical study most likely check to see whether a new skid can be supported?",
    "options": {
      "A": "Available plant air, power capacity, and spare network ports",
      "B": "The paint color and finish selected for the new panel enclosure",
      "C": "The sequence of operator screen navigation",
      "D": "The exact rung layout of the control program"
    },
    "answer": "A",
    "explanation": "Utilities and infrastructure capacity decide feasibility. Screen navigation and program rungs are detailed development items.",
    "id": 73
  },
  {
    "domain": "feas_technical_justification",
    "question": "A vendor offers a rough budgetary quote based only on a one-page description. How should it be used in a feasibility estimate?",
    "options": {
      "A": "As a firm price that removes the need for contingency in the estimate",
      "B": "As proof that the project definition is complete and ready for sanction",
      "C": "As a low-maturity input for early Class 5 or Class 4 estimates",
      "D": "As a detailed bid price that can be used to authorize construction funds"
    },
    "answer": "C",
    "explanation": "A budgetary quote from a minimal description carries a wide accuracy range. It supports early estimates but is not a firm or detailed price.",
    "id": 74
  },
  {
    "domain": "feas_technical_justification",
    "question": "If the discount rate is raised for a conventional project (investment first, benefits later), the NPV will",
    "options": {
      "A": "increase, because the project becomes riskier and pays more",
      "B": "decrease, because later cash flows are discounted more heavily",
      "C": "stay the same, because the cash flows are fixed",
      "D": "change sign immediately, whatever the cash flows are"
    },
    "answer": "B",
    "explanation": "Higher discount rates reduce the present value of future benefits while the early investment stays the same, so NPV falls.",
    "id": 75
  },
  {
    "domain": "feas_technical_justification",
    "question": "A project has fixed automation costs of $180,000 per year and saves $6.00 per unit in variable cost. What annual volume gives break-even?",
    "options": {
      "A": "30,000 units",
      "B": "108,000 units",
      "C": "1,080,000 units",
      "D": "3,000 units"
    },
    "answer": "A",
    "explanation": "Break-even volume = 180,000 / 6.00 = 30,000 units per year, where the savings equal the fixed cost.",
    "id": 76
  },
  {
    "domain": "feas_technical_justification",
    "question": "The team has already paid $50,000 for a preliminary study. How should that amount be treated in the go or no-go analysis?",
    "options": {
      "A": "Included as a first-year cash outflow of the project",
      "B": "Excluded, because it is a sunk cost",
      "C": "Added to the contingency to improve the confidence level",
      "D": "Subtracted from the benefits to lower the expected savings"
    },
    "answer": "B",
    "explanation": "Only incremental cash flows affect the decision. Money already spent cannot be recovered whichever option is chosen.",
    "id": 77
  },
  {
    "domain": "feas_technical_justification",
    "question": "Which approach is best when analysts want to show decision makers best, most likely, and worst outcomes for the same project?",
    "options": {
      "A": "A single point estimate with a larger contingency",
      "B": "Rejecting the highest and lowest cost items",
      "C": "Using just the vendor's stated performance numbers",
      "D": "Scenario analysis with three sets of consistent assumptions"
    },
    "answer": "D",
    "explanation": "Scenario analysis packages related assumptions into named cases and shows the spread of results. A single point hides risk.",
    "id": 78
  },
  {
    "domain": "feas_technical_justification",
    "question": "A feasibility team must pick a communication path to a remote pump station 12 km away with no cable. Which technical study step belongs in this phase?",
    "options": {
      "A": "A radio path survey to confirm line of sight and link availability",
      "B": "Writing the detailed Modbus register map for the remote station",
      "C": "Ordering the final cable labels for the control room panels",
      "D": "Tuning the PID loops on site during the first start-up"
    },
    "answer": "A",
    "explanation": "Confirming that a radio link can work is a feasibility-level technical check. Register maps, labels, and tuning come later.",
    "id": 79
  },
  {
    "domain": "feas_technical_justification",
    "question": "A pharmaceutical batch record project must keep electronic records and signatures. Which regulation should the feasibility study flag because it influences cost?",
    "options": {
      "A": "21 CFR Part 11 on electronic records and electronic signatures",
      "B": "NFPA 70E on electrical safety in the workplace for maintenance personnel",
      "C": "ISA-5.1 on instrumentation symbols and identification on drawings",
      "D": "IEC 61131-3 on programming languages for programmable controllers"
    },
    "answer": "A",
    "explanation": "21 CFR Part 11 sets the FDA expectations for electronic records and signatures, which drives audit trail, access and validation effort.",
    "id": 80
  },
  {
    "domain": "feas_technical_justification",
    "question": "Product runs are small and changeovers happen several times per day. Which level of automation is the most reasonable starting strategy?",
    "options": {
      "A": "Fully automatic dedicated equipment built around a single product",
      "B": "Semi-automatic or flexible automation with operator support",
      "C": "Manual operation with no instrumentation and no recorded data",
      "D": "A large DCS with fixed logic and no recipe handling capability"
    },
    "answer": "B",
    "explanation": "Frequent changeovers favor flexibility. Dedicated automation pays back only with long runs of one product.",
    "id": 81
  },
  {
    "domain": "feas_technical_justification",
    "question": "A cost overrun of $200,000 has a 30 percent chance of occurring. What is the expected monetary value of that risk?",
    "options": {
      "A": "$200,000",
      "B": "$60,000",
      "C": "$140,000",
      "D": "$6,000"
    },
    "answer": "B",
    "explanation": "EMV = probability x impact = 0.30 x 200,000 = $60,000.",
    "id": 82
  },
  {
    "domain": "feas_technical_justification",
    "question": "PV of future cash flows is $1.35 million for an initial investment of $1.0 million. What is the profitability index?",
    "options": {
      "A": "0.74",
      "B": "0.35",
      "C": "2.35",
      "D": "1.35"
    },
    "answer": "D",
    "explanation": "Profitability index = PV of future cash flows / initial investment = 1.35 / 1.0 = 1.35. A value above 1 indicates a positive NPV.",
    "id": 83
  },
  {
    "domain": "feas_technical_justification",
    "question": "Annual savings of $100,000 for 5 years are discounted at 10 percent. What is the present value, rounded to the nearest dollar?",
    "options": {
      "A": "$500,000",
      "B": "$62,092",
      "C": "$379,079",
      "D": "$450,000"
    },
    "answer": "C",
    "explanation": "Using the annuity factor 3.7908 for 5 years at 10 percent, PV = 100,000 x 3.7908 = $379,079. The undiscounted sum is $500,000.",
    "id": 84
  },
  {
    "domain": "feas_technical_justification",
    "question": "Weights are 40, 35, and 25 percent for cost, performance, and support. Alternative A scores 8, 6, 7 and Alternative B scores 6, 9, 8. Which statement is right?",
    "options": {
      "A": "Alternative B wins with a weighted score of 7.55 against 7.05 for Alternative A",
      "B": "Alternative A wins with a weighted score of 7.05 against 6.45 for Alternative B",
      "C": "Both score 7.0 because the weights add up to 100 percent",
      "D": "Alternative B wins with a raw score of 23 against 21 for Alternative A"
    },
    "answer": "A",
    "explanation": "A: 0.40x8 + 0.35x6 + 0.25x7 = 7.05. B: 0.40x6 + 0.35x9 + 0.25x8 = 7.55. Summing raw scores ignores the weights.",
    "id": 85
  },
  {
    "domain": "feas_technical_justification",
    "question": "Which item is typically part of a conceptual-level cost estimate for an automation alternative?",
    "options": {
      "A": "Final instrument loop sheets with tag and wiring data per device",
      "B": "A rough count of I/O points, controllers, and devices at unit prices",
      "C": "Verified as-built drawings produced after site installation",
      "D": "A tested backup copy of the final released control program"
    },
    "answer": "B",
    "explanation": "Early estimates use counts and unit costs. Loop sheets, as-built drawings, and program backups appear later in the lifecycle.",
    "id": 86
  },
  {
    "domain": "feas_technical_justification",
    "question": "An analyst compares two PLC platforms. Platform X costs less per I/O point but has higher spare parts cost. Which measure best reflects total cost?",
    "options": {
      "A": "Purchase price per I/O point at the time of order",
      "B": "Number of vendor reference sites",
      "C": "Life-cycle cost over the planned service life",
      "D": "Length of the vendor warranty alone"
    },
    "answer": "C",
    "explanation": "Life-cycle cost combines purchase, installation, maintenance, spares, and support. A purchase price alone hides later costs.",
    "id": 87
  },
  {
    "domain": "feas_technical_justification",
    "question": "Why do feasibility studies often include a technology readiness check of a proposed solution?",
    "options": {
      "A": "To finalize the I/O list and the point count for the control cabinet design",
      "B": "To produce the official operator training manual",
      "C": "To judge whether an unproven technology adds delivery risk and cost",
      "D": "To select the exact cable types for field wiring"
    },
    "answer": "C",
    "explanation": "A solution that is still experimental raises schedule and cost risk, which is a feasibility concern. The other tasks belong to later phases.",
    "id": 88
  },
  {
    "domain": "feas_technical_justification",
    "question": "A feasibility study finds a maintenance cost that grows 10 percent each year. Which correction keeps the life-cycle cost analysis realistic?",
    "options": {
      "A": "Use the first-year cost for each year to avoid speculation",
      "B": "Model maintenance with the growth rate, not a flat figure",
      "C": "Leave maintenance out of the comparison and show it separately",
      "D": "Apply the growth rate to the capital cost instead of upkeep"
    },
    "answer": "B",
    "explanation": "Life-cycle cost needs the expected profile of recurring costs. A flat figure understates the later years.",
    "id": 89
  },
  {
    "domain": "feas_technical_justification",
    "question": "At the feasibility stage, which output is the main purpose of the justification analysis?",
    "options": {
      "A": "A financial case with costs, benefits, and metrics for a decision",
      "B": "A set of approved piping and instrument diagrams for the process area",
      "C": "A signed factory acceptance test certificate for the control system",
      "D": "A final alarm list that is ready for configuration in the HMI"
    },
    "answer": "A",
    "explanation": "Justification analysis supports the decision whether to proceed. P&IDs, FAT certificates, and alarm lists are produced later.",
    "id": 90
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "A feasibility team is listing stakeholders for a plant automation upgrade. Which group is most likely to be overlooked yet has real influence on success?",
    "options": {
      "A": "Retired employees who worked on the original plant installation",
      "B": "Maintenance technicians who will support the new equipment after turnover",
      "C": "Vendors who have bid on similar projects at other sites in the past few years",
      "D": "Competitors who sell similar products into the same regional market"
    },
    "answer": "B",
    "explanation": "People who will maintain the system have practical needs and strong influence on its long-term success, but they are often left out. The other groups have little or no stake in this project.",
    "id": 91
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "On a power and interest grid, a senior executive has high power but low day-to-day interest in the project. What is the usual engagement approach?",
    "options": {
      "A": "Inform with detailed technical notes on every change to the plan",
      "B": "Keep satisfied with short, focused updates and consult on key decisions",
      "C": "Monitor with minimal communication since the person has no influence",
      "D": "Manage closely with daily involvement in every one of the project design details"
    },
    "answer": "B",
    "explanation": "High power and low interest calls for keeping the person satisfied without overloading them. Close daily management suits high power and high interest, and monitoring suits low power.",
    "id": 92
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "A shift supervisor has high interest and low power over the project decisions. Which approach fits best?",
    "options": {
      "A": "Ignore the supervisor since the person cannot approve the budget",
      "B": "Keep the supervisor satisfied with an annual summary report",
      "C": "Give the supervisor final approval authority over the project scope",
      "D": "Keep informed and use the person as a source of operating knowledge"
    },
    "answer": "D",
    "explanation": "High interest and low power stakeholders benefit from regular information, and they often provide useful field knowledge. Ignoring them risks missed needs and later resistance.",
    "id": 93
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "In a RACI chart for approval of the conceptual summary, how many people should hold the Accountable role for each item?",
    "options": {
      "A": "As many as the project needs, so that every department feels included",
      "B": "One person, so there is a single clear owner of the decision",
      "C": "Two people, so that each item has a backup owner if one is absent",
      "D": "No one, since accountability is shared by the project team as a whole"
    },
    "answer": "B",
    "explanation": "A RACI chart assigns one accountable owner per item to avoid gaps and confusion. Responsible can be several people, but Accountable is a single person.",
    "id": 94
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "Which content belongs in a conceptual summary document at the end of a feasibility study?",
    "options": {
      "A": "Factory test procedures, site test results, punch lists, acceptance sign-offs and handover certificates for each area",
      "B": "Scope, business drivers, options considered, preliminary cost and benefit, risks and a recommendation",
      "C": "Operator training records, maintenance logs, spare part lists and shift reports",
      "D": "Detailed loop diagrams, panel layouts, wiring schedules and terminal lists"
    },
    "answer": "B",
    "explanation": "The conceptual summary gives decision makers what they need to decide whether to proceed. Loop diagrams belong to design, test results to later phases, and training or maintenance records to operation.",
    "id": 95
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "What is the main purpose of the conceptual summary document?",
    "options": {
      "A": "To support a decision on whether to move the project into the Definition phase",
      "B": "To list the spare parts that the maintenance team will keep in stock",
      "C": "To give the installation crew instructions for pulling cables on site",
      "D": "To record the final as-built condition of the plant after the start-up is finished"
    },
    "answer": "A",
    "explanation": "The summary is a decision document at the end of Feasibility. Installation instructions, as-built records and spares lists belong to later phases.",
    "id": 96
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "A feasibility estimate is prepared when the project is defined to less than 1 percent of its scope. Under the AACE classification, which class is it most likely to be?",
    "options": {
      "A": "Class 5, which has the widest expected accuracy range",
      "B": "Class 3, which is used to support the budget authorization",
      "C": "Class 2, which is the typical control estimate for execution",
      "D": "Class 1, which has the narrowest expected accuracy range"
    },
    "answer": "A",
    "explanation": "AACE Class 5 estimates are prepared at very low project definition, often 0 to 2 percent, and have the widest accuracy range. Classes 1 to 3 require much more definition.",
    "id": 97
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "What does a stakeholder signature on the conceptual summary mainly show?",
    "options": {
      "A": "That the stakeholder accepts liability for later changes to the scope",
      "B": "That the stakeholder guarantees the cost estimate to the exact dollar amount",
      "C": "That the stakeholder accepts the stated scope and approach as a basis for further work",
      "D": "That the stakeholder has tested the system and approves it for operation"
    },
    "answer": "C",
    "explanation": "Sign-off shows agreement with the concept and scope at this stage. It does not guarantee the cost, approve a system that does not yet exist, or accept liability for changes.",
    "id": 98
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "Operators fear that automation will cost them their jobs and are resisting the project. Which response is the most effective?",
    "options": {
      "A": "Tell them the decision is final and that discussion is not welcome",
      "B": "Replace the operators with contractors before the project starts",
      "C": "Involve them early, explain the role changes, and describe retraining and the new tasks",
      "D": "Exclude them from meetings until the design is complete and approved by the project board"
    },
    "answer": "C",
    "explanation": "Early involvement and clear information reduce fear and build support. Excluding or dismissing people increases resistance.",
    "id": 99
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "What is the purpose of a stakeholder communication plan?",
    "options": {
      "A": "To set the sequence of the construction tasks on the site",
      "B": "To list the technical specifications of the equipment to be purchased from vendors",
      "C": "To define who receives what information, how often, and by what method",
      "D": "To record the financial returns calculated for the proposed project"
    },
    "answer": "C",
    "explanation": "A communication plan manages information flow to stakeholders. Equipment specs, financial returns and construction sequence are other documents.",
    "id": 100
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "Which feature best describes a good executive summary at the front of a conceptual summary?",
    "options": {
      "A": "A short statement of the need, the recommended option, the cost and benefit, and the decision requested",
      "B": "A detailed schedule of the shifts for the commissioning crew on the site",
      "C": "A list of every meeting held and the attendees present at each meeting",
      "D": "A long description of every instrument, with the vendor model numbers and the ranges selected for each loop"
    },
    "answer": "A",
    "explanation": "Executives need the need, the recommendation, the numbers and the decision asked of them. Instrument models, meeting lists and shift schedules do not help that decision.",
    "id": 101
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "At the feasibility gate, the review board approves funding only for the Definition phase and not for the full project. What is this practice?",
    "options": {
      "A": "A stage gate approach that releases funds one phase at a time",
      "B": "A change control approach that rejects every revision to the project scope",
      "C": "A fast-track approach that releases the entire project budget at once",
      "D": "A procurement approach that awards the contract to a single supplier"
    },
    "answer": "A",
    "explanation": "Stage gates release funding phase by phase so that the project can be stopped or reshaped as information improves. The other options describe different practices.",
    "id": 102
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "Why is a risk screening included in a feasibility study?",
    "options": {
      "A": "To prove that the project has no risk and can proceed without further review by the sponsor",
      "B": "To replace the need for a detailed hazard study that is carried out later in the design phase",
      "C": "To identify major technical, financial and safety risks early enough to influence the go or no-go decision",
      "D": "To assign the blame for failures that may occur during the operation of the new system"
    },
    "answer": "C",
    "explanation": "Early risk screening helps decide whether the project is viable. It does not assign blame, replace later hazard studies, or prove that there is no risk.",
    "id": 103
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "Which item is an example of a constraint rather than an assumption in a conceptual summary?",
    "options": {
      "A": "The vendor will deliver the equipment on the date in the quotation",
      "B": "The plant can shut down only during the two-week annual outage",
      "C": "The existing network can carry the additional traffic without upgrades",
      "D": "The operators will adapt to the new screens within one month"
    },
    "answer": "B",
    "explanation": "A constraint is a fixed limit, such as a shutdown window. The other statements are things believed true but not confirmed, which are assumptions.",
    "id": 104
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "A project's benefit statement says, 'Improve production.' What is the best revision?",
    "options": {
      "A": "Increase throughput as much as the vendor says is possible",
      "B": "Improve production in a way that will please plant management",
      "C": "Increase line throughput from 800 to 920 units per hour, measured over a quarter",
      "D": "Make the production line much better than it was before the project"
    },
    "answer": "C",
    "explanation": "A good benefit statement is measurable, with a baseline, a target and a period. Vague wording cannot be used to verify the result.",
    "id": 105
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "Engineering wants the most advanced platform, while finance wants the lowest cost. How should the feasibility team handle the conflict?",
    "options": {
      "A": "Choose the lowest cost option and exclude engineering from further meetings",
      "B": "Choose the most advanced platform and tell finance after the purchase order is placed with the vendor",
      "C": "Present the options with their cost and benefit and ask the sponsor to decide on the trade-off",
      "D": "Delay the study until the two groups reach agreement on their own"
    },
    "answer": "C",
    "explanation": "Conflicts between stakeholders go to the sponsor, supported by clear option data. Choosing one side without discussion or waiting without end does not resolve it.",
    "id": 106
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "Which statement best describes the project sponsor?",
    "options": {
      "A": "The person who runs the plant on the night shift and supervises the operating crew",
      "B": "The person who installs and wires the control panels at the site and tests each of the loops",
      "C": "The person who writes the PLC program for the new control system and tests it in the factory",
      "D": "The person who has authority and funding for the project and champions it to management"
    },
    "answer": "D",
    "explanation": "The sponsor owns the business case, provides funding and authority, and supports the project at the senior level. Installers, programmers and shift supervisors have different roles.",
    "id": 107
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "A new controller costs $450,000 and is expected to save $180,000 per year. What is the simple payback period?",
    "options": {
      "A": "0.4 years",
      "B": "5.0 years",
      "C": "4.0 years",
      "D": "2.5 years"
    },
    "answer": "D",
    "explanation": "Simple payback is cost divided by annual savings: 450,000 / 180,000 = 2.5 years. 0.4 results from inverting the ratio.",
    "id": 108
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "Who is the main audience for the conceptual summary document?",
    "options": {
      "A": "Field technicians who will terminate the wiring in the junction boxes and test each of the loops",
      "B": "Auditors who will check the as-built drawings and the maintenance records after turnover",
      "C": "Programmers who will write the control logic for the new controllers and test it in the factory",
      "D": "Decision makers such as managers and the sponsor, who may not have technical knowledge"
    },
    "answer": "D",
    "explanation": "The document supports a business decision, so it is written for managers and the sponsor in plain language. Technicians, programmers and auditors use later documents.",
    "id": 109
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "Why should a feasibility study include the 'do nothing' option?",
    "options": {
      "A": "It guarantees that the project will be cancelled at the end of the study, whatever the results show",
      "B": "It gives a baseline against which the cost and benefit of every other option can be compared",
      "C": "It removes the need to estimate the cost of the other options considered in the study",
      "D": "It is required by law before an automation project can start at an industrial site"
    },
    "answer": "B",
    "explanation": "The do nothing case shows what happens without the project and gives the comparison point. It does not decide the outcome or remove other estimates, and it is not a legal requirement.",
    "id": 110
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "Which item is normally included in the high-level schedule in a conceptual summary?",
    "options": {
      "A": "Daily task lists for each electrician and instrument technician during the construction phase",
      "B": "Shift rosters for the control room operators during the first year",
      "C": "Exact dates for each loop check and each cable pull in the plant",
      "D": "Major phase milestones and expected durations, such as definition, design, build and start-up"
    },
    "answer": "D",
    "explanation": "At this stage, only major milestones and rough durations are known. Daily tasks and loop-level dates are not yet defined.",
    "id": 111
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "The approved conceptual summary is revised after approval because the scope grew. What should be done?",
    "options": {
      "A": "Send the new version to the vendor and keep the old one for managers",
      "B": "Continue with the old version and handle the change during commissioning",
      "C": "Issue a new revision, record the change and obtain the stakeholders' approval again",
      "D": "Replace the old file with the new one so that no earlier copy remains"
    },
    "answer": "C",
    "explanation": "Controlled documents are revised with a new revision, a change record and approval. Overwriting or ignoring the change causes confusion.",
    "id": 112
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "Which deliverable belongs to the Feasibility phase and not the Design phase?",
    "options": {
      "A": "The network architecture drawings",
      "B": "The conceptual summary document",
      "C": "The instrument data sheets",
      "D": "The loop diagrams"
    },
    "answer": "B",
    "explanation": "The conceptual summary ends Feasibility. Data sheets, loop diagrams and network drawings are design deliverables.",
    "id": 113
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "A stakeholder asks for a feature that would weaken a safety function. What is the correct response?",
    "options": {
      "A": "Accept it since the stakeholder is senior and has asked for it",
      "B": "Escalate it for a risk assessment and decision, and do not accept it without review",
      "C": "Reject it silently so that the stakeholder is not informed",
      "D": "Agree now and let the commissioning team sort out the safety effects"
    },
    "answer": "B",
    "explanation": "Requests that affect safety need formal assessment and decision at the right level. Silent rejection or blind acceptance are both poor practice.",
    "id": 114
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "An automation project needs an environmental permit. Which stakeholder should be identified in the feasibility stage?",
    "options": {
      "A": "The regulatory authority that issues the permit",
      "B": "The operators who work on the second shift",
      "C": "The competitors who sell similar products to the same customers",
      "D": "The vendor's accounting staff who prepare invoices"
    },
    "answer": "A",
    "explanation": "Regulators can approve or delay the project, so they are identified early. Accounting staff, shift operators and competitors do not issue permits.",
    "id": 115
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "A site has a labor union. When should the union be engaged on an automation project that changes job duties?",
    "options": {
      "A": "Early, so that concerns are heard and agreements are followed",
      "B": "No, because automation decisions are management matters",
      "C": "When a dispute has been filed with the labor authority",
      "D": "After the system has been commissioned and the duties have changed"
    },
    "answer": "A",
    "explanation": "Early engagement avoids surprises and respects agreements. Waiting until after change or until a dispute occurs raises risk.",
    "id": 116
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "Why are customers and suppliers sometimes listed as stakeholders in an automation feasibility study?",
    "options": {
      "A": "The project may change product quality, lead times or supply arrangements that affect them",
      "B": "They are the people who will program the controller and configure the screens for the plant",
      "C": "They sign the safety integrity level verification documents for the new safety functions",
      "D": "They are responsible for the daily operation of the control room and of the process"
    },
    "answer": "A",
    "explanation": "Changes in quality, lead times or supply can affect customers and suppliers. They do not program, verify safety, or operate the control room.",
    "id": 117
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "What should happen if stakeholders do not accept the conceptual summary?",
    "options": {
      "A": "Cancel the project at once without recording the reasons for the decision or telling the sponsor",
      "B": "Proceed to the Definition phase anyway and ignore the objections raised",
      "C": "Ask the vendor to approve the document in place of the stakeholders",
      "D": "Identify and address their concerns, revise the concept if needed, and seek approval again"
    },
    "answer": "D",
    "explanation": "Acceptance is a gate, so concerns are addressed and the concept revised. Proceeding anyway or cancelling without record skips the gate.",
    "id": 118
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "Which statement best describes the project champion at the plant level?",
    "options": {
      "A": "The person who issues the purchase order to the equipment supplier",
      "B": "The person who tests the safety system and signs the proof test record for the plant",
      "C": "The person who maintains the historian server in the office network",
      "D": "A respected person who promotes the benefits to colleagues and helps build support"
    },
    "answer": "D",
    "explanation": "A champion builds acceptance among peers. Purchasing, testing and server maintenance are different roles.",
    "id": 119
  },
  {
    "domain": "feas_stakeholder_conceptual",
    "question": "A conceptual summary shows a single cost figure without stating its estimate class or accuracy range. What is the main problem?",
    "options": {
      "A": "Readers may treat a rough number as a firm budget, so the class and range should be stated",
      "B": "The figure will be rejected by the vendor because it lacks a signature page from the sponsor",
      "C": "The figure becomes the final contract price once the sponsor has read it in the document",
      "D": "The figure cannot be compared with other options because the currencies of the quotes differ"
    },
    "answer": "A",
    "explanation": "An early estimate has a wide range, and stating the class and range prevents it being read as a commitment. Vendor signatures, currency and contract price are not the issue.",
    "id": 120
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A plant manager asks what a user requirements specification (URS) is for. Which answer is the most accurate?",
    "options": {
      "A": "It lists the vendor part numbers and wiring details chosen for the final installed control system.",
      "B": "It defines the network addressing plan and the rack layout for each of the controller cabinets.",
      "C": "It states what the users need the system to do in testable terms, without prescribing the design solution.",
      "D": "It records the test results gathered during the site acceptance testing of the finished automation system."
    },
    "answer": "C",
    "explanation": "A URS captures needs and expected behavior so that later design and testing can be checked against it. Part numbers and wiring belong to detailed design, test results belong to acceptance records, and addressing plans belong to network design.",
    "id": 121
  },
  {
    "domain": "def_requirements_strategy",
    "question": "Which of the following is a non-functional requirement for a new packaging line control system?",
    "options": {
      "A": "The control system shall achieve 99.5 percent availability measured over each calendar year.",
      "B": "The control system shall stop the filler when the low-level switch in the hopper opens.",
      "C": "The control system shall start the infeed conveyor when the operator presses the start button.",
      "D": "The control system shall display the current reject count on the main operator screen."
    },
    "answer": "A",
    "explanation": "Availability describes how well the system performs, so it is non-functional. Starting a conveyor, showing a count and stopping a filler describe specific behaviors, which are functional requirements.",
    "id": 122
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A requirements review finds the statement 'The HMI shall be user-friendly.' What is the best action?",
    "options": {
      "A": "Keep the statement because general wording gives the integrator room to choose the best layout.",
      "B": "Rewrite it as a measurable statement, such as the time for a trained operator to acknowledge an alarm.",
      "C": "Move the statement to the assumptions list because it describes a general quality of the screens.",
      "D": "Replace it with a list of the screen colors and fonts the vendor normally uses in its templates."
    },
    "answer": "B",
    "explanation": "A requirement has to be verifiable. Vague words such as friendly cannot be tested, so it needs a measurable criterion. Assumptions are conditions taken as true, not requirements, and vendor defaults do not express the user need.",
    "id": 123
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A project has 150 digital inputs, 60 digital outputs, 40 analog inputs and 20 analog outputs. The URS asks for 20 percent spare capacity on every I/O type. What is the total I/O point count to provision, rounded up to whole points per type?",
    "options": {
      "A": "340 points",
      "B": "270 points",
      "C": "290 points",
      "D": "324 points"
    },
    "answer": "D",
    "explanation": "Per type with spare: 150 x 1.2 = 180, 60 x 1.2 = 72, 40 x 1.2 = 48, 20 x 1.2 = 24. The sum is 324. The base count is 270, and 20 percent of that is 54, giving 324 as well. The other totals do not apply the same percentage to every type.",
    "id": 124
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A requirements traceability matrix is kept through the project. What is its main use?",
    "options": {
      "A": "It ranks the project risks by probability and impact so the sponsor can approve contingency funds.",
      "B": "It lists each stakeholder with the meetings attended so the project manager can plan project communications and reports.",
      "C": "It links each requirement to the design element and to the test that proves it, so no requirement is left untested.",
      "D": "It compares the vendor quotations line by line so the buyer can select the lowest compliant bid."
    },
    "answer": "C",
    "explanation": "Traceability connects needs to design and to verification. Risk ranking belongs to a risk register, stakeholder attendance to a communications plan, and quotation comparison to a bid evaluation.",
    "id": 125
  },
  {
    "domain": "def_requirements_strategy",
    "question": "During requirements gathering, the project team has interviewed engineers and managers but not maintenance technicians. What is the most likely consequence?",
    "options": {
      "A": "The safety integrity level of the safety functions will need to be recalculated for the plant.",
      "B": "The control philosophy will be rejected by the regulator before the factory acceptance test begins.",
      "C": "The final cost estimate will drop because maintenance needs are normally covered by the vendor warranty period.",
      "D": "Maintainability needs such as accessible test points and diagnostics may be missing from the requirements."
    },
    "answer": "D",
    "explanation": "Stakeholders who will maintain the system know the practical needs for diagnostics, access and spares. Leaving them out is a classic source of missed requirements. Warranty coverage, SIL calculations and regulator rejection do not follow directly from this gap.",
    "id": 126
  },
  {
    "domain": "def_requirements_strategy",
    "question": "What is the main difference between a process narrative and a control philosophy?",
    "options": {
      "A": "A narrative is written after commissioning, while the philosophy is written before the feasibility study.",
      "B": "A narrative lists the instrument tags and ranges, while the philosophy lists the spare parts for the plant.",
      "C": "A narrative covers the safety functions, while the philosophy covers the normal operating modes of the plant and its utilities.",
      "D": "A narrative describes how the process operates, while the philosophy describes how the control system will manage it."
    },
    "answer": "D",
    "explanation": "The process narrative explains the process in plain language. The control philosophy explains the control strategy, modes, interlocks and operator interaction. Neither is limited to safety or spares, and both are produced before detailed design.",
    "id": 127
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A new plant needs to say how alarms will be prioritized, classified and reported to operators. Which document records those decisions?",
    "options": {
      "A": "The factory acceptance test procedure, issued before the controller programs are loaded.",
      "B": "The loop diagram set, issued with the installation details for each field instrument.",
      "C": "The alarm philosophy document, written to the ISA-18.2 lifecycle approach.",
      "D": "The network drawing, issued with the switch configuration for the control room."
    },
    "answer": "C",
    "explanation": "ISA-18.2 expects an alarm philosophy to set definitions, priorities, classification and performance targets. Loop diagrams, network drawings and test procedures serve different purposes.",
    "id": 128
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A site has 400 analog control loops in a continuous process and wants integrated engineering, a single database and advanced regulatory control. Which platform is usually the best fit for the automation strategy?",
    "options": {
      "A": "A distributed control system with an integrated engineering database",
      "B": "A standalone relay panel with timers for each of the loops",
      "C": "A data logger network used to record the readings without control",
      "D": "A set of independent programmable logic controllers with separate databases"
    },
    "answer": "A",
    "explanation": "A DCS is designed for large continuous processes with many analog loops and one shared database. Relay panels cannot handle that loop count, and independent PLCs with separate databases lose the integration the site wants. A logger does not control.",
    "id": 129
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A requirement is changed twice after the requirements baseline was approved. What should the team do first?",
    "options": {
      "A": "Ask the vendor to absorb the change under the original price since the scope is broadly the same as quoted.",
      "B": "Hold the changes until the factory acceptance test and then handle them as deviations.",
      "C": "Update the specification quietly so that the document shows the newest version of the wording.",
      "D": "Process each change through the formal change control procedure and assess its cost and schedule effect."
    },
    "answer": "D",
    "explanation": "A baseline is protected by change control so that effects on cost, schedule and design are known and approved. Quiet edits and vendor absorption bypass that, and waiting for FAT delays a decision that is cheapest early.",
    "id": 130
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A project team ranks needs as 'must have', 'should have', 'could have' and 'will not have this time'. Which technique is this?",
    "options": {
      "A": "Weighted scoring of the vendor proposals received",
      "B": "Pareto analysis of the failure causes found",
      "C": "MoSCoW prioritization of the requirement list",
      "D": "Critical path scheduling of the project tasks"
    },
    "answer": "C",
    "explanation": "MoSCoW sorts requirements into must, should, could and won't categories. Pareto analysis ranks causes, weighted scoring compares alternatives, and critical path scheduling sequences tasks.",
    "id": 131
  },
  {
    "domain": "def_requirements_strategy",
    "question": "Which set of attributes is most useful to record for every requirement in a requirements database?",
    "options": {
      "A": "Vendor name, delivery date, invoice number and payment terms",
      "B": "Unique identifier, source, priority and verification method",
      "C": "Operator shift, alarm count, report number and approval date",
      "D": "Cabinet number, cable color, panel size and breaker rating"
    },
    "answer": "B",
    "explanation": "A unique ID, the source stakeholder, a priority and how it will be verified allow tracking and testing. The other sets mix in hardware, purchasing or operating data that are not attributes of a requirement.",
    "id": 132
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A requirement states: 'The operator shall be able to view the level of tank T-101 from the control room.' Which verification method is the most direct?",
    "options": {
      "A": "Demonstration, by showing the level on the operator screen during testing",
      "B": "Similarity, by citing a different plant that has a comparable screen layout",
      "C": "Inspection, by checking the data sheet of the level transmitter at the supplier",
      "D": "Analysis, by modelling the plant dynamics with the vendor's simulation program"
    },
    "answer": "A",
    "explanation": "A viewing capability is shown by operating the screen, which is demonstration. Analysis, document inspection and similarity are weaker for a simple observable function.",
    "id": 133
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A team has limited time to collect user needs from 40 operators across three shifts. Which approach gives the broadest input with the least effort?",
    "options": {
      "A": "One long interview with the plant manager, who will relay the operators' views to the project team",
      "B": "Short structured surveys followed by workshops with representatives from each shift",
      "C": "A single design meeting held on the day shift with the engineering staff",
      "D": "A review of the equipment brochures supplied by the shortlisted vendors"
    },
    "answer": "B",
    "explanation": "Surveys reach many people quickly, and workshops resolve differences and add detail. Relying on one manager, vendor brochures or a single shift misses key users.",
    "id": 134
  },
  {
    "domain": "def_requirements_strategy",
    "question": "The existing field wiring uses 24 VDC loop power and 4-20 mA signals, and the owner will not replace it. How should this be recorded?",
    "options": {
      "A": "As a risk to be closed once the vendor has delivered the controller panels.",
      "B": "As a functional requirement for the operator display of analog values.",
      "C": "As an assumption that the operators will confirm during the training period",
      "D": "As a constraint in the requirements, because it limits the available design choices."
    },
    "answer": "D",
    "explanation": "A constraint is a fixed condition that limits the solution. It is not an operator function, and it is already known so it is not an assumption to be validated later, nor a risk.",
    "id": 135
  },
  {
    "domain": "def_requirements_strategy",
    "question": "In a requirements document, which wording is the standard way to mark a mandatory requirement?",
    "options": {
      "A": "The word 'might'",
      "B": "The word 'may'",
      "C": "The word 'shall'",
      "D": "The word 'could'"
    },
    "answer": "C",
    "explanation": "Specifications conventionally use 'shall' for mandatory requirements, 'should' for recommendations and 'may' for options. Words like might and could do not state a binding need.",
    "id": 136
  },
  {
    "domain": "def_requirements_strategy",
    "question": "Two vendors are scored on cost, support and integration with weights of 40, 35 and 25 percent. Vendor X scores 8, 6 and 9. Vendor Y scores 7, 9 and 7. Which result is correct?",
    "options": {
      "A": "Vendor X wins with a weighted score of 7.55 against 7.30 for Vendor Y.",
      "B": "Vendor Y wins with a weighted score of 7.90 against 7.35 for Vendor X.",
      "C": "Vendor X and Vendor Y tie because the totals of the raw scores are equal at 23.",
      "D": "Vendor Y wins with a weighted score of 7.70 against 7.55 for Vendor X."
    },
    "answer": "D",
    "explanation": "Vendor X: 0.40 x 8 + 0.35 x 6 + 0.25 x 9 = 3.20 + 2.10 + 2.25 = 7.55. Vendor Y: 2.80 + 3.15 + 1.75 = 7.70. The raw sums are 23 for both, which is why weighting matters.",
    "id": 137
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A requirement says the output must respond within 100 ms of an input change. The controller scan time is 30 ms and the input filter adds 10 ms. Using the rule that the worst-case response is about two scans plus the delays, what is the estimate?",
    "options": {
      "A": "About 70 ms, which meets the 100 ms requirement with some margin left",
      "B": "About 30 ms, which meets the requirement because it equals one scan",
      "C": "About 40 ms, which meets the requirement with a wide margin",
      "D": "About 110 ms, which fails the requirement by a small amount"
    },
    "answer": "A",
    "explanation": "A change can arrive just after the scan reads inputs, so the worst case is about two scans: 2 x 30 + 10 = 70 ms. That is within 100 ms. Using a single scan underestimates the delay.",
    "id": 138
  },
  {
    "domain": "def_requirements_strategy",
    "question": "An owner has an aging control system and wants to replace it while the plant keeps producing. Which strategy best limits the production risk?",
    "options": {
      "A": "A single weekend cutover of the entire plant with no fallback plan",
      "B": "A delay until the old system fails so the need is undeniable",
      "C": "A cutover that starts before the new system has been fully tested",
      "D": "A phased cutover, moving one unit at a time with a tested fallback"
    },
    "answer": "D",
    "explanation": "Phased migration limits the exposure at each step and keeps a way back. Cutting everything at once without a fallback, or starting before testing, adds risk, and waiting for failure puts production at risk.",
    "id": 139
  },
  {
    "domain": "def_requirements_strategy",
    "question": "Where should an automation project capture the company's required standards for instrument tagging and graphics colors?",
    "options": {
      "A": "In the vendor's marketing proposal returned with the initial price quotation",
      "B": "In the requirements and the project standards, referenced from the basis of design",
      "C": "In the maintenance records started once the first spare part is ordered for the plant",
      "D": "In the operator training materials issued after the plant is handed over to operations"
    },
    "answer": "B",
    "explanation": "Company standards need to be stated early so design and development follow them. Training materials, maintenance records and marketing proposals appear too late or do not bind the project.",
    "id": 140
  },
  {
    "domain": "def_requirements_strategy",
    "question": "What does 'baselining' the requirements mean?",
    "options": {
      "A": "Copying the requirements into the design documents so the originals can be discarded.",
      "B": "Approving a specific version as the reference point, so later changes are controlled.",
      "C": "Measuring the process variables at plant start-up to establish normal operating values.",
      "D": "Reducing the requirements to the smallest set that the vendor can supply at no cost."
    },
    "answer": "B",
    "explanation": "A baseline is an approved version that serves as the reference, and changes to it follow change control. It does not mean trimming, discarding originals or process measurements.",
    "id": 141
  },
  {
    "domain": "def_requirements_strategy",
    "question": "The plant is in an area classified Class I, Division 2. At what point should this fact first be captured?",
    "options": {
      "A": "In the requirements as an environmental and regulatory constraint, because it affects equipment choices",
      "B": "During operator training, so that the operators can learn the area boundaries and the hazards",
      "C": "At the final turnover, when the as-built drawings are collected for the owner and the operators",
      "D": "After the factory acceptance test, once the cabinets are ready for shipping to the site"
    },
    "answer": "A",
    "explanation": "Area classification limits equipment, enclosures and wiring methods, so it has to be known during requirements. Finding out at FAT, training or turnover would force costly rework.",
    "id": 142
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A historian must keep one-second data for 60 tags for 90 days at full resolution. Which requirement type does this describe?",
    "options": {
      "A": "A data retention requirement that sizes the storage for the system",
      "B": "A procurement requirement that sets the warranty period for the server hardware",
      "C": "A training requirement that sets the hours of instruction for the operators",
      "D": "A safety requirement that sets the integrity level of the instrumented functions"
    },
    "answer": "A",
    "explanation": "Retention period and sampling rate drive the storage size, which makes it a data requirement. It says nothing about safety integrity, warranty or training.",
    "id": 143
  },
  {
    "domain": "def_requirements_strategy",
    "question": "Plant security staff need contractors to reach a skid controller from home. How should this need be treated in the requirements?",
    "options": {
      "A": "Leave it out, since remote support is a decision for the vendor to make after the plant has entered service.",
      "B": "Treat it as a training topic and describe how the contractors should connect from home.",
      "C": "State it as a remote access requirement with authentication and logging, so the design can protect it.",
      "D": "Record it as a safety function because remote access changes the physical plant hazards."
    },
    "answer": "C",
    "explanation": "Remote access has security implications and must be stated early so zones, conduits and controls can be designed. Leaving it out invites an unplanned and unprotected connection.",
    "id": 144
  },
  {
    "domain": "def_requirements_strategy",
    "question": "An operator can supervise about 200 control loops comfortably, and the plant has 800 loops. Which requirement does this most directly influence?",
    "options": {
      "A": "The size of the cable trays between the field junction boxes and the cabinets",
      "B": "The number of operator stations and the way the plant is divided into operating areas",
      "C": "The grounding resistance specified for the main electrical building on the site",
      "D": "The scan rate of the safety controller used for the emergency shutdown system"
    },
    "answer": "B",
    "explanation": "Span of control sets how many operators are needed and how areas are divided, which shapes console and screen design. Scan rate, cable trays and grounding are unrelated to operator span.",
    "id": 145
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A system must be available 99.5 percent of the time over a year of 8,760 hours. What is the maximum allowed downtime?",
    "options": {
      "A": "About 43.8 hours per year",
      "B": "About 438 hours per year",
      "C": "About 4.4 hours per year",
      "D": "About 87.6 hours per year"
    },
    "answer": "A",
    "explanation": "Allowed unavailability is 0.5 percent, so 8,760 x 0.005 = 43.8 hours. The other values come from the wrong decimal position.",
    "id": 146
  },
  {
    "domain": "def_requirements_strategy",
    "question": "An availability requirement of 99.99 percent cannot be met by a single controller. Which design decision most directly follows from it?",
    "options": {
      "A": "Specifying redundant controllers, power supplies and networks where a single failure would stop the process",
      "B": "Specifying larger operator screens so that alarms can be seen more easily by the crew",
      "C": "Specifying a longer scan time so that the controller works at lower load for most of each day",
      "D": "Specifying a paper logbook for the operators to use during every plant shutdown in the unit"
    },
    "answer": "A",
    "explanation": "High availability usually comes from redundancy that removes single points of failure. Scan time, screen size or paper logbooks do not raise availability.",
    "id": 147
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A fit-gap analysis is carried out on a candidate platform. What does it show?",
    "options": {
      "A": "Which operators will require the longest training before the system is commissioned",
      "B": "Which stakeholders have the greatest influence over the project funding approval and the choice of platform",
      "C": "Which instruments in the field have the highest calibration frequency in the plant",
      "D": "Which requirements the platform meets directly and which need customization or another solution"
    },
    "answer": "D",
    "explanation": "A fit-gap analysis compares requirements with what the candidate offers, exposing the gaps. The other options describe training, calibration and stakeholder analysis.",
    "id": 148
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A plant wants production orders sent from the ERP system to the batch controller. Which standard is the usual guide for defining that interface?",
    "options": {
      "A": "ISA-95, which defines enterprise and control system integration",
      "B": "ISA-101, which defines the design of the human machine interface",
      "C": "ISA-18.2, which defines the lifecycle for the alarm system",
      "D": "ISA-5.1, which defines instrumentation symbols and identification"
    },
    "answer": "A",
    "explanation": "ISA-95 models the information exchange between business and manufacturing control levels. ISA-5.1 is about symbols, ISA-18.2 about alarms, and ISA-101 about HMI design.",
    "id": 149
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A batch plant needs the requirements to describe recipes, units and phases in a standard way. Which standard offers that model?",
    "options": {
      "A": "ISA-20",
      "B": "ISA-84",
      "C": "ISA-88",
      "D": "ISA-62443"
    },
    "answer": "C",
    "explanation": "ISA-88 defines the batch control models and terminology for recipes, equipment and procedures. ISA-84 is for safety instrumented systems, ISA-62443 for industrial cybersecurity, and ISA-20 for instrument specification forms.",
    "id": 150
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A pharmaceutical plant must meet 21 CFR Part 11 for electronic records. Which requirement should the URS include?",
    "options": {
      "A": "Secure, time-stamped audit trails for creating, changing or deleting electronic records",
      "B": "A target scan time for the safety controller used on the packaging line today",
      "C": "A preferred vendor for field cabling used between the junction boxes and cabinets",
      "D": "A minimum cabinet door size that allows two technicians to work at once"
    },
    "answer": "A",
    "explanation": "Part 11 expects controlled electronic records and audit trails. The other items do not follow from that rule.",
    "id": 151
  },
  {
    "domain": "def_requirements_strategy",
    "question": "Which statement describes good acceptance criteria for a requirement?",
    "options": {
      "A": "They state the preferences of the person who wrote the requirement in general terms.",
      "B": "They state a measurable pass condition that a tester can check without interpretation.",
      "C": "They are written by the vendor after the factory acceptance test has been finished.",
      "D": "They are kept out of the specification until the customer finds a problem."
    },
    "answer": "B",
    "explanation": "Acceptance criteria give clear, testable pass conditions so that verification is objective. They need to be agreed up front, not written after testing or left out.",
    "id": 152
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A project sponsor signs the URS. What does this signature mainly confirm?",
    "options": {
      "A": "That the control system programs have been tested and are approved for plant operation by the safety team",
      "B": "That the project budget has been spent and the final invoice can be released for payment",
      "C": "That the stakeholders agree the requirements express their needs and can be used as the baseline",
      "D": "That the vendor has accepted liability for a later failure of the installed system"
    },
    "answer": "C",
    "explanation": "Sign-off shows that the needs are agreed and that the document is the baseline for design. It does not shift liability, approve programs that do not yet exist, or release payment.",
    "id": 153
  },
  {
    "domain": "def_requirements_strategy",
    "question": "Operators struggle to describe what they want from new graphics. Which technique is most helpful in requirements gathering?",
    "options": {
      "A": "Copying the screens of a different industry without operator review",
      "B": "Showing a simple mock-up or prototype screen and collecting feedback",
      "C": "Waiting until the screens are finished and asking for comments after start-up",
      "D": "Sending the operators a long questionnaire about network protocols"
    },
    "answer": "B",
    "explanation": "Prototypes make abstract needs concrete, so users can react to something visible. Technical questionnaires and late feedback do not help, and copying without review ignores the local needs.",
    "id": 154
  },
  {
    "domain": "def_requirements_strategy",
    "question": "Operations wants alarms to be shown in red and maintenance wants them in blue. How should the conflict be handled?",
    "options": {
      "A": "Apply the first request that was received and ignore the second request from the maintenance department staff.",
      "B": "Bring both groups together, refer to the standards and project philosophy, and record the agreed decision.",
      "C": "Let the vendor pick the color that is cheaper to implement for the whole project.",
      "D": "Postpone the decision until the plant is running and then ask the operators again later."
    },
    "answer": "B",
    "explanation": "Conflicts are resolved by involving the stakeholders, using the agreed standards, and documenting the result. Choosing by cost or arrival order ignores the need, and postponing creates rework.",
    "id": 155
  },
  {
    "domain": "def_requirements_strategy",
    "question": "Why should assumptions be listed in the requirements document?",
    "options": {
      "A": "So that they replace requirements that are too hard to measure or verify",
      "B": "So that the operators can skip the training on the normal operating modes",
      "C": "So that the vendor is relieved of responsibility for the delivered system and its documents",
      "D": "So that they can be checked later and the plan revisited if one turns out to be false"
    },
    "answer": "D",
    "explanation": "Assumptions are conditions treated as true for planning. Listing them lets the team validate them and respond if one fails. They do not move responsibility or replace requirements.",
    "id": 156
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A team keeps adding extra features that no stakeholder asked for because the engineers think they are impressive. What is this behavior called?",
    "options": {
      "A": "Commissioning",
      "B": "Decommissioning",
      "C": "Gold plating",
      "D": "Baselining"
    },
    "answer": "C",
    "explanation": "Gold plating means adding features beyond the stated requirements, which adds cost and risk. The other terms describe approval of a reference, removal from service, and start-up.",
    "id": 157
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A skid vendor offers a wireless transmitter for a temporary measurement in a place with no cable routes. Which factor should be weighed first in the technical approach analysis?",
    "options": {
      "A": "The number of pages in the user manual compared with the other devices on the site",
      "B": "The color of the transmitter housing compared with the other field devices installed in the area",
      "C": "Signal reliability, battery life and security of the wireless link compared with the process need",
      "D": "The vendor's preferred shipping method compared with other freight options in use at the site"
    },
    "answer": "C",
    "explanation": "The wireless option depends on reliability, power and security measured against the measurement need. Color, shipping and manual length do not decide fitness.",
    "id": 158
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A project defines which functions the operator performs and which the system performs on its own. What is being decided?",
    "options": {
      "A": "The class of the cost estimate for the project",
      "B": "The calibration interval for the field instruments",
      "C": "The level of automation in the strategy",
      "D": "The grounding scheme for the control cabinets"
    },
    "answer": "C",
    "explanation": "Choosing how much the system does versus the operator sets the level of automation. Estimate class, calibration and grounding are different decisions.",
    "id": 159
  },
  {
    "domain": "def_requirements_strategy",
    "question": "An owner asks suppliers for general information about available products before the requirements are final. Which document is most suitable?",
    "options": {
      "A": "A purchase order",
      "B": "A turnover package",
      "C": "A factory acceptance test report",
      "D": "A request for information (RFI)"
    },
    "answer": "D",
    "explanation": "An RFI collects general supplier information early, without committing to purchase. A purchase order commits funds, and a FAT report and turnover package belong to later phases.",
    "id": 160
  },
  {
    "domain": "def_requirements_strategy",
    "question": "Which of these deliverables belongs to the Definition phase rather than the Design phase?",
    "options": {
      "A": "The panel wiring drawings",
      "B": "The instrument installation details",
      "C": "The basis of design",
      "D": "The loop diagrams"
    },
    "answer": "C",
    "explanation": "The basis of design records the agreed approach and requirements and belongs to Definition. Loop diagrams, wiring drawings and installation details are detailed design outputs.",
    "id": 161
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A requirement states that a pump station shall be repaired within four hours of a failure. Which quality does this describe?",
    "options": {
      "A": "Interoperability, expressed as a supported protocol list",
      "B": "Maintainability, expressed as a mean time to repair target",
      "C": "Usability, expressed as the number of screens per operator",
      "D": "Safety integrity, expressed as a probability of failure on demand"
    },
    "answer": "B",
    "explanation": "A repair time target is a maintainability requirement measured by MTTR. PFD describes safety integrity, protocol lists describe interoperability, and screens per operator relate to usability.",
    "id": 162
  },
  {
    "domain": "def_requirements_strategy",
    "question": "What is the difference between verification and validation of requirements?",
    "options": {
      "A": "Verification checks the user need with a survey, while validation checks that the drawings carry the correct numbers.",
      "B": "Verification is done by the owner after turnover, while validation is done by the vendor in the factory.",
      "C": "Verification applies to the software of the system, while validation applies to the hardware of the system.",
      "D": "Verification checks that the system meets the specified requirements, while validation checks it meets the real user need."
    },
    "answer": "D",
    "explanation": "Verification asks whether the system was built to the specification, and validation asks whether it satisfies the intended use. The other pairings confuse timing or scope.",
    "id": 163
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A requirement keeps changing because the operations team has not agreed on the product recipes. How should the risk be handled?",
    "options": {
      "A": "Log it as a requirements volatility risk, fix the open items with owners and dates, and apply change control.",
      "B": "Remove the recipe functions from the scope so that nothing remains to change later in the whole project schedule.",
      "C": "Ask the vendor to guess the recipes so the programming can start on schedule.",
      "D": "Ignore it until the factory acceptance test, when the real recipes will be loaded."
    },
    "answer": "A",
    "explanation": "Volatile requirements are a risk that needs an owner, a date and controlled changes. Ignoring it, guessing, or silently removing scope hides the problem.",
    "id": 164
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A cause and effect chart is prepared for the shutdown logic. At which stage does it first add the most value in the requirements?",
    "options": {
      "A": "To list the cable sizes used for each of the shutdown valves and their trays",
      "B": "To communicate which process conditions trigger which protective actions, for review by stakeholders",
      "C": "To record the calibration results of the transmitters during the site visit",
      "D": "To show the physical layout of the control room consoles and the operator desks in the new building"
    },
    "answer": "B",
    "explanation": "A cause and effect chart makes the intended protective logic readable by operations, process and safety staff. Cable sizes, console layout and calibration results are unrelated.",
    "id": 165
  },
  {
    "domain": "def_requirements_strategy",
    "question": "Which operating modes should a good set of control requirements describe?",
    "options": {
      "A": "Start-up, normal running, shutdown, maintenance and abnormal conditions",
      "B": "Manual ordering, automatic ordering, special ordering and bulk ordering of spares",
      "C": "Local, remote, wireless and wired connection modes for the operator stations",
      "D": "Daytime, night time, weekend and holiday time, each with its own set of duties"
    },
    "answer": "A",
    "explanation": "Control requirements describe how the system behaves in each mode of the process, including abnormal states. The alternatives describe time, access methods or purchasing and are not process modes.",
    "id": 166
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A vendor claims its platform meets a requirement, but the owner wants proof. Which evidence is the strongest during the definition phase?",
    "options": {
      "A": "A statement from the vendor's sales representative at a trade show or demonstration",
      "B": "A reference installation visit or a demonstration against the actual requirement",
      "C": "A slide in the sales presentation that lists the feature with a short description",
      "D": "A price list that shows the feature as an optional item with a licence cost"
    },
    "answer": "B",
    "explanation": "Objective evidence from a real installation or a demonstration is stronger than claims. Slides, spoken statements and price lists only show that a feature is offered.",
    "id": 167
  },
  {
    "domain": "def_requirements_strategy",
    "question": "The requirement says: 'The system shall log every operator action with the user name and a time stamp.' Which stakeholder concern does it most directly serve?",
    "options": {
      "A": "Increase of the plant's production rate",
      "B": "Accountability and traceability of actions",
      "C": "Reduction of the controller scan time",
      "D": "Prevention of a fire in the control room"
    },
    "answer": "B",
    "explanation": "Logging user names and time stamps supports accountability and later investigation. Scan time, fire protection and throughput are not served by the log.",
    "id": 168
  },
  {
    "domain": "def_requirements_strategy",
    "question": "A technical approach study compares building a custom application with buying a configurable product. Which factor favors buying?",
    "options": {
      "A": "A configurable product is easier to hide from the internal audit staff.",
      "B": "A custom application usually ends with a lower cost to the owner for later changes and upgrades.",
      "C": "A custom application eliminates the need for testing before start-up.",
      "D": "A configurable product has a supported upgrade path and a lower long-term maintenance burden."
    },
    "answer": "D",
    "explanation": "Products with vendor support reduce the long-term effort of maintenance and upgrades. Custom work tends to cost more later and still needs testing, and audit visibility is not a valid factor.",
    "id": 169
  },
  {
    "domain": "def_requirements_strategy",
    "question": "The URS lists a requirement for 'good performance'. A reviewer rejects it. Which reason is the most accurate?",
    "options": {
      "A": "It cannot be verified because no measurable criterion is given for the tester.",
      "B": "It should have been placed in the factory acceptance test report of the vendor.",
      "C": "It uses a word that is not accepted in specifications written by an owner.",
      "D": "It duplicates a requirement that is already written in the P&ID of the plant."
    },
    "answer": "A",
    "explanation": "A requirement without a measurable criterion cannot be proven met. The other reasons are not valid grounds.",
    "id": 170
  },
  {
    "domain": "def_basis_of_design",
    "question": "A team has an approved feasibility study and now writes a document that fixes the control philosophy, I/O estimate, architecture and applicable standards before detailed engineering starts. Which lifecycle phase owns this document?",
    "options": {
      "A": "Development, since the architecture is confirmed once programming starts",
      "B": "System Design, since the basis of design is produced with the loop drawings",
      "C": "Definition, since the basis of design is set before design begins",
      "D": "Feasibility Study, since scope and budget are fixed in the same document"
    },
    "answer": "C",
    "explanation": "The basis of design is a Definition phase deliverable that sets the technical frame for the later design work. Design produces detailed drawings, feasibility decides whether to proceed, and development builds the system.",
    "id": 171
  },
  {
    "domain": "def_basis_of_design",
    "question": "A project engineer counted 240 I/O points from the P&IDs. The basis of design requires installed spare capacity of 20 percent of the counted points, added on top of the count. How many points should the system be sized for?",
    "options": {
      "A": "264 points, from 240 increased by a 10 percent margin",
      "B": "260 points, from 240 plus a flat 20",
      "C": "300 points, from 240 divided by 0.8",
      "D": "288 points, from 240 multiplied by 1.2"
    },
    "answer": "D",
    "explanation": "Spare defined as 20 percent of the counted points added on top gives 240 x 1.2 = 288. Dividing by 0.8 would define spare as 20 percent of total capacity, which is a different statement. Adding a flat 20 or using 10 percent does not match the stated requirement.",
    "id": 172
  },
  {
    "domain": "def_basis_of_design",
    "question": "Which statement best describes the purpose of a control philosophy within the basis of design?",
    "options": {
      "A": "It gives the step by step test procedure used during site acceptance",
      "B": "It records the contract price, payment milestones and penalty terms agreed with the vendor in the contract",
      "C": "It lists the wire sizes and terminal numbers used in each junction box",
      "D": "It explains the intended control strategy, modes, interlocks and operator actions"
    },
    "answer": "D",
    "explanation": "A control philosophy describes the intended control strategy, operating modes, permissives and operator interaction at a conceptual level. Wiring details belong to detailed design, commercial terms to the contract, and test steps to the test documents.",
    "id": 173
  },
  {
    "domain": "def_basis_of_design",
    "question": "During a basis of design review, the operations manager asks why the document lists the site ambient temperature range, altitude and area classification. What is the best answer?",
    "options": {
      "A": "They define the operator training hours and the support response times that the vendor will provide",
      "B": "They set equipment ratings, enclosure types and protection methods chosen later",
      "C": "They fix the programming language used for the control logic",
      "D": "They provide inputs for the payback period in the financial model"
    },
    "answer": "B",
    "explanation": "Environmental and area conditions are design inputs that drive enclosure ratings, temperature derating and protection techniques. They do not set payback, training hours or programming language.",
    "id": 174
  },
  {
    "domain": "def_basis_of_design",
    "question": "A basis of design states that all alarms will follow an alarm philosophy aligned with ISA-18.2. What does this commitment most directly establish for later phases?",
    "options": {
      "A": "A color scheme that shows alarms as red text on a black background",
      "B": "A defined alarm lifecycle with prioritization, rationalization and performance monitoring",
      "C": "A fixed number of 500 alarms for the plant, set at the design stage",
      "D": "A security zone model that separates the control network from the business network and the internet"
    },
    "answer": "B",
    "explanation": "ISA-18.2 covers the management lifecycle of alarm systems, including philosophy, rationalization, priority and monitoring. It does not set a fixed alarm count, a color scheme (an HMI matter under ISA-101), or network zones (ISA/IEC 62443).",
    "id": 175
  },
  {
    "domain": "def_basis_of_design",
    "question": "The stakeholders approve a user requirements specification, and later the project team writes a basis of design. How do the two documents differ?",
    "options": {
      "A": "The URS states how the system will be built, and the basis of design lists what users want",
      "B": "The URS states what users need, and the basis of design states the technical approach chosen",
      "C": "The URS is written after commissioning, and the basis of design after the first audit",
      "D": "The URS covers project cost, and the basis of design covers the project schedule"
    },
    "answer": "B",
    "explanation": "A URS captures needs and expectations from the user perspective. The basis of design converts those needs into agreed technical design criteria and strategy. The reverse description, a cost and schedule split, or a post-commissioning URS are all incorrect.",
    "id": 176
  },
  {
    "domain": "def_basis_of_design",
    "question": "A requirement in the URS reads: the system shall record batch temperature every second for 5 years. In which basis of design area should this be captured first?",
    "options": {
      "A": "Historian and archiving requirements, with storage sized from the scan interval",
      "B": "Instrument data sheets, with the accuracy class filled in for the batch vessel sensor",
      "C": "Grounding and bonding notes, with conductor sizes listed for the cabinet",
      "D": "Commissioning schedule, with the date of the first batch recorded in it"
    },
    "answer": "A",
    "explanation": "A recording rate and retention period are data and archiving requirements that drive historian sizing. Data sheets, grounding and schedule do not hold this requirement.",
    "id": 177
  },
  {
    "domain": "def_basis_of_design",
    "question": "A basis of design is being prepared for a system with 600 analog inputs read once per second. The historian stores each value as 4 bytes plus 4 bytes of timestamp. About how much raw data is generated per day, ignoring compression?",
    "options": {
      "A": "About 4.1 MB, since 600 x 8 bytes x 86 seconds is near 4.1 million bytes",
      "B": "About 415 MB, since 600 x 8 bytes x 86,400 seconds is near 415 million bytes",
      "C": "About 207 MB, since just 4 bytes per sample are stored each second",
      "D": "About 4.1 GB, since 600 x 80 bytes x 86,400 seconds is near 4.1 billion bytes"
    },
    "answer": "B",
    "explanation": "Each sample uses 8 bytes, so 600 x 8 = 4,800 bytes per second, and 4,800 x 86,400 is about 414.7 million bytes per day. The other answers drop the timestamp, mis-scale the day or inflate the sample size.",
    "id": 178
  },
  {
    "domain": "def_basis_of_design",
    "question": "Which item is a non-functional requirement that normally appears in a basis of design?",
    "options": {
      "A": "The operator can acknowledge an alarm from the overview screen",
      "B": "The valve opens when the tank level reaches 80 percent while in automatic mode",
      "C": "A system availability target of 99.9 percent per year for the control layer",
      "D": "The pump starts when the start button is pressed in local mode"
    },
    "answer": "C",
    "explanation": "Availability is a quality attribute of the system, so it is non-functional. The other three describe specific behaviors the system performs, which makes them functional requirements.",
    "id": 179
  },
  {
    "domain": "def_basis_of_design",
    "question": "A system with an availability target of 99.9 percent is allowed how much unplanned downtime in a non-leap year of 8,760 hours?",
    "options": {
      "A": "About 52.6 hours",
      "B": "About 87.6 hours",
      "C": "About 8.76 hours",
      "D": "About 0.88 hours"
    },
    "answer": "C",
    "explanation": "Allowed downtime is 0.1 percent of 8,760 hours, which equals 8.76 hours. Using 1 percent gives 87.6 hours, which would correspond to 99 percent availability.",
    "id": 180
  },
  {
    "domain": "def_basis_of_design",
    "question": "The basis of design for a pump station lists the redundancy approach for the controller. Which choice describes a hot standby arrangement?",
    "options": {
      "A": "A second controller is kept in the warehouse and fitted after a failure is reported",
      "B": "A second controller runs a different program and shares the load with the primary",
      "C": "A second controller stays powered off until maintenance schedules a changeover",
      "D": "A second synchronized controller takes over within a short time when the primary fails"
    },
    "answer": "D",
    "explanation": "Hot standby means the backup is running and synchronized so it can take over quickly. Cold spares and powered-off backups give much longer recovery, and load sharing with a different program is not redundancy.",
    "id": 181
  },
  {
    "domain": "def_basis_of_design",
    "question": "A basis of design must show how requirements will be traced. Which tool is most suited to this purpose?",
    "options": {
      "A": "A requirements traceability matrix linking requirements to design elements and test cases",
      "B": "A cause and effect matrix listing the safety trips of the process",
      "C": "A bill of materials listing each part number, quantity and the supplier price for the purchased items",
      "D": "A Gantt chart showing the sequence of installation tasks by week"
    },
    "answer": "A",
    "explanation": "A traceability matrix links requirements forward to design and tests and backward to their source. A bill of materials, a Gantt chart and a cause and effect matrix serve other purposes.",
    "id": 182
  },
  {
    "domain": "def_basis_of_design",
    "question": "A stakeholder asks to add a new batch report after the basis of design has been approved and baselined. What is the correct response?",
    "options": {
      "A": "Add the report to the design documents without review since it is small",
      "B": "Wait until the factory test and add it then as a punch list item",
      "C": "Submit a change request and assess scope, cost and schedule impact before approval",
      "D": "Reject the request because a baselined document cannot be revised"
    },
    "answer": "C",
    "explanation": "A baselined document is changed through formal change control that assesses impact and obtains approval. Silent additions bypass control, rejection ignores legitimate needs, and a punch list is for defects, not new scope.",
    "id": 183
  },
  {
    "domain": "def_basis_of_design",
    "question": "Which of the following best describes the role of the process narrative in a basis of design?",
    "options": {
      "A": "A schedule of calibration dates for the field transmitters across the plant",
      "B": "A table of password rules for the operator accounts on the HMI system",
      "C": "A written description of how the process works, its equipment, normal operation and key upsets",
      "D": "A drawing set showing cable routes between the control room and the field devices"
    },
    "answer": "C",
    "explanation": "The process narrative explains the process in words so that designers understand what the automation must control. Cable routes, password rules and calibration schedules belong elsewhere.",
    "id": 184
  },
  {
    "domain": "def_basis_of_design",
    "question": "A basis of design lists 'applicable codes and standards.' Which entry would a controls engineer add for functional safety of a safety instrumented system in the process industry?",
    "options": {
      "A": "ISA-101 (HMI standard)",
      "B": "IEC 61511 (ISA-84)",
      "C": "IEC 62443 (cybersecurity)",
      "D": "ISA-95"
    },
    "answer": "B",
    "explanation": "IEC 61511, with ISA-84 as its US adoption, addresses safety instrumented systems for the process industry. IEC 62443 addresses industrial cybersecurity, ISA-101 addresses HMIs, and ISA-95 addresses enterprise and control integration.",
    "id": 185
  },
  {
    "domain": "def_basis_of_design",
    "question": "The basis of design must state the cybersecurity requirements. Which standard family would be named to define security zones and conduits for the control system?",
    "options": {
      "A": "NFPA 70",
      "B": "IEC 61131-3",
      "C": "ISA-88",
      "D": "ISA/IEC 62443"
    },
    "answer": "D",
    "explanation": "ISA/IEC 62443 defines zones, conduits, and security levels for industrial automation and control systems. ISA-88 covers batch control, IEC 61131-3 covers programming languages, and NFPA 70 is the electrical code.",
    "id": 186
  },
  {
    "domain": "def_basis_of_design",
    "question": "A plant manager wants approval of the basis of design quickly. Which group should normally sign the document to give it authority?",
    "options": {
      "A": "The vendor sales team that will supply the control hardware",
      "B": "The accounts payable group that will process the project invoices and release payments to suppliers",
      "C": "The control room operators who are on shift during that week",
      "D": "Representatives of operations, engineering, maintenance, safety and the project sponsor"
    },
    "answer": "D",
    "explanation": "A basis of design affects many functions, so approval comes from the stakeholders responsible for operating, maintaining, designing and funding the system. A vendor sales team, a single shift or accounting does not provide the needed authority.",
    "id": 187
  },
  {
    "domain": "def_basis_of_design",
    "question": "A project uses the following class of estimate during Definition: scope is defined to about 10 to 40 percent, with an expected accuracy range of minus 10 to minus 20 percent on the low side and plus 10 to plus 30 percent on the high side. Which AACE class is this?",
    "options": {
      "A": "Class 1, used for check estimates",
      "B": "Class 5, used for concept screening",
      "C": "Class 3, used for budget authorization",
      "D": "Class 4, used for study or feasibility screening"
    },
    "answer": "C",
    "explanation": "AACE Class 3 matches the stated maturity and accuracy ranges and supports budget authorization. Class 5 is the least defined, Class 1 the most defined, and Class 4 has wider ranges.",
    "id": 188
  },
  {
    "domain": "def_basis_of_design",
    "question": "In the basis of design, which description fits an assumption rather than a constraint?",
    "options": {
      "A": "Raw material quality stays within the supplier's current specification throughout normal plant operation",
      "B": "The installation is to be finished during the 14 day annual plant shutdown, since the site cannot stop at other times",
      "C": "The system has to fit inside the existing control room, which has 6 spare racks",
      "D": "The budget approved by the board is capped at 2.4 million dollars for the whole project including the contingency"
    },
    "answer": "A",
    "explanation": "An assumption is something taken to be true without proof, such as stable feedstock quality. Space limits, shutdown windows and a budget cap are constraints that bound the project.",
    "id": 189
  },
  {
    "domain": "def_basis_of_design",
    "question": "A basis of design for an upgrade says the new PLC must communicate with an existing DCS. Which activity should be completed in Definition to reduce risk?",
    "options": {
      "A": "Write the final ladder logic for the data exchange routines on site",
      "B": "Schedule operator training for the new interface screens and prepare the training materials next quarter",
      "C": "Confirm the available interface protocols and the data points to be exchanged",
      "D": "Order the cables to be pulled between the two cabinets this month"
    },
    "answer": "C",
    "explanation": "Interface requirements and protocol capability are confirmed early because they drive architecture and cost. Programming, cable ordering and training occur after the design basis is settled.",
    "id": 190
  },
  {
    "domain": "def_basis_of_design",
    "question": "The basis of design includes an alarm philosophy statement that the target is no more than 6 alarms per operator per hour in steady state. Which standard recommends a long-term average near this order of magnitude?",
    "options": {
      "A": "IEC 61511, which sets 6 alarms per operator per day as the upper limit",
      "B": "ISA-18.2 and EEMUA 191, which treat about 6 to 12 alarms per operator per hour as manageable",
      "C": "ISA-5.1, which treats about 60 alarms per operator per hour as a manageable long-term average",
      "D": "ISA-95, which treats about 600 alarms per operator per shift as typical"
    },
    "answer": "B",
    "explanation": "Common guidance from ISA-18.2 and EEMUA 191 treats roughly 6 to 12 alarms per operator per hour (about 1 per 5 to 10 minutes) as manageable. ISA-5.1 covers symbols, IEC 61511 covers safety systems, and ISA-95 covers integration.",
    "id": 191
  },
  {
    "domain": "def_basis_of_design",
    "question": "A basis of design states that controllers will have a CPU load below 60 percent and memory use below 70 percent at project completion. What is the main reason for such a limit?",
    "options": {
      "A": "To leave capacity for future changes and prevent scan time degradation",
      "B": "To reduce the number of operator workstations needed in the control room",
      "C": "To simplify the writing of the factory acceptance test procedure",
      "D": "To lower the electrical power drawn by the controller rack in service"
    },
    "answer": "A",
    "explanation": "Reserving CPU and memory headroom allows additions and avoids scan overruns as the program grows. Power draw, workstation count and test writing are not the reason.",
    "id": 192
  },
  {
    "domain": "def_basis_of_design",
    "question": "The control philosophy for a boiler states that a trip drives the fuel valve closed regardless of the operating mode. Where should this be documented at the design basis level?",
    "options": {
      "A": "The historian tag naming convention document for the plant",
      "B": "The network IP address plan for the boiler controller",
      "C": "The safety requirements and cause and effect description for the boiler",
      "D": "The HMI color palette table for the boiler overview screen"
    },
    "answer": "C",
    "explanation": "A trip action that applies in all modes is a safety requirement and belongs in the safety requirements and cause and effect description. The other documents do not capture trip behavior.",
    "id": 193
  },
  {
    "domain": "def_basis_of_design",
    "question": "The team is writing the HMI section of the basis of design. Which guideline should be named to define good HMI philosophy, navigation and use of color?",
    "options": {
      "A": "ISA-18.2",
      "B": "ISA-84",
      "C": "ISA-20",
      "D": "ISA-101"
    },
    "answer": "D",
    "explanation": "ISA-101 addresses human machine interfaces for process automation. ISA-84 covers safety instrumented systems, ISA-18.2 covers alarms, and ISA-20 covers specification forms for instruments.",
    "id": 194
  },
  {
    "domain": "def_basis_of_design",
    "question": "A vendor proposes a different architecture than the one in the approved basis of design because it is cheaper. What should the project do first?",
    "options": {
      "A": "Accept the change since the vendor knows its own equipment best",
      "B": "Evaluate it against requirements and handle it through formal change control",
      "C": "Update the basis of design document and issue it without telling the stakeholders about the change",
      "D": "Dismiss the proposal and remove the vendor from the bid list"
    },
    "answer": "B",
    "explanation": "A deviation from the approved basis is assessed for technical and commercial impact and approved or rejected through change control. Accepting or hiding it undermines the baseline, and dismissing the vendor is not warranted.",
    "id": 195
  },
  {
    "domain": "def_basis_of_design",
    "question": "A basis of design lists instrument accuracy for custody transfer flow at 0.25 percent of reading. Which later deliverable will hold the exact transmitter model and calibrated range that meets it?",
    "options": {
      "A": "The project execution plan",
      "B": "The operator training manual",
      "C": "The instrument data sheet",
      "D": "The conceptual summary document"
    },
    "answer": "C",
    "explanation": "Data sheets (ISA-20 style) record the selected model, range, accuracy and process conditions for each instrument. The other documents are higher level or serve different readers.",
    "id": 196
  },
  {
    "domain": "def_basis_of_design",
    "question": "Which statement best describes the difference between a budgetary estimate and a definitive estimate?",
    "options": {
      "A": "A budgetary estimate is prepared after construction ends, and a definitive estimate before feasibility starts",
      "B": "A budgetary estimate includes the labor cost of the work, while a definitive estimate includes material cost",
      "C": "A budgetary estimate has the narrowest accuracy range, while a definitive estimate has the widest range",
      "D": "A budgetary estimate has wider accuracy from limited scope, a definitive estimate has narrower accuracy from detailed design"
    },
    "answer": "D",
    "explanation": "As scope definition matures from concept to detailed design, estimate accuracy improves and ranges narrow. The timing, content and accuracy statements in the other choices reverse or distort this.",
    "id": 197
  },
  {
    "domain": "def_basis_of_design",
    "question": "The basis of design for a water treatment plant states that the SCADA scan rate to remote sites is 10 seconds. A site has 40 RTUs polled sequentially, and each poll takes 0.3 seconds. Can the requirement be met on a single channel?",
    "options": {
      "A": "Yes, since a single 0.3 second poll is shorter than the 10 second scan rate",
      "B": "Yes, since 40 x 0.3 = 12 seconds is less than the 10 second scan rate",
      "C": "No, since 40 x 0.3 = 12 seconds exceeds the 10 second scan rate",
      "D": "No, since 40 / 0.3 = 133 seconds exceeds the 10 second scan rate"
    },
    "answer": "C",
    "explanation": "Sequential polling takes 40 x 0.3 = 12 seconds, which is longer than 10 seconds, so the architecture needs more channels or faster polling. Comparing a single poll to the cycle ignores the sequential total.",
    "id": 198
  },
  {
    "domain": "def_basis_of_design",
    "question": "An existing plant has no current P&IDs. What should the project team do before finalizing the I/O count in the basis of design?",
    "options": {
      "A": "Skip the I/O count and let the integrator decide it later on",
      "B": "Verify the plant by a field walkdown and update the drawings to the as-found condition",
      "C": "Estimate the I/O count from the age of the plant without checking the field",
      "D": "Use the I/O count from a similar plant in another region as final"
    },
    "answer": "B",
    "explanation": "Where drawings are unreliable, a walkdown establishes the true as-found condition and avoids estimate errors that carry into cost and design. Guesses and borrowed numbers add risk.",
    "id": 199
  },
  {
    "domain": "def_basis_of_design",
    "question": "In a basis of design, which section would normally describe the utilities available at the site, such as instrument air pressure and power supply voltage?",
    "options": {
      "A": "Cost benefit analysis and payback summary",
      "B": "Site and utility conditions, or design criteria",
      "C": "Training and turnover plan for operators",
      "D": "Lessons learned register"
    },
    "answer": "B",
    "explanation": "Utility conditions such as supply voltage, frequency and instrument air quality are design inputs listed in site and utility criteria. The other sections serve other purposes.",
    "id": 200
  },
  {
    "domain": "def_basis_of_design",
    "question": "A basis of design requires that field instruments in a Class I, Division 1 area use an approach that limits energy below ignition level. Which protection method matches?",
    "options": {
      "A": "Dust-tight enclosure with a gasket",
      "B": "Pressurized enclosure with weather seals",
      "C": "Increased surface area for heat dissipation",
      "D": "Intrinsic safety"
    },
    "answer": "D",
    "explanation": "Intrinsic safety limits electrical and thermal energy so ignition cannot occur, and is common for instruments in hazardous areas. The other choices do not describe an energy-limiting method.",
    "id": 201
  },
  {
    "domain": "def_basis_of_design",
    "question": "The approval workflow for the basis of design includes a technical review, a safety review and a sponsor approval. What is the best reason to keep the sequence documented?",
    "options": {
      "A": "It reduces the number of pages in the final design package for filing",
      "B": "It shows who reviewed and approved each version and supports later audit and change control",
      "C": "It determines the vendor discount level and payment terms for the control hardware order placed",
      "D": "It sets the commissioning date for the first process start-up"
    },
    "answer": "B",
    "explanation": "A documented sequence provides evidence of review and authorization and supports configuration management. It has no effect on page count, schedule dates or vendor pricing.",
    "id": 202
  },
  {
    "domain": "def_basis_of_design",
    "question": "A basis of design states the target scan time for a fast packaging line as 10 ms. Which controller feature matters most to meet this requirement?",
    "options": {
      "A": "A historian with a longer retention period for the data",
      "B": "A larger HMI display with a higher screen resolution",
      "C": "A wireless access point installed near the machine frame to carry the controller traffic",
      "D": "A deterministic controller with enough processing speed and a dedicated fast task"
    },
    "answer": "D",
    "explanation": "Fast discrete control depends on deterministic execution and processing capacity. The HMI, historian and wireless access point do not affect controller scan time.",
    "id": 203
  },
  {
    "domain": "def_basis_of_design",
    "question": "Which entry belongs in a basis of design rather than in a functional design specification?",
    "options": {
      "A": "The selected control platform and architecture, with the reasons for the choice",
      "B": "The line by line description of each function block parameter in use",
      "C": "The detailed wiring diagram for each marshalling cabinet in the plant",
      "D": "The step by step FAT scripts for each control module in the project"
    },
    "answer": "A",
    "explanation": "The basis of design records high level decisions and rationale, such as platform and architecture. Function block detail, wiring and test scripts are developed later in design and development.",
    "id": 204
  },
  {
    "domain": "def_basis_of_design",
    "question": "A team preparing the basis of design finds two stakeholders with conflicting requirements for batch reporting. What action is most appropriate?",
    "options": {
      "A": "Pick the requirement from the more senior person and tell the other stakeholder to accept it",
      "B": "Remove both requirements to avoid a disagreement between the groups",
      "C": "Keep both requirements and let the programmer choose later on",
      "D": "Facilitate a resolution meeting and record the decision for sponsor approval"
    },
    "answer": "D",
    "explanation": "Conflicts are resolved by facilitated discussion, with the decision recorded and approved by the sponsor. Unresolved conflicts pushed downstream create rework.",
    "id": 205
  },
  {
    "domain": "def_basis_of_design",
    "question": "The basis of design for a plant specifies that the control network use a ring topology with a protocol that recovers from a break in under 50 ms. Which feature does the ring provide?",
    "options": {
      "A": "Redundant paths, so a single cable break does not isolate devices",
      "B": "Shorter cable lengths between each pair of devices connected on the ring",
      "C": "Removal of the need for managed switches in the network",
      "D": "Higher bandwidth than a star topology of the same link speed"
    },
    "answer": "A",
    "explanation": "A ring gives two paths between nodes, so one break can be tolerated while the protocol reconfigures. It does not shorten cables or raise link speed, and it usually relies on managed switches.",
    "id": 206
  },
  {
    "domain": "def_basis_of_design",
    "question": "What is a sound way to express a measurable acceptance criterion for operator response in the basis of design?",
    "options": {
      "A": "The interface should be good enough for the intended audience and acceptable to most operators",
      "B": "Operators reach any process display within three screen selections or fewer",
      "C": "The displays will look modern and clear to most of the users",
      "D": "Operators should find the screens easy to use in daily work"
    },
    "answer": "B",
    "explanation": "A measurable criterion states a quantity that can be tested. The other statements are subjective and cannot be verified.",
    "id": 207
  },
  {
    "domain": "def_basis_of_design",
    "question": "The project must record a contingency of 12 percent on a base estimate of 1.5 million dollars. What is the total including contingency?",
    "options": {
      "A": "1,680,000 dollars",
      "B": "1,800,000 dollars",
      "C": "1,512,000 dollars",
      "D": "1,620,000 dollars"
    },
    "answer": "A",
    "explanation": "Contingency is 0.12 x 1,500,000 = 180,000, so the total is 1,680,000. The other totals result from applying 1.2 percent, 8 percent or 20 percent instead.",
    "id": 208
  },
  {
    "domain": "def_basis_of_design",
    "question": "A basis of design for a pharmaceutical line includes a requirement for electronic records and signatures. Which regulation or guidance should be referenced?",
    "options": {
      "A": "IEC 60529 (IP codes)",
      "B": "ASME B31.3 (process piping)",
      "C": "21 CFR Part 11",
      "D": "NFPA 79"
    },
    "answer": "C",
    "explanation": "21 CFR Part 11 sets requirements for electronic records and signatures in FDA regulated industries. NFPA 79 covers machine electrical equipment, IEC 60529 covers enclosure ingress protection, and ASME B31.3 covers process piping.",
    "id": 209
  },
  {
    "domain": "def_basis_of_design",
    "question": "Which of these is the best definition of design criteria within the basis of design?",
    "options": {
      "A": "The list of people who will attend the factory acceptance test",
      "B": "Quantified parameters the design has to satisfy, such as ranges, redundancy and response times",
      "C": "Informal opinions from the project team about the preferred brands, suppliers and design styles",
      "D": "A record of problems found during the first month of operation"
    },
    "answer": "B",
    "explanation": "Design criteria are specific, quantified conditions the design must meet. Opinions, attendance lists and post start-up problem logs are not design criteria.",
    "id": 210
  },
  {
    "domain": "def_basis_of_design",
    "question": "A plant has existing 4-20 mA transmitters with HART. The basis of design wants asset management data from them. Which choice should be documented?",
    "options": {
      "A": "Use of HART-capable I/O and a device management tool to read diagnostics",
      "B": "Use of RS-232 cables between each transmitter and the control room",
      "C": "Installation of a separate historian for each transmitter in the plant",
      "D": "Replacement of the transmitters with analog devices that lack digital data"
    },
    "answer": "A",
    "explanation": "HART carries digital data over the 4-20 mA wiring, so HART-capable I/O and a device management tool give access to diagnostics. The other options add cost and do not target the need.",
    "id": 211
  },
  {
    "domain": "def_basis_of_design",
    "question": "In the Definition phase, why is it important to confirm the plant's existing standards and preferred vendors in the basis of design?",
    "options": {
      "A": "They fix the day of the week for the site acceptance test",
      "B": "They affect compatibility, spare parts, training and long-term support cost",
      "C": "They set the wording of the project name shown on drawings",
      "D": "They determine the number of project meetings and the reporting format the team will use"
    },
    "answer": "B",
    "explanation": "Existing standards and preferred vendors influence maintainability, spares and training, which drive life-cycle cost. The other items are unrelated.",
    "id": 212
  },
  {
    "domain": "def_basis_of_design",
    "question": "A requirement states the system shall support 25 concurrent HMI clients. Which basis of design section should capture this for later sizing?",
    "options": {
      "A": "Spare parts list for the first year of operation",
      "B": "Operator shift schedule",
      "C": "System capacity and performance requirements",
      "D": "Warranty and legal terms"
    },
    "answer": "C",
    "explanation": "Client count is a capacity requirement that drives server and network sizing. Warranty, spare parts and shift schedules do not size the system.",
    "id": 213
  },
  {
    "domain": "def_basis_of_design",
    "question": "Which description best matches a block diagram used in the basis of design to show architecture?",
    "options": {
      "A": "A high level drawing of controllers, networks, servers and their links",
      "B": "A list of operator names together with their access rights",
      "C": "A drawing of each terminal, wire and cable tag inside a marshalling cabinet or panel",
      "D": "A table of loop checks signed by the instrument technician"
    },
    "answer": "A",
    "explanation": "An architecture block diagram shows major components and links at a conceptual level. Terminal drawings, loop check records and user lists are different documents.",
    "id": 214
  },
  {
    "domain": "def_basis_of_design",
    "question": "A basis of design has a requirement for 'fail-safe' valves on a fuel line. What does fail-safe mean for the valve action on loss of air or signal?",
    "options": {
      "A": "The valve switches to manual mode and waits for a command from the control room",
      "B": "The valve stays in its last position until the operator decides on the next action",
      "C": "The valve opens fully to relieve pressure in the line, whatever the type of service involved here",
      "D": "The valve moves to the position that puts the process in a safe state, often closed for fuel"
    },
    "answer": "D",
    "explanation": "Fail-safe means the valve goes to the position chosen for process safety, typically closed on fuel gas. Remaining in place or opening on every service does not fit that definition.",
    "id": 215
  },
  {
    "domain": "def_basis_of_design",
    "question": "An estimator labels a Definition-phase estimate as Class 4 and a later one as Class 2. What is the expected change between them?",
    "options": {
      "A": "Greater scope definition but a wider expected accuracy range",
      "B": "Less scope definition and a wider expected accuracy range",
      "C": "The same scope definition but a different level of cost reporting detail",
      "D": "Greater scope definition and a narrower expected accuracy range"
    },
    "answer": "D",
    "explanation": "In the AACE scheme a lower class number represents more mature scope and tighter accuracy. The other choices describe the opposite or unrelated change.",
    "id": 216
  },
  {
    "domain": "def_basis_of_design",
    "question": "Which document is most closely related to the basis of design but focuses on how the project will be executed, including roles, schedule and quality plans?",
    "options": {
      "A": "The project execution plan",
      "B": "The cause and effect matrix",
      "C": "The loop sheet",
      "D": "The instrument index"
    },
    "answer": "A",
    "explanation": "A project execution plan covers organization, schedule, quality and communication. Loop sheets, cause and effect matrices and instrument indexes are technical records.",
    "id": 217
  },
  {
    "domain": "def_basis_of_design",
    "question": "A basis of design sets a rule that every tag follows the ISA-5.1 numbering such as FIC-101. In the tag, what does the letter I in FIC indicate?",
    "options": {
      "A": "Indicating",
      "B": "Instrumented",
      "C": "Isolating",
      "D": "Integrating"
    },
    "answer": "A",
    "explanation": "In ISA-5.1, F is flow, I is indicating and C is controller, so FIC is a flow indicating controller. The other readings are not ISA-5.1 meanings of I.",
    "id": 218
  },
  {
    "domain": "def_basis_of_design",
    "question": "Which item would most likely be recorded as an open issue in a basis of design draft rather than as a decision?",
    "options": {
      "A": "Whether the existing field network is reused or replaced, pending a survey",
      "B": "The decision to use ISA-5.1 tag naming on the drawings",
      "C": "The choice of a 24 V DC supply for the field instruments",
      "D": "The selection of IEC 61131-3 as the programming standard for the whole plant project"
    },
    "answer": "A",
    "explanation": "An unresolved question awaiting data belongs on the open issues list. The other items are stated decisions.",
    "id": 219
  },
  {
    "domain": "def_basis_of_design",
    "question": "The basis of design includes both a project scope statement and a list of exclusions. What is the main benefit of listing exclusions?",
    "options": {
      "A": "It prevents misunderstandings about work that stakeholders might otherwise expect",
      "B": "It protects the schedule so that the end date does not slip",
      "C": "It removes the need for later change control on the project",
      "D": "It raises the contingency amount without further justification from the project team"
    },
    "answer": "A",
    "explanation": "Stating what is out of scope clarifies expectations and reduces disputes. It does not add contingency, remove change control or protect the schedule.",
    "id": 220
  },
  {
    "domain": "def_cost_estimates",
    "question": "A concept screening estimate is prepared when less than 1 percent of project definition is complete. Under the AACE classification, which class is it?",
    "options": {
      "A": "Class 4, the class used for study or feasibility work",
      "B": "Class 5, the least defined class used for concept screening",
      "C": "Class 3, the class used to authorize a project budget",
      "D": "Class 1, the class used as a check estimate or bid"
    },
    "answer": "B",
    "explanation": "AACE Class 5 estimates sit at roughly 0 to 2 percent of definition and have the widest accuracy range. Class 1 is the most defined and the narrowest range.",
    "id": 221
  },
  {
    "domain": "def_cost_estimates",
    "question": "A project team needs an estimate to authorize the budget at the end of the Definition phase, with about 10 to 40 percent of project definition complete. Which AACE class fits?",
    "options": {
      "A": "Class 5, with a typical accuracy of about minus 20 to 50 percent and plus 30 to 100 percent",
      "B": "Class 2, with a typical accuracy of about minus 5 to 15 percent and plus 5 to 20 percent",
      "C": "Class 3, with a typical accuracy of about minus 10 to 20 percent and plus 10 to 30 percent",
      "D": "Class 1, with a typical accuracy of about minus 3 to 10 percent and plus 3 to 15 percent"
    },
    "answer": "C",
    "explanation": "Class 3 estimates support budget authorization and control. Their ranges are wider than Class 2 or Class 1 because less design is complete.",
    "id": 222
  },
  {
    "domain": "def_cost_estimates",
    "question": "Which statement about the relationship between project definition and estimate accuracy is correct?",
    "options": {
      "A": "As project definition increases, the expected accuracy range of the estimate widens",
      "B": "As project definition increases, the estimate class number moves from 1 toward 5",
      "C": "As project definition increases, the expected accuracy range of the estimate narrows",
      "D": "As project definition increases, the estimate becomes less dependent on the scope"
    },
    "answer": "C",
    "explanation": "More completed engineering gives better quantities and prices, so the likely error band narrows and the class number falls from 5 toward 1.",
    "id": 223
  },
  {
    "domain": "def_cost_estimates",
    "question": "An automation project requires an investment of 240,000 dollars and is expected to save 80,000 dollars each year in labor and scrap. What is the simple payback period?",
    "options": {
      "A": "0.33 years",
      "B": "30 months",
      "C": "2.4 years",
      "D": "3.0 years"
    },
    "answer": "D",
    "explanation": "Simple payback equals investment divided by annual savings, so 240,000 / 80,000 = 3.0 years. The value 0.33 comes from dividing in the wrong order.",
    "id": 224
  },
  {
    "domain": "def_cost_estimates",
    "question": "A proposed control upgrade costs 500,000 dollars. It saves 200,000 dollars a year but adds 50,000 dollars a year in support costs. What is the simple payback period?",
    "options": {
      "A": "About 2.5 years",
      "B": "About 2.0 years",
      "C": "About 3.3 years",
      "D": "About 4.0 years"
    },
    "answer": "C",
    "explanation": "Net annual benefit is 200,000 - 50,000 = 150,000, and 500,000 / 150,000 is about 3.3 years. Ignoring the support cost gives the 2.5-year mistake.",
    "id": 225
  },
  {
    "domain": "def_cost_estimates",
    "question": "An investment of 300,000 dollars produces a net gain of 60,000 dollars each year. What is the simple annual return on investment?",
    "options": {
      "A": "5 percent",
      "B": "18 percent",
      "C": "50 percent",
      "D": "20 percent"
    },
    "answer": "D",
    "explanation": "Simple ROI is annual net gain divided by investment, which is 60,000 / 300,000 = 0.20, or 20 percent. The 5 percent result inverts the ratio.",
    "id": 226
  },
  {
    "domain": "def_cost_estimates",
    "question": "A project costs 100,000 dollars and returns 60,000 dollars at the end of each of two years. At a 10 percent discount rate, what is the net present value?",
    "options": {
      "A": "About plus 20,000 dollars",
      "B": "About minus 4,100 dollars",
      "C": "About plus 104,100 dollars",
      "D": "About plus 4,100 dollars"
    },
    "answer": "D",
    "explanation": "Present value of the returns is 60,000 / 1.10 + 60,000 / 1.21, which is about 104,132. Subtracting the 100,000 cost leaves about 4,100. The 20,000 figure is the undiscounted gain.",
    "id": 227
  },
  {
    "domain": "def_cost_estimates",
    "question": "A project has a positive net present value at the company's hurdle rate. What does this indicate?",
    "options": {
      "A": "The project is expected to return less than the required rate and should be rejected",
      "B": "The project is expected to pay back within the first year of operation",
      "C": "The project is expected to have no cash outflow after the initial investment",
      "D": "The project is expected to return more than the required rate and is financially acceptable"
    },
    "answer": "D",
    "explanation": "A positive NPV at the hurdle rate means the discounted benefits exceed the discounted costs, so the project earns more than the minimum required return.",
    "id": 228
  },
  {
    "domain": "def_cost_estimates",
    "question": "What does the internal rate of return (IRR) of a project represent?",
    "options": {
      "A": "The discount rate at which the simple payback period equals one year",
      "B": "The discount rate at which the project net present value equals zero",
      "C": "The percentage of the budget that is held in contingency",
      "D": "The average yearly savings divided by the original investment"
    },
    "answer": "B",
    "explanation": "IRR is the discount rate that makes the present value of benefits equal the present value of costs, so NPV is zero. Projects with IRR above the hurdle rate are normally acceptable.",
    "id": 229
  },
  {
    "domain": "def_cost_estimates",
    "question": "A company expects to receive 10,000 dollars in two years and uses a discount rate of 8 percent per year. What is the present value?",
    "options": {
      "A": "About 8,333 dollars",
      "B": "About 8,573 dollars",
      "C": "About 9,259 dollars",
      "D": "About 11,664 dollars"
    },
    "answer": "B",
    "explanation": "Present value is 10,000 / (1.08 squared), which is 10,000 / 1.1664, or about 8,573. Dividing by one year only gives 9,259, and 11,664 is the future value.",
    "id": 230
  },
  {
    "domain": "def_cost_estimates",
    "question": "Which statement describes the purpose of contingency in a project estimate?",
    "options": {
      "A": "It covers costs of added scope requested by the owner after the estimate is approved",
      "B": "It covers general price inflation between the estimate date and the purchase date",
      "C": "It covers expected costs for unforeseen events within the defined scope",
      "D": "It covers the profit the integrator expects to earn on top of the estimated cost"
    },
    "answer": "C",
    "explanation": "Contingency addresses uncertainty and omissions inside the defined scope. Scope additions need a change order and inflation is handled by escalation.",
    "id": 231
  },
  {
    "domain": "def_cost_estimates",
    "question": "A base estimate is 1,200,000 dollars and the team applies 15 percent contingency. What is the total including contingency?",
    "options": {
      "A": "1,215,000 dollars",
      "B": "1,380,000 dollars",
      "C": "1,414,000 dollars",
      "D": "1,018,000 dollars"
    },
    "answer": "B",
    "explanation": "Contingency is 0.15 x 1,200,000 = 180,000, giving 1,380,000. Dividing by 0.85 would give 1,411,765 and subtracting would give 1,020,000.",
    "id": 232
  },
  {
    "domain": "def_cost_estimates",
    "question": "A 500,000 dollar equipment package is priced in today's money. The project expects 4 percent price escalation per year and the purchase happens in two years. What is the escalated cost?",
    "options": {
      "A": "About 520,000 dollars",
      "B": "About 580,000 dollars",
      "C": "About 540,800 dollars",
      "D": "About 504,000 dollars"
    },
    "answer": "C",
    "explanation": "Compounding gives 500,000 x 1.04 x 1.04 = 540,800. Simple addition of 8 percent gives 540,000 and a single-year escalation gives 520,000.",
    "id": 233
  },
  {
    "domain": "def_cost_estimates",
    "question": "A cost estimator uses an installed cost of 1,500 dollars per I/O point for a system with 800 points. What kind of estimate is this?",
    "options": {
      "A": "A parametric estimate, which applies a unit cost from past projects to a project measure",
      "B": "A bottom-up estimate, which prices every item from a detailed takeoff list",
      "C": "A quote estimate, which uses signed vendor bids for every component",
      "D": "An earned value estimate, which compares work done with money spent"
    },
    "answer": "A",
    "explanation": "A parametric estimate scales a historical cost per unit, such as per I/O point, and is quick to prepare. The result here is 800 x 1,500 = 1,200,000 dollars.",
    "id": 234
  },
  {
    "domain": "def_cost_estimates",
    "question": "What is the main feature of a bottom-up (detailed) estimate?",
    "options": {
      "A": "It builds the total cost by applying a percentage to the equipment cost of the project",
      "B": "It builds the total cost by scaling the cost of a similar completed project",
      "C": "It builds the total cost by asking experts for a single judged figure",
      "D": "It builds the total cost by pricing each item from a detailed scope"
    },
    "answer": "D",
    "explanation": "Bottom-up estimates need detailed quantities and prices, so they are used when the design is well developed and give narrower ranges.",
    "id": 235
  },
  {
    "domain": "def_cost_estimates",
    "question": "An estimator scales the known cost of a similar plant to a new plant of twice the capacity using the six-tenths rule (cost2 = cost1 x (capacity ratio) to the power 0.6). The known cost is 1,000,000 dollars. What is the estimated cost?",
    "options": {
      "A": "About 2,000,000 dollars",
      "B": "About 1,516,000 dollars",
      "C": "About 1,200,000 dollars",
      "D": "About 1,414,000 dollars"
    },
    "answer": "B",
    "explanation": "Two raised to the power 0.6 is about 1.516, so the cost is about 1.516 million. Doubling capacity does not double cost because of economies of scale.",
    "id": 236
  },
  {
    "domain": "def_cost_estimates",
    "question": "An estimator brings a 1,000,000 dollar cost from five years ago to today. The cost index was 500 then and is 620 now. What is the adjusted cost?",
    "options": {
      "A": "1,240,000 dollars",
      "B": "806,000 dollars",
      "C": "1,120,000 dollars",
      "D": "1,620,000 US dollars"
    },
    "answer": "A",
    "explanation": "The adjusted cost equals the old cost times the ratio of the current index to the old index, so 1,000,000 x 620 / 500 = 1,240,000.",
    "id": 237
  },
  {
    "domain": "def_cost_estimates",
    "question": "A company buys 40 licenses of a software package for a one-time fee and also pays a yearly support subscription. How are these usually treated?",
    "options": {
      "A": "Both items are treated as capital expenditure in the year of purchase",
      "B": "Both items are treated as operating expense in the year of purchase",
      "C": "The subscription is capital expenditure and the one-time fee is an operating expense",
      "D": "The one-time purchase is capital and the yearly subscription is operating expense"
    },
    "answer": "D",
    "explanation": "Purchases of lasting assets are capitalized, while recurring service fees are expensed in the period they are paid. Local accounting rules apply.",
    "id": 238
  },
  {
    "domain": "def_cost_estimates",
    "question": "Which items belong in a life-cycle cost analysis of an automation system?",
    "options": {
      "A": "Acquisition, installation, operation, maintenance, upgrade and disposal costs",
      "B": "Acquisition and installation costs, because later costs depend on the owner",
      "C": "Acquisition and warranty costs, because later costs are paid by the supplier",
      "D": "Acquisition and training costs, because later costs are shared across plants"
    },
    "answer": "A",
    "explanation": "Life-cycle cost looks at the total cost of ownership over the system life, so recurring costs and end-of-life costs matter along with the purchase price.",
    "id": 239
  },
  {
    "domain": "def_cost_estimates",
    "question": "A project has present value of benefits of 450,000 dollars and present value of costs of 300,000 dollars. What is the benefit-cost ratio?",
    "options": {
      "A": "0.67",
      "B": "1.5",
      "C": "150,000",
      "D": "0.33"
    },
    "answer": "B",
    "explanation": "The ratio is 450,000 / 300,000 = 1.5, which is greater than 1 and indicates benefits exceed costs. The value 0.67 inverts the ratio.",
    "id": 240
  },
  {
    "domain": "def_cost_estimates",
    "question": "An analyst varies labor savings, equipment price and project duration one at a time to see which one changes the NPV most. What is this technique called?",
    "options": {
      "A": "Sensitivity analysis",
      "B": "Parametric estimating",
      "C": "Variance reporting",
      "D": "Value engineering"
    },
    "answer": "A",
    "explanation": "Sensitivity analysis changes one input at a time to show which assumptions the result depends on most, which guides where to improve data or add contingency.",
    "id": 241
  },
  {
    "domain": "def_cost_estimates",
    "question": "A 300,000 dollar asset has a 10-year life and a salvage value of 30,000 dollars. What is the annual straight-line depreciation?",
    "options": {
      "A": "27,000 dollars",
      "B": "30,000 dollars each year",
      "C": "33,000 dollars",
      "D": "24,000 dollars"
    },
    "answer": "A",
    "explanation": "Straight-line depreciation equals (cost minus salvage) divided by life, so (300,000 - 30,000) / 10 = 27,000 dollars per year.",
    "id": 242
  },
  {
    "domain": "def_cost_estimates",
    "question": "Which weakness is true of the simple payback method?",
    "options": {
      "A": "It ignores the initial investment and counts just the yearly operating savings",
      "B": "It ignores the time value of money and any cash flows after the payback point",
      "C": "It ignores the yearly savings and counts just the size of the investment",
      "D": "It ignores the project risk and counts just the present value of the savings"
    },
    "answer": "B",
    "explanation": "Simple payback only asks how long it takes to recover the cost, so it does not discount cash flows or consider later benefits. Discounted payback and NPV address these gaps.",
    "id": 243
  },
  {
    "domain": "def_cost_estimates",
    "question": "What does the discounted payback period measure that simple payback does not?",
    "options": {
      "A": "The time to recover the investment using discounted cash flows",
      "B": "The time to recover the investment using the highest yearly saving",
      "C": "The time to recover the investment using the sum of the yearly savings",
      "D": "The time to recover the investment using the inflated future costs"
    },
    "answer": "A",
    "explanation": "Discounted payback counts each year's savings at present value, so it is longer than simple payback and reflects the cost of capital.",
    "id": 244
  },
  {
    "domain": "def_cost_estimates",
    "question": "Which term describes the minimum acceptable rate of return that a company requires before it approves a project?",
    "options": {
      "A": "Escalation rate",
      "B": "Hurdle rate",
      "C": "Contingency rate",
      "D": "Depreciation rate"
    },
    "answer": "B",
    "explanation": "The hurdle rate, also called minimum attractive rate of return, is the threshold that a project IRR or discount rate must meet or beat.",
    "id": 245
  },
  {
    "domain": "def_cost_estimates",
    "question": "A team is preparing the estimate basis document. Which set of contents should it include?",
    "options": {
      "A": "Scope, personnel evaluations, exclusions, vendor passwords and shipping routes",
      "B": "Scope, drawings revision dates, operator names, alarm limits and punch lists",
      "C": "Scope, test results, spare parts lists, training dates and warranty claims",
      "D": "Scope, assumptions, exclusions, estimating method, estimate class and allowances"
    },
    "answer": "D",
    "explanation": "A basis of estimate lets reviewers understand what the number includes, how it was built and how reliable it is, so assumptions and exclusions must be stated.",
    "id": 246
  },
  {
    "domain": "def_cost_estimates",
    "question": "What is the difference between an allowance and a contingency in an estimate?",
    "options": {
      "A": "An allowance covers unknown events, while contingency covers known items that still lack detail",
      "B": "An allowance covers owner scope changes, while contingency covers price inflation alone",
      "C": "An allowance covers a known item not yet defined, while contingency covers unknown events",
      "D": "An allowance covers profit margin, while contingency covers the cost of financing"
    },
    "answer": "C",
    "explanation": "Allowances are placed for items that are known to be needed, such as cable length not yet counted, while contingency reflects uncertainty about what may happen.",
    "id": 247
  },
  {
    "domain": "def_cost_estimates",
    "question": "A project team receives a request for extra functions after the budget is approved. What is the correct way to handle the cost?",
    "options": {
      "A": "Spend the project contingency because the new work is within the project",
      "B": "Absorb the cost in the integrator's profit because the work is small",
      "C": "Process a change order and update the baseline estimate with the added scope",
      "D": "Delay the cost until commissioning when the actual amount is clearer"
    },
    "answer": "C",
    "explanation": "Scope additions are not contingency items. They need approval through change control and an updated baseline.",
    "id": 248
  },
  {
    "domain": "def_cost_estimates",
    "question": "An automation project has an earned value of 80,000 dollars and an actual cost of 100,000 dollars. What is the cost performance index (CPI)?",
    "options": {
      "A": "1.25, which means the project is under budget for the work done",
      "B": "0.8, which means the project is ahead of its planned schedule",
      "C": "1.25, which means the project is behind its planned schedule",
      "D": "0.8, which means the project is over budget for the work done"
    },
    "answer": "D",
    "explanation": "CPI equals earned value divided by actual cost, so 80,000 / 100,000 = 0.8. A value below 1 means each dollar spent produced less than a dollar of planned work.",
    "id": 249
  },
  {
    "domain": "def_cost_estimates",
    "question": "An automation project has an earned value of 80,000 dollars and an actual cost of 100,000 dollars. What is the cost variance?",
    "options": {
      "A": "Plus 20,000 dollars",
      "B": "Minus 20,000 dollars",
      "C": "Minus 25,000 dollars in total",
      "D": "Plus 180,000 dollars"
    },
    "answer": "B",
    "explanation": "Cost variance equals earned value minus actual cost, so 80,000 - 100,000 = -20,000. A negative value indicates a cost overrun.",
    "id": 250
  },
  {
    "domain": "def_cost_estimates",
    "question": "Which cost belongs in the direct cost category of an automation project estimate?",
    "options": {
      "A": "Control panel enclosures, PLC hardware and field instruments",
      "B": "Project management, home office overhead and insurance",
      "C": "Estimating staff, bid preparation and travel to the owner",
      "D": "Corporate accounting, legal review and company vehicles"
    },
    "answer": "A",
    "explanation": "Direct costs are items that become part of the installed system or are tied to the work, while indirects such as project management and overhead support the work as a whole.",
    "id": 251
  },
  {
    "domain": "def_cost_estimates",
    "question": "A systems integrator estimates 600 engineering hours at a billing rate of 120 dollars per hour. What is the labor cost?",
    "options": {
      "A": "7,200 dollars",
      "B": "720,000 dollars",
      "C": "72,000 dollars",
      "D": "5,000 dollars"
    },
    "answer": "C",
    "explanation": "Labor cost is hours times rate, so 600 x 120 = 72,000 dollars. The other answers move the decimal point or divide instead of multiplying.",
    "id": 252
  },
  {
    "domain": "def_cost_estimates",
    "question": "The owner can either purchase a controller package outright or lease it. Which factor most favors leasing?",
    "options": {
      "A": "A need to limit up-front cash and pay a predictable periodic amount",
      "B": "A need to own the asset at the end of its life without further payments",
      "C": "A need to reduce total payments over a long ownership period",
      "D": "A need to avoid periodic payments for the use of the equipment"
    },
    "answer": "A",
    "explanation": "Leasing spreads cost over time and reduces the initial outlay, but total payments are usually higher than outright purchase over a long life.",
    "id": 253
  },
  {
    "domain": "def_cost_estimates",
    "question": "An analyst is asked to set the contingency using a probabilistic risk analysis. How is the contingency determined?",
    "options": {
      "A": "As the amount added to base cost to reach a chosen confidence level",
      "B": "As a fixed percentage taken from the last project without risk review",
      "C": "As the difference between the highest and lowest vendor quotations received",
      "D": "As the amount equal to the engineering cost of the project times two"
    },
    "answer": "A",
    "explanation": "Risk analysis such as Monte Carlo simulation produces a cost distribution, and contingency is the difference between the base cost and the value at the confidence level selected by management.",
    "id": 254
  },
  {
    "domain": "def_cost_estimates",
    "question": "Which describes the management reserve in a project budget?",
    "options": {
      "A": "Funds set aside inside the base estimate for items whose details are not yet known",
      "B": "Funds paid to the integrator at the end of the project as a performance bonus",
      "C": "Funds held by management above contingency for unplanned out-of-scope work",
      "D": "Funds collected from vendors as a deposit to guarantee delivery dates"
    },
    "answer": "C",
    "explanation": "Management reserve is controlled above the project manager level and covers unplanned scope or events, while contingency is part of the project baseline.",
    "id": 255
  },
  {
    "domain": "def_cost_estimates",
    "question": "The estimate for a control upgrade at the end of the Definition phase carries a Class 3 label. What is the usual use of this estimate?",
    "options": {
      "A": "A quick screening of whether the concept is worth studying",
      "B": "A final check against contractor bids before contract award",
      "C": "A forecast of the operating cost during the first year",
      "D": "Budget authorization and the control of cost during execution"
    },
    "answer": "D",
    "explanation": "Class 3 estimates support funding approval and become the budget against which project cost is controlled.",
    "id": 256
  },
  {
    "domain": "def_cost_estimates",
    "question": "What is the total installed cost of an instrument loop that includes the transmitter, the control valve, the cabling, the installation labor and the commissioning?",
    "options": {
      "A": "The sum of equipment, materials, installation labor and commissioning for the loop",
      "B": "The purchase price of the transmitter and valve from the supplier catalog",
      "C": "The purchase price of the equipment plus the expected yearly maintenance cost",
      "D": "The purchase price of the equipment less the expected salvage value"
    },
    "answer": "A",
    "explanation": "Installed cost covers everything needed to put the loop into service, not just the equipment purchase price.",
    "id": 257
  },
  {
    "domain": "def_cost_estimates",
    "question": "A project has an initial cost of 150,000 dollars and a net yearly saving of 50,000 dollars for five years. Ignoring discounting, what is the net gain over the five years?",
    "options": {
      "A": "250,000 dollars",
      "B": "200,000 dollars",
      "C": "100,000 dollars",
      "D": "50,000 dollars"
    },
    "answer": "C",
    "explanation": "Total savings are 5 x 50,000 = 250,000, and subtracting the 150,000 cost leaves 100,000 dollars. The 250,000 figure ignores the investment.",
    "id": 258
  },
  {
    "domain": "def_cost_estimates",
    "question": "An estimator uses a factored method: installation and commissioning add 40 percent of the equipment cost. Equipment costs 2,000,000 dollars. What is the total installed cost?",
    "options": {
      "A": "2,040,000 dollars",
      "B": "2,800,000 dollars",
      "C": "3,400,000 dollars",
      "D": "2,400,000 dollars"
    },
    "answer": "B",
    "explanation": "Installation adds 0.40 x 2,000,000 = 800,000, so the total is 2,800,000 dollars. Treating 40 as a percent of the wrong base or adding it as a fixed count gives the other values.",
    "id": 259
  },
  {
    "domain": "def_cost_estimates",
    "question": "A new control system will free three operators, each costing 70,000 dollars a year fully loaded. The system costs 420,000 dollars. What is the simple payback period?",
    "options": {
      "A": "6.0 years",
      "B": "1.0 years",
      "C": "3.0 years",
      "D": "2.0 years"
    },
    "answer": "D",
    "explanation": "Annual savings are 3 x 70,000 = 210,000 dollars, so 420,000 / 210,000 = 2.0 years. Using only one operator would give 6.0 years.",
    "id": 260
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A safety instrumented function has a calculated average probability of failure on demand of 0.004. What is its risk reduction factor?",
    "options": {
      "A": "25",
      "B": "400",
      "C": "2,500",
      "D": "250"
    },
    "answer": "D",
    "explanation": "The risk reduction factor is the reciprocal of PFDavg, so 1 / 0.004 = 250. The 25 and 2,500 answers slip a decimal place, and 400 inverts 0.0025.",
    "id": 261
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "Under IEC 61511 for low-demand mode, which PFDavg range corresponds to SIL 2?",
    "options": {
      "A": "From 10^-2 up to below 10^-1",
      "B": "From 10^-4 up to below 10^-3",
      "C": "From 10^-3 up to below 10^-2",
      "D": "From 10^-5 up to below 10^-4"
    },
    "answer": "C",
    "explanation": "SIL 2 covers PFDavg from 0.001 to below 0.01. The 10^-2 band is SIL 1, the 10^-4 band is SIL 3 and the 10^-5 band is SIL 4 in IEC 61508.",
    "id": 262
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A LOPA scenario has an initiating event frequency of 0.1 per year and one independent layer of protection with a PFD of 0.1. The tolerable frequency is 5 x 10^-5 per year. What PFD is needed from the new SIF, and what SIL does it indicate?",
    "options": {
      "A": "About 0.05, which indicates SIL 1",
      "B": "About 0.005, which indicates SIL 2",
      "C": "About 0.0005, which indicates SIL 3",
      "D": "About 0.5, which indicates no SIL requirement"
    },
    "answer": "B",
    "explanation": "The mitigated frequency is 0.1 x 0.1 = 0.01 per year. Dividing the tolerable frequency by it gives 5 x 10^-5 / 0.01 = 0.005, which lies in the SIL 2 band. The other figures come from skipping the existing layer or slipping decimals.",
    "id": 263
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "During a HAZOP, the team combines the guide word MORE with the parameter temperature at a reactor node. What does this create?",
    "options": {
      "A": "A deviation from design intent that the team then examines",
      "B": "A safeguard that is entered in the layer of protection analysis",
      "C": "A SIL target that is assigned to the temperature loop",
      "D": "A test case that is added to the factory acceptance plan"
    },
    "answer": "A",
    "explanation": "HAZOP generates deviations by applying guide words to process parameters at each node. Causes, consequences and safeguards are then discussed. SIL targets and test cases come later from other studies.",
    "id": 264
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "Which statement correctly separates IEC 61508 from IEC 61511?",
    "options": {
      "A": "IEC 61508 covers cybersecurity, and IEC 61511 covers functional safety",
      "B": "IEC 61508 is the generic standard and IEC 61511 applies it to process plants",
      "C": "IEC 61508 is for plant owners, and IEC 61511 is for hardware manufacturers",
      "D": "IEC 61508 covers hazardous area equipment, and IEC 61511 covers alarm management"
    },
    "answer": "B",
    "explanation": "IEC 61508 sets the generic framework used by device manufacturers, while IEC 61511 addresses the design and operation of safety instrumented systems in process plants. Security is covered by IEC 62443 and alarms by ISA-18.2.",
    "id": 265
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "In the United States, which standard is the national adoption that is technically identical to IEC 61511?",
    "options": {
      "A": "ANSI/ISA-84.00.01",
      "B": "ANSI/ISA-18.2 (alarms)",
      "C": "ANSI/ISA-95 (enterprise)",
      "D": "ANSI/ISA-88 (batch)"
    },
    "answer": "A",
    "explanation": "ISA-84.00.01 is the US adoption of IEC 61511. ISA-18.2 covers alarm management, ISA-95 enterprise-control integration and ISA-88 batch control.",
    "id": 266
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A designer wants one pressure transmitter to feed both the basic process control loop and a safety trip, to save cost. What is the main concern?",
    "options": {
      "A": "The transmitter would need a different measuring principle for each function",
      "B": "The control loop would respond more slowly because of the second input",
      "C": "One failure could cause the demand and defeat the protection together",
      "D": "The safety trip would need a lower SIL than the control loop has"
    },
    "answer": "C",
    "explanation": "Functional safety requires the SIF to be sufficiently independent from the control system. A shared sensor means one fault can both create the hazard and defeat the protection.",
    "id": 267
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A SIF must tolerate the failure of one sensor without a spurious trip and without losing protection. Which sensor architecture achieves this?",
    "options": {
      "A": "1oo1 voting",
      "B": "1oo2 voting",
      "C": "2oo2 voting",
      "D": "2oo3 voting"
    },
    "answer": "D",
    "explanation": "Two-out-of-three voting still trips when two sensors agree and ignores one failed sensor. 1oo1 has no tolerance, 1oo2 trips on one faulty sensor, and 2oo2 fails to trip if one sensor fails.",
    "id": 268
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "Compared with a 1oo1 architecture, what is the usual effect of moving a trip function to 1oo2?",
    "options": {
      "A": "Higher probability of failure on demand, with a lower spurious trip rate",
      "B": "Lower probability of failure on demand, with a lower spurious trip rate",
      "C": "No change in either value, since both use the same sensors",
      "D": "Lower probability of failure on demand, with a higher spurious trip rate"
    },
    "answer": "D",
    "explanation": "In 1oo2 either channel can trigger the trip, so a dangerous failure of one channel is covered, but a safe failure of either channel causes a trip. That improves safety and reduces availability.",
    "id": 269
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "For a 1oo1 function with a dangerous undetected failure rate of 2 x 10^-6 per hour and a proof test every year (8,760 hours), what is the approximate PFDavg using the simplified equation?",
    "options": {
      "A": "About 8.8 x 10^-3",
      "B": "About 1.8 x 10^-2",
      "C": "About 4.4 x 10^-3",
      "D": "About 2.0 x 10^-6"
    },
    "answer": "A",
    "explanation": "The simplified equation is PFDavg = lambda_DU x TI / 2, which gives 2 x 10^-6 x 8,760 / 2 = 8.76 x 10^-3. Omitting the division by two gives 1.8 x 10^-2.",
    "id": 270
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A trip system is designed so that loss of power or signal drives the process to its safe state. What is this design principle called?",
    "options": {
      "A": "Fail-operational, using energize-to-trip",
      "B": "Fail-safe, using de-energize-to-trip",
      "C": "Fail-silent, using signal retention",
      "D": "Fail-soft, using degraded control"
    },
    "answer": "B",
    "explanation": "De-energize-to-trip means that loss of power or signal produces the safe state, so many failures are self-revealing. Energize-to-trip designs rely on power being available when the demand arrives.",
    "id": 271
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "In NEC terms, which condition defines a Class I, Division 1 location?",
    "options": {
      "A": "Ignitable concentrations are expected to occur during abnormal conditions",
      "B": "Combustible dust is present in layers that may be ignited by machinery",
      "C": "Ignitable gas or vapor can be present in normal operating conditions",
      "D": "Fibers or flyings are handled but are rarely suspended in the air"
    },
    "answer": "C",
    "explanation": "Division 1 means the hazard is present in normal operation, frequently from maintenance or leakage. Division 2 is abnormal conditions, and the dust and fiber descriptions describe Class II and Class III locations.",
    "id": 272
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "Under the IEC and NEC 505 zone system for gases, which description matches Zone 0?",
    "options": {
      "A": "An explosive gas atmosphere is likely to occur in normal operation",
      "B": "An explosive gas atmosphere is present continuously or for long periods",
      "C": "An explosive gas atmosphere is unlikely and lasts a short time",
      "D": "An explosive dust atmosphere forms when layers are disturbed"
    },
    "answer": "B",
    "explanation": "Zone 0 is the highest risk gas zone, with the atmosphere present continuously or for long periods. Zone 1 is likely in normal operation, Zone 2 is unlikely and brief, and dust zones are numbered 20 to 22.",
    "id": 273
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "How does intrinsic safety make a field circuit safe in a hazardous area?",
    "options": {
      "A": "It contains an internal explosion in a housing built to withstand the pressure",
      "B": "It keeps the enclosure pressurized with purge gas to keep flammables out",
      "C": "It immerses the contacts in oil so no spark reaches the atmosphere",
      "D": "It limits electrical and thermal energy below the level that can ignite the atmosphere"
    },
    "answer": "D",
    "explanation": "Intrinsic safety (Ex i) limits energy in the hazardous circuit with barriers or isolators. Flameproof (Ex d), purged (Ex p) and oil immersion (Ex o) are different protection techniques.",
    "id": 274
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "An enclosure in a Zone 1 area is built so that an internal explosion is contained and escaping gases are cooled below ignition temperature. Which protection technique is this?",
    "options": {
      "A": "Flameproof enclosure, Ex d",
      "B": "Intrinsic safety, Ex i",
      "C": "Pressurized enclosure, Ex p",
      "D": "Increased safety, Ex e"
    },
    "answer": "A",
    "explanation": "A flameproof enclosure withstands an internal explosion and cools the escaping gas through its flame paths. Ex i limits energy, Ex p keeps flammables out, and Ex e reduces the chance of sparks.",
    "id": 275
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A new panel will be washed down with high-pressure hoses in a dusty food plant. Which ingress protection rating is most suitable?",
    "options": {
      "A": "IP20, protected against fingers and not against water",
      "B": "IP54, protected against limited dust and water splashes",
      "C": "IP66, dust-tight and protected against powerful water jets",
      "D": "IP44, protected against small objects and splashes"
    },
    "answer": "C",
    "explanation": "The first digit 6 means dust-tight and the second digit 6 means powerful jets, which suits washdown. IP20, IP44 and IP54 allow some dust or water in.",
    "id": 276
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "In ISA/IEC 62443, what is a zone?",
    "options": {
      "A": "A physical building where control equipment is installed",
      "B": "A set of firewall rules that applies to the whole plant",
      "C": "A grouping of assets that share the same security requirements",
      "D": "A level of the Purdue model used for network addressing"
    },
    "answer": "C",
    "explanation": "A zone groups logical or physical assets with common security requirements. Conduits are the communication paths between zones. Buildings, rule sets and Purdue levels are different concepts.",
    "id": 277
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "In IEC 62443, which term names the security level that a zone is designed to reach?",
    "options": {
      "A": "SL-A, the achieved security level",
      "B": "SL-C, the capability security level",
      "C": "SL-R, the required recovery level",
      "D": "SL-T, the target security level"
    },
    "answer": "D",
    "explanation": "SL-T is the target set by the risk assessment. SL-C is what a component or system can provide, and SL-A is the level actually achieved in the installed system. There is no SL-R.",
    "id": 278
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A plant adds a firewall, role-based access, network segmentation, endpoint protection and operator training. Which security principle does this combination show?",
    "options": {
      "A": "Single point of control",
      "B": "Defense in depth",
      "C": "Security through obscurity",
      "D": "Least functionality"
    },
    "answer": "B",
    "explanation": "Defense in depth layers several independent measures so one failure does not expose the system. A single control, hidden details or only reducing features do not describe this.",
    "id": 279
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "Which part of the IEC 62443 series defines technical security requirements for individual control system components such as PLCs?",
    "options": {
      "A": "IEC 62443-4-2",
      "B": "IEC 62443-2-1",
      "C": "IEC 62443-3-3",
      "D": "IEC 62443-1-1"
    },
    "answer": "A",
    "explanation": "Part 4-2 specifies component requirements. Part 2-1 covers the security management program, part 3-3 covers system requirements, and part 1-1 covers concepts and models.",
    "id": 280
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "Which item is one of the seven foundational requirements in IEC 62443?",
    "options": {
      "A": "Intrusion tolerance",
      "B": "Physical redundancy",
      "C": "Mean time to repair",
      "D": "Restricted data flow"
    },
    "answer": "D",
    "explanation": "The seven foundational requirements are identification and authentication control, use control, system integrity, data confidentiality, restricted data flow, timely response to events and resource availability. The others are not on the list.",
    "id": 281
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A firewall protecting the control zone is being configured for a conduit to the DMZ. Which rule approach follows good practice?",
    "options": {
      "A": "Deny all traffic, then permit specific sources, destinations and ports",
      "B": "Permit traffic by default, then block the protocols known to be dangerous",
      "C": "Permit traffic from the internal address range to every destination in the zone",
      "D": "Permit outbound traffic by default, then rely on the endpoints to filter inbound traffic"
    },
    "answer": "A",
    "explanation": "A default-deny rule base with explicit allow rules limits exposure to what is documented. Permissive defaults depend on someone anticipating every threat.",
    "id": 282
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A vendor needs remote access to support a PLC. Which design best protects the control network?",
    "options": {
      "A": "A permanent port forward from the Internet to the PLC programming port",
      "B": "Access through a DMZ jump host with multifactor authentication and logging",
      "C": "A shared vendor account on the engineering workstation, with a long password",
      "D": "A modem connected directly to the PLC serial port that is left on for convenience"
    },
    "answer": "B",
    "explanation": "A broker host in the DMZ with MFA, auditing and time-limited access keeps vendors from reaching the control network directly. Permanent forwards, shared accounts and always-on modems expand exposure.",
    "id": 283
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "According to the 62443-3-2 approach to risk assessment, what comes immediately after identifying the system under consideration?",
    "options": {
      "A": "Purchasing firewalls that match the highest security level",
      "B": "Training operators on the plant security policy",
      "C": "Partitioning the system into zones and conduits, then assessing risk",
      "D": "Writing the factory acceptance test procedures"
    },
    "answer": "C",
    "explanation": "The process defines the system under consideration, partitions it into zones and conduits, assesses risk and sets target security levels. Procurement, training and tests follow.",
    "id": 284
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "An alarm rationalization finds an alarm that needs no operator action and has no defined consequence. What does ISA-18.2 suggest?",
    "options": {
      "A": "Keep it as a low priority alarm so the information is not lost",
      "B": "Remove it, or reclassify it as an event or message",
      "C": "Move it to a higher priority so the operator pays attention",
      "D": "Add an audible tone so operators notice it faster"
    },
    "answer": "B",
    "explanation": "An alarm must require a timely operator response. A condition that does not should not be an alarm, so rationalization removes it or turns it into a log event.",
    "id": 285
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "Using the ISA-18.2 rule of thumb, what is an alarm flood?",
    "options": {
      "A": "More than 2 alarms in one minute for one operator",
      "B": "More than 100 alarms in an hour on the entire plant",
      "C": "More than 5 alarms active at the same time at a console",
      "D": "More than 10 alarms in 10 minutes for one operator"
    },
    "answer": "D",
    "explanation": "ISA-18.2 and EEMUA 191 treat more than 10 new alarms in a 10 minute period per operator as a flood. The other thresholds are not the standard definition.",
    "id": 286
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "Under OSHA Process Safety Management (29 CFR 1910.119), how often must a process hazard analysis be revalidated?",
    "options": {
      "A": "At least every year",
      "B": "At least every ten years",
      "C": "At least every five years",
      "D": "When a major incident has occurred"
    },
    "answer": "C",
    "explanation": "PSM requires the PHA to be updated and revalidated at least every five years, and sooner when major changes occur. Yearly and ten-year intervals are not in the rule.",
    "id": 287
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A pharmaceutical batch system keeps electronic batch records and uses electronic signatures. Which US regulation sets requirements for these records?",
    "options": {
      "A": "FDA 21 CFR Part 11",
      "B": "OSHA 29 CFR 1910.119",
      "C": "EPA 40 CFR Part 68",
      "D": "NERC CIP-007"
    },
    "answer": "A",
    "explanation": "21 CFR Part 11 sets criteria for electronic records and signatures, including audit trails and unique user identification. The other rules address process safety, risk management planning and electric grid cybersecurity.",
    "id": 288
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "In GAMP 5, a PLC application built by configuring a vendor's standard library blocks without changing their code is usually which software category?",
    "options": {
      "A": "Category 1, infrastructure software",
      "B": "Category 3, non-configured product",
      "C": "Category 5, custom application",
      "D": "Category 4, configured product"
    },
    "answer": "D",
    "explanation": "Category 4 covers configured products where parameters and standard modules are set up. Category 3 is used as supplied, and Category 5 is software written specifically for the user.",
    "id": 289
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "An electric utility must comply with cybersecurity requirements for bulk electric system assets. Which standard set applies?",
    "options": {
      "A": "FDA Part 11",
      "B": "OSHA PSM",
      "C": "NERC CIP",
      "D": "NFPA 79"
    },
    "answer": "C",
    "explanation": "NERC CIP defines mandatory cybersecurity and physical security requirements for entities that own or operate bulk electric system assets in North America. The others address other sectors.",
    "id": 290
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A project must label panels with incident energy and arc flash PPE categories. Which standard covers electrical safety in the workplace, including arc flash?",
    "options": {
      "A": "NFPA 70E",
      "B": "NFPA 70",
      "C": "NFPA 79",
      "D": "NFPA 496"
    },
    "answer": "A",
    "explanation": "NFPA 70E covers workplace electrical safety practices, including arc flash analysis and labels. NFPA 70 is the National Electrical Code for installation, NFPA 79 for machinery, and NFPA 496 for purged enclosures.",
    "id": 291
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "Which study calculates the incident energy available at a switchgear lineup so that PPE can be selected?",
    "options": {
      "A": "Hazard and operability study",
      "B": "Arc flash hazard analysis",
      "C": "Layer of protection analysis",
      "D": "Safety integrity level verification"
    },
    "answer": "B",
    "explanation": "Arc flash analysis uses short-circuit and protective device data to compute incident energy. HAZOP and LOPA address process hazards, and SIL verification addresses safety function reliability.",
    "id": 292
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "Which item belongs in a Safety Requirements Specification for a SIF?",
    "options": {
      "A": "The required SIL, safe state and response time",
      "B": "The cable colors used for the field wiring",
      "C": "The operator display layout for the trip alarm",
      "D": "The training schedule for new maintenance staff"
    },
    "answer": "A",
    "explanation": "The SRS states what each SIF must do and how well: the demand conditions, safe state, response time, SIL, proof test intervals and related requirements. Wiring colors, displays and training are covered in other documents.",
    "id": 293
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A SIF has a process safety time of 8 seconds. The sensor responds in 1 s, logic takes 0.2 s and the final valve needs 9 s to stroke. What is the verdict?",
    "options": {
      "A": "It passes, because the logic response is well below the process safety time",
      "B": "It passes, because the sensor and logic add up to less than 8 s",
      "C": "It fails, because the 10.2 s total exceeds the process safety time",
      "D": "It passes, since the valve stroke is not counted in the SIF response time"
    },
    "answer": "C",
    "explanation": "The SIF response time covers sensor, logic and final element. At 10.2 s it exceeds the 8 s available, so a faster valve or actuator is needed.",
    "id": 294
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "Maintenance asks to bypass a SIF during a process upset. Which requirement of good bypass management applies?",
    "options": {
      "A": "Verbal approval from the shift operator is enough, with no time limit",
      "B": "Documented authorization, compensating measures and a time limit",
      "C": "Permanent bypass switches installed at the operator console",
      "D": "Removal of the bypass alarm so that it does not distract operators"
    },
    "answer": "B",
    "explanation": "Bypasses weaken protection, so they need approval, compensating safeguards, monitoring and a limit on duration. Open-ended or unrecorded bypasses are a recognized source of incidents.",
    "id": 295
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "What does the diagnostic coverage of a safety device describe?",
    "options": {
      "A": "The fraction of the plant protected by the safety system",
      "B": "The percentage of safety functions that have been proof tested",
      "C": "The share of failures that are caused by operator error",
      "D": "The fraction of dangerous failures that internal diagnostics detect"
    },
    "answer": "D",
    "explanation": "Diagnostic coverage is the proportion of dangerous failures detected by automatic diagnostics, which converts undetected failures into detected ones and improves the achievable SIL.",
    "id": 296
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "In a redundant safety architecture, what does the beta factor represent?",
    "options": {
      "A": "The probability that a proof test is completed on schedule each year",
      "B": "The fraction of failures assumed common to all redundant channels",
      "C": "The ratio of safe failures to dangerous failures in one device",
      "D": "The reliability of the operator's response to a trip alarm"
    },
    "answer": "B",
    "explanation": "The beta factor models common cause failures, such as shared power or environmental stress, that defeat redundancy. It limits the benefit of adding channels.",
    "id": 297
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A vendor says a transmitter is 'SIL 3'. How should an engineer interpret this statement?",
    "options": {
      "A": "A loop that uses the device is a SIL 3 loop with no further calculation",
      "B": "The device is barred from lower SIL functions because of its rating",
      "C": "The device suits a SIL 3 function that still needs full verification",
      "D": "The device is certified for every hazardous area class and division"
    },
    "answer": "C",
    "explanation": "A SIL applies to a safety function, not a single component. A device can be capable of use in that SIL, but sensor, logic and final element and their architecture must be verified together.",
    "id": 298
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "Why is a certified safety logic solver often specified instead of a general-purpose PLC for a SIL 2 trip?",
    "options": {
      "A": "It is assessed to IEC 61508 with documented failure data",
      "B": "It scans faster than a standard PLC for every type of program",
      "C": "It uses a proprietary language that no one else can modify",
      "D": "It removes the need to define a proof test interval"
    },
    "answer": "A",
    "explanation": "Certified logic solvers have failure rates, diagnostic coverage and safe failure behavior documented and independently assessed. Speed, language and proof testing are separate concerns.",
    "id": 299
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "What does ALARP mean in risk management?",
    "options": {
      "A": "Risk is eliminated before the process is allowed to start up",
      "B": "Risk is accepted once a safety system has been installed and tested",
      "C": "Risk is transferred to an insurer that covers the loss if one occurs",
      "D": "Risk is reduced until further reduction costs grossly more than it gains"
    },
    "answer": "D",
    "explanation": "ALARP, as low as reasonably practicable, balances risk reduction against cost and effort. It does not require eliminating risk, and insurance does not reduce the hazard.",
    "id": 300
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "Which of the following can be credited as an independent protection layer in a LOPA?",
    "options": {
      "A": "A written procedure reminding operators to be careful",
      "B": "A training course taken by the operating crew each year",
      "C": "A BPCS alarm that requires no operator action",
      "D": "A tested relief valve sized for the scenario"
    },
    "answer": "D",
    "explanation": "An IPL must be independent, specific, dependable and auditable. A properly sized and tested relief valve meets that. General procedures, training and non-actionable alarms do not.",
    "id": 301
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "The SIS engineering workstation is on the same network as the control system. Which practice protects the safety system from accidental or malicious change?",
    "options": {
      "A": "Restrict write access, keep the mode key in run, and use change control",
      "B": "Share the control system logins so operators can adjust trips quickly",
      "C": "Leave the logic unlocked so that maintenance can edit during outages",
      "D": "Place the workstation on the business network for easier support"
    },
    "answer": "A",
    "explanation": "Limiting who and what can write to the SIS, along with key-switch and management of change, preserves integrity. Shared logins, unlocked logic and exposure to the business network weaken it.",
    "id": 302
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A SIL 2 function is tested at every turnaround. The plant extends the interval from one to two years with no other change. What is the expected effect on PFDavg for a 1oo1 function?",
    "options": {
      "A": "It stays the same, since failure rates do not change over time",
      "B": "It roughly doubles, which may take the function out of its SIL band",
      "C": "It halves, because there are fewer chances to introduce error",
      "D": "It falls to zero until the next test is carried out"
    },
    "answer": "B",
    "explanation": "In the simplified equation PFDavg grows in proportion to the test interval, so doubling the interval roughly doubles it. The failure rate does not change, but undetected faults persist for longer.",
    "id": 303
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "A project team asks which standard gives requirements for the alarm philosophy and lifecycle of the alarm system. Which should be named?",
    "options": {
      "A": "ISA-5.1",
      "B": "ISA-88",
      "C": "ISA-18.2",
      "D": "ISA-84"
    },
    "answer": "C",
    "explanation": "ISA-18.2 defines the alarm management lifecycle. ISA-5.1 covers instrumentation symbols and identification, ISA-88 covers batch control and ISA-84 covers safety instrumented systems.",
    "id": 304
  },
  {
    "domain": "des_safety_security_compliance",
    "question": "The control system and the SIS will share an Ethernet link for read-only data to the operator display. Which approach is best?",
    "options": {
      "A": "Allow full read and write so that setpoints can be changed from the display",
      "B": "Connect them through an unmanaged switch with no access controls",
      "C": "Make the SIS a slave device on the control system backplane",
      "D": "Use a controlled one-way or read-only interface, with the SIS write path blocked"
    },
    "answer": "D",
    "explanation": "Limiting the interface to data export protects the SIS from changes made through the control network. Open write access or backplane integration reduces independence.",
    "id": 305
  },
  {
    "domain": "des_standards_specs",
    "question": "On a P&ID, an instrument bubble is tagged LAH-204. Under ISA-5.1 tag letters, what does this tag mean?",
    "options": {
      "A": "Level analyzer high on loop 204",
      "B": "Line alarm hold on loop 204",
      "C": "Local actuator handswitch on loop 204",
      "D": "Level alarm high on loop 204"
    },
    "answer": "D",
    "explanation": "In ISA-5.1 the first letter L denotes level, the succeeding letters A and H denote alarm and high, and the number identifies the loop.",
    "id": 306
  },
  {
    "domain": "des_standards_specs",
    "question": "A drawing shows an instrument tagged FIC-101. What function does this tag describe?",
    "options": {
      "A": "A flow indicating converter in loop 101",
      "B": "A flow indicating controller in loop 101",
      "C": "A field instrument calibrator in loop 101",
      "D": "A fixed isolation control valve in loop 101"
    },
    "answer": "B",
    "explanation": "F is flow, I is indicating and C is controller. The same loop number appears on the element, transmitter and valve of that loop.",
    "id": 307
  },
  {
    "domain": "des_standards_specs",
    "question": "A loop includes tags FE-310, FT-310, FIC-310 and FV-310. Why do all four share the number 310?",
    "options": {
      "A": "They are installed in the same junction box or marshalling panel",
      "B": "They were purchased from the same manufacturer",
      "C": "They belong to the same measurement and control loop in the process",
      "D": "They are connected to the same power supply"
    },
    "answer": "C",
    "explanation": "ISA-5.1 gives every instrument in one loop the same loop number, so a reader can trace the element, transmitter, controller and final element together.",
    "id": 308
  },
  {
    "domain": "des_standards_specs",
    "question": "A project engineer needs the standard format to list process conditions, materials and ranges for each instrument on a purchase request. Which ISA document family applies?",
    "options": {
      "A": "ISA-5.1, the symbols and identification for instrumentation and control loops in diagrams",
      "B": "ISA-20, the specification forms for process measurement and control instruments",
      "C": "ISA-18.2, the management of alarm systems for process industries",
      "D": "ISA-95, the integration of enterprise and control systems"
    },
    "answer": "B",
    "explanation": "ISA-20 provides the specification forms (instrument data sheets), while ISA-5.1 defines tags and symbols and ISA-18.2 concerns alarms.",
    "id": 309
  },
  {
    "domain": "des_standards_specs",
    "question": "A control valve sizing sheet defines Cv. Which statement matches the standard definition?",
    "options": {
      "A": "Liters per minute of 20 degrees C water passing with a 1 bar pressure drop",
      "B": "The pressure drop in psi across the valve at its normal operating flow",
      "C": "US gallons per minute of 60 degrees F water passing with a 1 psi drop",
      "D": "The percentage of the valve stroke needed to pass the maximum flow"
    },
    "answer": "C",
    "explanation": "Cv is a capacity coefficient: the US gallons per minute of 60 degrees F water that flow through the valve at one psi of differential pressure.",
    "id": 310
  },
  {
    "domain": "des_standards_specs",
    "question": "A liquid with specific gravity 1.0 must flow at 100 gpm through a control valve with a 25 psi drop. Using Cv = Q x sqrt(SG / dP), what Cv is required?",
    "options": {
      "A": "25",
      "B": "400",
      "C": "4",
      "D": "20"
    },
    "answer": "D",
    "explanation": "Cv = 100 x sqrt(1 / 25) = 100 x 0.2 = 20. Multiplying by the square root of the pressure drop instead of dividing is the usual slip.",
    "id": 311
  },
  {
    "domain": "des_standards_specs",
    "question": "A liquid with specific gravity 0.64 flows at 200 gpm with a 16 psi valve pressure drop. Using Cv = Q x sqrt(SG / dP), what is the required Cv?",
    "options": {
      "A": "40",
      "B": "80",
      "C": "25",
      "D": "160"
    },
    "answer": "A",
    "explanation": "Cv = 200 x sqrt(0.64 / 16) = 200 x sqrt(0.04) = 200 x 0.2 = 40. Using SG as a multiplier outside the root would give a much different result.",
    "id": 312
  },
  {
    "domain": "des_standards_specs",
    "question": "A process has a large change in pressure drop across the valve as flow rises. Which inherent valve characteristic often gives a steadier loop gain over the range?",
    "options": {
      "A": "Linear, because flow changes by equal amounts for each equal step of valve travel",
      "B": "Quick opening, because most of the flow is reached early in the travel",
      "C": "Square root, because flow follows the square root of the signal",
      "D": "Equal percentage, because equal steps of travel change flow by equal percentages"
    },
    "answer": "D",
    "explanation": "Equal percentage valves compensate for the loss of pressure drop at high flow so installed gain stays more uniform. Linear valves suit nearly constant pressure drop.",
    "id": 313
  },
  {
    "domain": "des_standards_specs",
    "question": "A steam valve supplies a jacketed vessel that can overheat if steam keeps flowing. Which fail position fits the safety requirement?",
    "options": {
      "A": "Fail open on loss of air or signal, so the steam continues",
      "B": "Fail in the last position, so the heating rate is held",
      "C": "Fail closed on loss of air or signal, so the steam supply stops",
      "D": "Fail to the half-open position, so the heating is reduced"
    },
    "answer": "C",
    "explanation": "The fail action is chosen so the valve moves to the safest state for the process. Overheating risk makes closed the safe position for the steam supply.",
    "id": 314
  },
  {
    "domain": "des_standards_specs",
    "question": "A differential pressure transmitter measures flow across an orifice and is ranged 0 to 100 inH2O. The reading is 25 inH2O. What percent of maximum flow does this represent?",
    "options": {
      "A": "25 percent",
      "B": "50 percent",
      "C": "75 percent",
      "D": "6.25 percent"
    },
    "answer": "B",
    "explanation": "Flow is proportional to the square root of differential pressure, so the flow fraction is sqrt(0.25) = 0.5, or 50 percent of maximum flow.",
    "id": 315
  },
  {
    "domain": "des_standards_specs",
    "question": "An orifice flow transmitter now reads 50 percent of its differential pressure span. About what percent of maximum flow is passing?",
    "options": {
      "A": "About 71 percent",
      "B": "About 50 percent",
      "C": "About 25 percent",
      "D": "About 29.3 percent"
    },
    "answer": "A",
    "explanation": "Flow is the square root of the DP fraction, so sqrt(0.5) is about 0.707. The 50 percent value would apply only if the signal were linear in flow.",
    "id": 316
  },
  {
    "domain": "des_standards_specs",
    "question": "A flow meter has a turndown ratio of 10:1 and a maximum flow of 500 gpm. What is the lowest flow it can measure within its stated accuracy?",
    "options": {
      "A": "10 gpm",
      "B": "250 gpm",
      "C": "50 gpm",
      "D": "5,000 gpm"
    },
    "answer": "C",
    "explanation": "Turndown is the ratio of maximum to minimum measurable flow, so 500 divided by 10 gives 50 gpm.",
    "id": 317
  },
  {
    "domain": "des_standards_specs",
    "question": "An orifice plate is specified for a pipe run with fittings close upstream. Which design item needs attention for accurate measurement?",
    "options": {
      "A": "Provide enough straight pipe upstream and downstream so the flow profile is developed",
      "B": "Provide a larger orifice bore so the flow profile becomes blunt",
      "C": "Provide a bypass valve around the plate so the flow profile is relieved",
      "D": "Provide a heating trace on the plate so the flow profile stays uniform"
    },
    "answer": "A",
    "explanation": "Orifice meters need defined straight-run lengths or a flow conditioner to give a stable velocity profile. Fittings too close to the plate distort the measurement.",
    "id": 318
  },
  {
    "domain": "des_standards_specs",
    "question": "Which application is unsuitable for a magnetic flowmeter?",
    "options": {
      "A": "Measuring the flow of a nonconductive hydrocarbon oil in a line",
      "B": "Measuring the flow of a slurry containing conductive solids",
      "C": "Measuring the flow of treated municipal wastewater",
      "D": "Measuring the flow of a dilute acid solution"
    },
    "answer": "A",
    "explanation": "Magnetic flowmeters rely on the liquid being electrically conductive, so oils and many solvents cannot be measured. Slurries and wastewater are common uses.",
    "id": 319
  },
  {
    "domain": "des_standards_specs",
    "question": "A designer needs a single instrument that measures mass flow and fluid density directly in a liquid line. Which technology fits?",
    "options": {
      "A": "Coriolis meter",
      "B": "Vortex shedding meter",
      "C": "Orifice plate meter",
      "D": "Turbine flow meter"
    },
    "answer": "A",
    "explanation": "A Coriolis meter senses tube vibration changes to give mass flow and density together. Vortex, orifice and turbine meters infer volumetric flow from velocity or pressure.",
    "id": 320
  },
  {
    "domain": "des_standards_specs",
    "question": "A platinum RTD is specified as Pt100. What does the 100 refer to?",
    "options": {
      "A": "Its upper temperature limit of 100 degrees C",
      "B": "Its accuracy class of 100 millikelvin",
      "C": "Its excitation current of 100 microamperes",
      "D": "Its nominal resistance of 100 ohms at 0 degrees C"
    },
    "answer": "D",
    "explanation": "Pt100 means a platinum element with a nominal resistance of 100 ohms at 0 degrees C. Pt1000 would be 1000 ohms at the same temperature.",
    "id": 321
  },
  {
    "domain": "des_standards_specs",
    "question": "A thermocouple input card reports a temperature that drifts when the cabinet warms up. Which requirement was likely missed in the design?",
    "options": {
      "A": "Four-wire connection to the sensing element",
      "B": "Isolation of the sensor from the process thermowell",
      "C": "Cold junction compensation at the terminals",
      "D": "A higher excitation current for the sensor"
    },
    "answer": "C",
    "explanation": "A thermocouple output depends on the difference between the hot junction and the reference junction, so the input card must measure the terminal temperature and compensate for it.",
    "id": 322
  },
  {
    "domain": "des_standards_specs",
    "question": "For a process temperature between 0 and 300 degrees C that needs good accuracy and stability, which sensor is usually preferred?",
    "options": {
      "A": "Thermocouple, because it is more accurate than an RTD at low temperature range",
      "B": "Thermistor, because it covers a wider span than either option",
      "C": "RTD, because it is more accurate and stable than a thermocouple in this range",
      "D": "Bimetallic strip, because it provides a remote electrical output"
    },
    "answer": "C",
    "explanation": "Platinum RTDs offer better accuracy, linearity and long-term stability at moderate temperatures. Thermocouples are chosen for high temperature and fast response.",
    "id": 323
  },
  {
    "domain": "des_standards_specs",
    "question": "An outdoor transmitter enclosure will face rain, hose-down and a corrosive atmosphere. Which NEMA type is the best fit?",
    "options": {
      "A": "NEMA 1 general purpose enclosure",
      "B": "NEMA 3R rain-tight enclosure",
      "C": "NEMA 4X enclosure",
      "D": "NEMA 12 industrial dust-tight enclosure"
    },
    "answer": "C",
    "explanation": "NEMA 4X enclosures are watertight and corrosion resistant. NEMA 1 and 12 are indoor types and do not give protection against hose-directed water.",
    "id": 324
  },
  {
    "domain": "des_standards_specs",
    "question": "An enclosure is rated IP65. What does this rating tell the buyer?",
    "options": {
      "A": "It is dust tight and protected against temporary immersion in water",
      "B": "It is dust tight and protected against low-pressure water jets",
      "C": "It is protected against large objects and vertical drips",
      "D": "It is protected against dust ingress and corrosive gases"
    },
    "answer": "B",
    "explanation": "In the IP code the first digit 6 means dust tight and the second digit 5 means protection against water jets. Immersion protection needs second digit 7 or higher.",
    "id": 325
  },
  {
    "domain": "des_standards_specs",
    "question": "Under the North American Division system, what describes a Class I, Division 1 location?",
    "options": {
      "A": "A location where ignitable gas or vapor is present under normal operating conditions",
      "B": "A location where ignitable gas is present just in an abnormal event or equipment failure",
      "C": "A location where combustible dust is present in quantities that can ignite",
      "D": "A location where flammable fibers are stored but not processed"
    },
    "answer": "A",
    "explanation": "Class I covers flammable gases and vapors, and Division 1 means they are present in ignitable amounts in normal operation, frequent maintenance or equipment failure with simultaneous ignition risk.",
    "id": 326
  },
  {
    "domain": "des_standards_specs",
    "question": "Which IEC zone describes an area where an explosive gas atmosphere is present continuously or for long periods?",
    "options": {
      "A": "Zone 1",
      "B": "Zone 2",
      "C": "Zone 20",
      "D": "Zone 0"
    },
    "answer": "D",
    "explanation": "Zone 0 is the gas zone with a continuous or long-term presence. Zone 1 is likely in normal operation and Zone 2 is unlikely and brief. Zone 20 is the dust equivalent of Zone 0.",
    "id": 327
  },
  {
    "domain": "des_standards_specs",
    "question": "A designer chooses intrinsic safety for a transmitter in a hazardous area. How does this protection method work?",
    "options": {
      "A": "It limits the circuit energy below the level that can ignite the atmosphere",
      "B": "It contains an internal explosion inside a heavy enclosure that cools escaping gas",
      "C": "It fills the enclosure with protective gas at a positive pressure",
      "D": "It encapsulates the electronics in resin so sparks do not reach the gas"
    },
    "answer": "A",
    "explanation": "Intrinsic safety prevents ignition by restricting the energy, voltage and current available, usually with a barrier or isolator in the safe area. The other choices describe flameproof, purged and encapsulated methods.",
    "id": 328
  },
  {
    "domain": "des_standards_specs",
    "question": "An explosion-proof (flameproof) enclosure protects a hazardous area by which principle?",
    "options": {
      "A": "It limits the energy of the circuit so no spark can ignite gas",
      "B": "It keeps the atmosphere inside above the pressure of the surrounding gas",
      "C": "It is mounted high enough that heavy vapors do not reach it",
      "D": "It withstands an internal explosion and cools the gases that escape"
    },
    "answer": "D",
    "explanation": "Flameproof enclosures are built to contain an internal explosion and to cool the escaping hot gases through machined joints. Energy limitation is a feature of intrinsic safety.",
    "id": 329
  },
  {
    "domain": "des_standards_specs",
    "question": "A transmitter sends a 4 to 20 mA signal and also carries a digital configuration signal on the same two wires. Which protocol does this describe?",
    "options": {
      "A": "HART, which superimposes a digital signal on the analog current",
      "B": "Modbus RTU, which replaces the analog current with a serial message",
      "C": "PROFINET, which carries real-time data over Ethernet cabling",
      "D": "Foundation Fieldbus, which replaces the analog signal with a digital bus"
    },
    "answer": "A",
    "explanation": "HART modulates a low-level digital signal over the 4 to 20 mA loop so devices can be configured while the analog signal remains active.",
    "id": 330
  },
  {
    "domain": "des_standards_specs",
    "question": "A 4 to 20 mA loop is powered from 24 V DC. The transmitter needs at least 10.5 V at its terminals. What is the maximum loop resistance at 20 mA?",
    "options": {
      "A": "525 ohms",
      "B": "675 ohms",
      "C": "1,200 ohms",
      "D": "450 ohms"
    },
    "answer": "B",
    "explanation": "The available voltage is 24 - 10.5 = 13.5 V and 13.5 V divided by 0.020 A is 675 ohms. This must cover the wire, any barrier and the input resistor.",
    "id": 331
  },
  {
    "domain": "des_standards_specs",
    "question": "A system has 400 counted I/O points and the project standard requires 20 percent spare capacity beyond the counted points. How many points of capacity should the design provide?",
    "options": {
      "A": "480 points total",
      "B": "420 points total",
      "C": "500 points in total",
      "D": "320 points total"
    },
    "answer": "A",
    "explanation": "Spare capacity of 20 percent of 400 is 80 points, so the design provides 400 + 80 = 480. Dividing by 0.8 would give 500 and subtracting would give 320.",
    "id": 332
  },
  {
    "domain": "des_standards_specs",
    "question": "Three instruments in a measurement loop have errors of 0.5, 0.3 and 0.4 percent of span. Using the root-sum-square method, what is the approximate loop error?",
    "options": {
      "A": "About 1.2 percent in total",
      "B": "About 0.4 percent",
      "C": "About 0.71 percent",
      "D": "About 0.5 percent"
    },
    "answer": "C",
    "explanation": "RSS gives the square root of (0.25 + 0.09 + 0.16) = sqrt(0.50), which is about 0.71 percent. Simple addition would give 1.2 percent, which overstates random errors.",
    "id": 333
  },
  {
    "domain": "des_standards_specs",
    "question": "A level transmitter on an open tank measures the pressure of a 2 m column of water (density 1000 kg/m3, g = 9.81 m/s2). What is the approximate pressure?",
    "options": {
      "A": "9.8 kPa",
      "B": "39.2 kPa",
      "C": "19.6 kPa",
      "D": "196 kPa"
    },
    "answer": "C",
    "explanation": "Pressure equals density times g times height, which is 1000 x 9.81 x 2 = 19,620 Pa, or about 19.6 kPa.",
    "id": 334
  },
  {
    "domain": "des_standards_specs",
    "question": "A control valve fails to follow small signal changes because of stem friction. Which accessory is specified to improve positioning?",
    "options": {
      "A": "A volume booster, which increases the supply air pressure to the actuator",
      "B": "A valve positioner, which compares stem position with the signal",
      "C": "A limit switch, which indicates the open or closed state to the PLC",
      "D": "A hand wheel, which lets the operator move the stem by hand"
    },
    "answer": "B",
    "explanation": "A positioner drives the actuator until the stem position matches the control signal, which overcomes friction and hysteresis.",
    "id": 335
  },
  {
    "domain": "des_standards_specs",
    "question": "A pressure relief valve is being specified for a vessel with a maximum allowable working pressure (MAWP) of 150 psig. Where should the set pressure be placed?",
    "options": {
      "A": "At 25 percent above the MAWP of the vessel",
      "B": "At or below the maximum allowable working pressure of the vessel",
      "C": "At the hydrotest pressure used for the vessel shop test",
      "D": "At the normal operating pressure of the vessel"
    },
    "answer": "B",
    "explanation": "The relief device must open before the pressure can exceed what the vessel is designed to hold, so the set pressure cannot exceed MAWP.",
    "id": 336
  },
  {
    "domain": "des_standards_specs",
    "question": "During sizing, an engineer checks the valve opening at maximum design flow. Which result would be considered a design problem?",
    "options": {
      "A": "The valve is 85 percent open and still provides control at that flow",
      "B": "The valve is fully open at design flow, leaving no control margin",
      "C": "The valve is 60 percent open at the normal operating flow",
      "D": "The valve is 20 percent open at the minimum design flow"
    },
    "answer": "B",
    "explanation": "A valve that is fully open at design flow is undersized because the loop has no room to increase flow. Most practices target about 60 to 80 percent open at normal flow.",
    "id": 337
  },
  {
    "domain": "des_standards_specs",
    "question": "Which set of items belongs on an instrument data sheet?",
    "options": {
      "A": "Tag, service, process conditions, materials, range, accuracy and connection details",
      "B": "Tag, wiring color code, programmer name, test date, shipping weight and invoice number",
      "C": "Tag, operator shift schedule, maintenance history, price quote and purchase terms",
      "D": "Tag, network address, controller scan time, HMI screen name and password"
    },
    "answer": "A",
    "explanation": "A data sheet defines what is to be bought and installed: identification, process data, material and range, performance and mechanical connections.",
    "id": 338
  },
  {
    "domain": "des_standards_specs",
    "question": "A vendor standard conflicts with the owner's project standard on an enclosure rating. Which approach is correct?",
    "options": {
      "A": "Follow the vendor standard because the vendor builds the equipment",
      "B": "Follow the owner's project standard unless the owner approves a written deviation",
      "C": "Follow the cheaper option because the cost is lower for the whole project budget",
      "D": "Follow the earlier document because it came first in the schedule"
    },
    "answer": "B",
    "explanation": "Project standards represent the owner's requirements, so a departure needs an approved deviation record rather than an informal choice by the supplier.",
    "id": 339
  },
  {
    "domain": "des_standards_specs",
    "question": "Which standard defines the 4 to 20 mA DC signal as the compatible analog signal for electronic process instruments?",
    "options": {
      "A": "ISA-84.00.01",
      "B": "ISA-88.01",
      "C": "ISA-101.01",
      "D": "ISA-50.00.01"
    },
    "answer": "D",
    "explanation": "ISA-50.00.01 covers compatibility of analog signals for electronic industrial process instruments. ISA-84 covers safety instrumented systems, ISA-88 batch control and ISA-101 human machine interfaces.",
    "id": 340
  },
  {
    "domain": "des_standards_specs",
    "question": "An engineer must select the material for wetted parts of a transmitter in a mildly corrosive chloride-free water service. Which specification entry is a common default?",
    "options": {
      "A": "316 stainless steel",
      "B": "Carbon steel with no coating",
      "C": "Aluminum alloy with an anodized layer",
      "D": "Brass with a nickel plating"
    },
    "answer": "A",
    "explanation": "316 stainless steel is the usual wetted material default for general process instruments because it resists many corrosive services. The other materials suit limited or non-process uses.",
    "id": 341
  },
  {
    "domain": "des_standards_specs",
    "question": "What does the range of a transmitter calibrated 0 to 10 bar and set up as 2 to 10 bar for 4 to 20 mA output mean for 6 bar?",
    "options": {
      "A": "The output at 6 bar is 13.6 mA",
      "B": "The output at 6 bar is 10 mA",
      "C": "The output at 6 bar is 12 mA",
      "D": "The output at 6 bar is 16 mA"
    },
    "answer": "C",
    "explanation": "With the range set to 2 to 10 bar the span is 8 bar, and 6 bar is (6 - 2) / 8 = 50 percent, giving 12 mA. Treating 6 bar against the 0 to 10 bar sensor limits would give 13.6 mA.",
    "id": 342
  },
  {
    "domain": "des_standards_specs",
    "question": "An engineer ranges a pressure transmitter for a line that normally runs at 60 psi and can reach 90 psi in an upset. Which range is the most suitable?",
    "options": {
      "A": "0 to 60 psi, which matches the normal operating value",
      "B": "0 to 100 psi, which covers the upset with normal value mid-span",
      "C": "0 to 1000 psi, which gives the widest margin for a large surge",
      "D": "0 to 90 psi, which gives zero margin above the upset value"
    },
    "answer": "B",
    "explanation": "A range should cover the highest expected value with some margin while keeping the normal value well within the span for good resolution. A range at the normal value would saturate in an upset.",
    "id": 343
  },
  {
    "domain": "des_standards_specs",
    "question": "A project needs a signal from an RTD to be carried over a long cable run with minimum lead resistance error. Which connection is preferred?",
    "options": {
      "A": "A three-wire or four-wire connection, which compensates for the lead resistance",
      "B": "A two-wire connection, which adds the lead resistance to the reading",
      "C": "A shielded coaxial connection, which replaces lead resistance with capacitance",
      "D": "A parallel connection, which averages the lead resistance over time"
    },
    "answer": "A",
    "explanation": "Three-wire and four-wire arrangements measure or cancel the lead resistance, while a two-wire connection adds it to the sensor reading as an error.",
    "id": 344
  },
  {
    "domain": "des_standards_specs",
    "question": "A loop diagram is prepared for a transmitter. Which information would you expect to find on it?",
    "options": {
      "A": "Pipe sizes, line numbers and insulation thickness for the process line",
      "B": "Network switch ports, VLAN numbers and IP addresses of the controllers",
      "C": "Operator names, shift schedules and the alarm response procedure",
      "D": "Terminal numbers, wire tags, junction boxes and the connected I/O channel"
    },
    "answer": "D",
    "explanation": "A loop diagram shows the electrical path of one loop from field device to the control system, including terminals, cables and the I/O channel.",
    "id": 345
  },
  {
    "domain": "des_standards_specs",
    "question": "A flow loop uses a vortex flowmeter. Which principle describes how it senses flow?",
    "options": {
      "A": "Voltage is induced in a conductive liquid moving through a magnetic field across the pipe",
      "B": "Tube vibration changes in proportion to the mass moving through it",
      "C": "Shedding vortices behind a bluff body give a frequency proportional to velocity",
      "D": "Pressure drop across a restriction varies with the square of velocity"
    },
    "answer": "C",
    "explanation": "A vortex meter counts the vortices shed behind a bluff body, and the shedding frequency rises in proportion to velocity. The other principles describe magnetic, Coriolis and differential pressure meters.",
    "id": 346
  },
  {
    "domain": "des_standards_specs",
    "question": "A project standard sets the contact action for a field alarm switch. What does a fail-safe design usually specify?",
    "options": {
      "A": "A contact that closes on alarm, so a short circuit is detected",
      "B": "A contact that is normally open and held by software",
      "C": "A contact that changes state when the power is restored",
      "D": "A contact that opens on alarm, so a broken wire also alarms"
    },
    "answer": "D",
    "explanation": "Fail-safe alarm design uses a normally closed circuit that opens on alarm, so loss of power or a broken wire causes the same alarm state.",
    "id": 347
  },
  {
    "domain": "des_standards_specs",
    "question": "An engineer wants the transmitter output to read 20 mA at the high range and stay within the NAMUR NE43 normal range. What is the usual upper limit for a valid measurement?",
    "options": {
      "A": "About 22.5 mA",
      "B": "About 4.0 mA",
      "C": "About 24 mA",
      "D": "About 20.5 mA"
    },
    "answer": "D",
    "explanation": "NAMUR NE43 places valid measurement signals between 3.8 and 20.5 mA, with values outside that range reserved for failure signalling.",
    "id": 348
  },
  {
    "domain": "des_standards_specs",
    "question": "A designer needs to use standard terminology in the specification for a final control element. Which tag letter combination identifies a control valve in ISA-5.1?",
    "options": {
      "A": "The letter Y as the succeeding letter, such as FY-101",
      "B": "The letter V as the succeeding letter, such as FV-101",
      "C": "The letter E as the succeeding letter, such as FE-101",
      "D": "The letter T as the succeeding letter, such as FT-101"
    },
    "answer": "B",
    "explanation": "In ISA-5.1 the succeeding letter V denotes a valve or damper. Y is a relay or computing function, E is a primary element and T is a transmitter.",
    "id": 349
  },
  {
    "domain": "des_standards_specs",
    "question": "An engineer reviews a specification for an electronic transmitter in a dusty plant and sees the enclosure listed as IP20. What is the concern?",
    "options": {
      "A": "IP20 gives too much protection and adds unneeded cost to the project",
      "B": "IP20 is rated for immersion, which is not required",
      "C": "IP20 applies to cable connectors and not to the transmitter enclosure",
      "D": "IP20 gives no protection against dust, so a higher rating is needed"
    },
    "answer": "D",
    "explanation": "The first digit 2 protects only against fingers and objects larger than 12.5 mm, so dust would enter. A dusty plant calls for a first digit of 5 or 6.",
    "id": 350
  },
  {
    "domain": "des_data_networks",
    "question": "A technician is wiring a Modbus RTU network over RS-485 to eight drives spread along a 300 m cable tray. Which physical layout is correct?",
    "options": {
      "A": "Two-wire half-duplex bus with a 120 ohm terminator at each end",
      "B": "Four-wire full-duplex star with a terminator fitted at every drive",
      "C": "Point-to-point links wired from the master to each drive in turn",
      "D": "Two-wire trunk with a single terminator fitted at the master end"
    },
    "answer": "A",
    "explanation": "RS-485 Modbus uses a two-wire multidrop bus that is terminated at both physical ends to stop reflections. Terminating every drive or only one end distorts the signal, and RS-485 is not a star or point-to-point standard.",
    "id": 351
  },
  {
    "domain": "des_data_networks",
    "question": "A firewall rule must let a SCADA server poll a PLC using Modbus TCP. Which destination TCP port should the rule permit?",
    "options": {
      "A": "TCP 44818, used for EtherNet/IP explicit messaging",
      "B": "TCP 502, the registered port for Modbus TCP",
      "C": "TCP 4840, used for OPC UA binary connections",
      "D": "TCP 1883, used for MQTT without encryption"
    },
    "answer": "B",
    "explanation": "Modbus TCP listens on port 502. The other ports belong to EtherNet/IP, OPC UA and MQTT, so opening them would not allow the polling and would widen the exposure.",
    "id": 352
  },
  {
    "domain": "des_data_networks",
    "question": "A plant wants diagnostic data from smart transmitters without rewiring the existing 4-20 mA loops. How does HART carry its digital data on that wiring?",
    "options": {
      "A": "A second twisted pair is pulled alongside the loop to carry the digital messages",
      "B": "The loop current is pulsed between 4 and 20 mA to encode each bit of data",
      "C": "A small frequency-shift-keyed signal rides on the loop current and averages to zero",
      "D": "The analog value is replaced by digital data whenever diagnostics are requested"
    },
    "answer": "C",
    "explanation": "HART superimposes a low-level FSK tone (1200 Hz and 2200 Hz) on the loop. Because it averages to zero, the 4-20 mA reading is undisturbed, and no extra wiring is needed.",
    "id": 353
  },
  {
    "domain": "des_data_networks",
    "question": "Which description fits a FOUNDATION Fieldbus H1 segment?",
    "options": {
      "A": "A 12 Mbit/s RS-485 network where every device needs its own power supply",
      "B": "A 100 Mbit/s Ethernet segment limited to 100 m between each pair of nodes",
      "C": "A 1200 bps tone signal carried on top of a 4-20 mA analog current loop",
      "D": "A 31.25 kbit/s bus-powered segment where control can run inside field devices"
    },
    "answer": "D",
    "explanation": "H1 runs at 31.25 kbit/s on a bus-powered twisted pair and supports function blocks that execute in the field devices. The other descriptions match PROFIBUS DP, Ethernet and HART.",
    "id": 354
  },
  {
    "domain": "des_data_networks",
    "question": "Transmitters in a Zone 1 area need bus power and intrinsically safe wiring on a process plant. Which PROFIBUS variant fits best?",
    "options": {
      "A": "PROFIBUS DP on standard RS-485 running at 12 Mbit/s",
      "B": "PROFIBUS PA, which uses MBP signaling at 31.25 kbit/s",
      "C": "PROFIBUS DP-V2 with isochronous mode on shielded RS-485",
      "D": "PROFINET IRT with reserved time slots on switched copper"
    },
    "answer": "B",
    "explanation": "PROFIBUS PA is designed for process instruments, supplying power and data on the same pair with intrinsically safe options. DP is the fast factory-automation variant, and PROFINET is an Ethernet technology.",
    "id": 355
  },
  {
    "domain": "des_data_networks",
    "question": "An operator station sits 140 m from the nearest switch along the available cable route. What is the correct design response?",
    "options": {
      "A": "Add an intermediate switch or fiber, since copper stops at 100 m",
      "B": "Install Cat6a cable, which extends the permitted segment length to about 150 m",
      "C": "Drop the port to 10 Mbit/s, which doubles the distance copper can reach",
      "D": "Add a passive coupler midway to regenerate the signal on the copper run"
    },
    "answer": "A",
    "explanation": "Twisted-pair Ethernet is specified for 100 m per segment at every common speed, including 10 Mbit/s and Cat6a. Beyond that, an active device or fiber is needed. A passive coupler adds loss and does not regenerate a signal.",
    "id": 356
  },
  {
    "domain": "des_data_networks",
    "question": "A control cabinet sits next to 480 V variable frequency drives, and an engineer wants a data link that ignores electrical noise and gives galvanic isolation. Which medium should be specified?",
    "options": {
      "A": "Unshielded Cat5e, since twisted pairs cancel noise from nearby power conductors",
      "B": "Coaxial cable, since its center conductor is fully shielded from drive noise",
      "C": "Fiber optic cable, which is immune to electromagnetic interference",
      "D": "Shielded Cat6 grounded at one end, since this removes induced noise"
    },
    "answer": "C",
    "explanation": "Glass fiber carries light, so it is not affected by electromagnetic interference and has no electrical path between ends. Copper options reduce noise but cannot match it or isolate the equipment.",
    "id": 357
  },
  {
    "domain": "des_data_networks",
    "question": "Two buildings are 4 km apart and need a single link between control networks. Which cable best meets the distance requirement?",
    "options": {
      "A": "Multimode fiber, which is rated for several kilometers at gigabit speeds",
      "B": "Cat6a copper through an intermediate unmanaged hub",
      "C": "Shielded RS-485 twisted pair, which reaches 4 km at 100 Mbit/s",
      "D": "Single-mode fiber, which supports multi-kilometer runs"
    },
    "answer": "D",
    "explanation": "Single-mode fiber has low attenuation and is used for runs of many kilometers. Multimode is typically limited to hundreds of meters at gigabit speeds, and copper Ethernet and RS-485 are far shorter at these speeds.",
    "id": 358
  },
  {
    "domain": "des_data_networks",
    "question": "Twenty PLCs connect to one central switch in a star layout. What is the main consequence if that central switch fails?",
    "options": {
      "A": "All twenty PLCs lose connectivity to each other and to the server",
      "B": "The PLCs wired to the failed port group lose connectivity",
      "C": "The PLCs reroute through each other because star networks self-heal",
      "D": "Traffic continues at lower speed through the backup uplink in the cabinet"
    },
    "answer": "A",
    "explanation": "A star topology has a single point of failure at its hub or switch, so the whole network is lost. It does not self-heal unless a redundant switch or link has been designed in.",
    "id": 359
  },
  {
    "domain": "des_data_networks",
    "question": "Eight managed switches form a ring running RSTP. A forklift cuts one cable between two switches. What happens?",
    "options": {
      "A": "Half of the switches stay isolated until the cable is repaired",
      "B": "Traffic stops until the root switch is restarted by a technician",
      "C": "A broadcast storm forms because the blocked port opens as traffic loops",
      "D": "The blocked port opens and traffic reaches every switch the other way"
    },
    "answer": "D",
    "explanation": "A ring with RSTP keeps one port blocked to prevent loops. When a link breaks, the protocol unblocks that port and reconnects every switch, with a brief interruption. It does not need a restart or cause a loop.",
    "id": 360
  },
  {
    "domain": "des_data_networks",
    "question": "Six PROFINET devices are daisy-chained through their built-in switches. The third device loses power. What is the likely result?",
    "options": {
      "A": "The third device goes offline because the line carries traffic around it",
      "B": "The six devices stay online because the controller reroutes the traffic",
      "C": "Devices four to six go offline since the dead device stops forwarding",
      "D": "Devices four to six slow down but keep running on a shared backup path"
    },
    "answer": "C",
    "explanation": "In a line topology each device's internal switch passes traffic along. When one loses power, the devices behind it are cut off, unlike a ring where traffic can arrive from the other direction.",
    "id": 361
  },
  {
    "domain": "des_data_networks",
    "question": "PLC traffic and security video share one managed switch. The engineer wants separate broadcast domains without buying another switch. What should be configured?",
    "options": {
      "A": "Port mirroring on the uplink ports",
      "B": "IEEE 802.1Q VLANs",
      "C": "Link aggregation across two ports",
      "D": "Spanning tree priorities on every port"
    },
    "answer": "B",
    "explanation": "VLANs divide one physical switch into separate logical networks, each with its own broadcast domain. Mirroring copies traffic for analysis, aggregation bundles links, and spanning tree prevents loops.",
    "id": 362
  },
  {
    "domain": "des_data_networks",
    "question": "A packaging cell needs addresses for 45 devices with room to grow. The network team gives it 192.168.10.0/26. How many usable host addresses does that subnet provide?",
    "options": {
      "A": "64",
      "B": "30",
      "C": "62",
      "D": "126"
    },
    "answer": "C",
    "explanation": "A /26 leaves 6 host bits, giving 64 addresses. The network and broadcast addresses are reserved, leaving 62 usable. The 64 figure forgets the reserved addresses, and 30 and 126 belong to /27 and /25 subnets.",
    "id": 363
  },
  {
    "domain": "des_data_networks",
    "question": "A PLC at 192.168.1.20 with mask 255.255.255.0 must exchange data with an HMI at 192.168.2.30 and no gateway is configured. What is the result?",
    "options": {
      "A": "They communicate normally because both addresses begin with 192.168",
      "B": "They communicate after the switch is set to promiscuous mode",
      "C": "They communicate at reduced speed through the broadcast address",
      "D": "They cannot communicate: different subnets and no router"
    },
    "answer": "D",
    "explanation": "With a /24 mask the third octet identifies the subnet, so the devices are on different networks. Traffic needs a router and a configured gateway. Switch settings or broadcasts do not bridge subnets.",
    "id": 364
  },
  {
    "domain": "des_data_networks",
    "question": "Forty devices each send a 500 byte message every 20 ms across a 100 Mbit/s uplink. About how much of the link does this traffic use?",
    "options": {
      "A": "About 8 Mbit/s, roughly 8 percent of the link",
      "B": "About 1 Mbit/s, roughly 1 percent of the link",
      "C": "About 80 Mbit/s, roughly 80 percent of the link",
      "D": "About 64 Mbit/s, roughly 64 percent of the link"
    },
    "answer": "A",
    "explanation": "Forty times 500 bytes is 20,000 bytes per 20 ms, or 1,000,000 bytes per second. Multiplying by 8 bits gives 8 Mbit/s, about 8 percent of the link. Skipping the bits conversion gives the 1 Mbit/s figure.",
    "id": 365
  },
  {
    "domain": "des_data_networks",
    "question": "A data flow design polls 250 analog values every second, each as a 32-bit REAL. How many payload bytes are moved in each poll cycle?",
    "options": {
      "A": "250 bytes",
      "B": "1,000 bytes",
      "C": "500 bytes",
      "D": "2,000 bytes"
    },
    "answer": "B",
    "explanation": "A 32-bit REAL occupies 4 bytes, so 250 values need 1,000 bytes of payload per cycle, before protocol headers. The smaller figures assume 1 or 2 bytes per value.",
    "id": 366
  },
  {
    "domain": "des_data_networks",
    "question": "A PLC has a 25 ms scan. An input changes just after the input image is read. What is the approximate worst-case time before the output reflects that change?",
    "options": {
      "A": "About 25 ms, since the output updates at the end of one scan",
      "B": "About 50 ms, plus input filter and output module delays",
      "C": "About 12.5 ms, since the change lands halfway through a scan",
      "D": "About 100 ms, since four scans pass before outputs update"
    },
    "answer": "B",
    "explanation": "The change is missed by the current scan, is read at the start of the next one, and the output updates at the end of that scan. That is about two scan times, plus I/O hardware delays.",
    "id": 367
  },
  {
    "domain": "des_data_networks",
    "question": "A SCADA system polls 800 tags over a low-bandwidth radio link. Most values change slowly. Which design reduces traffic the most without losing important changes?",
    "options": {
      "A": "Poll every tag at the fastest rate so no change is missed",
      "B": "Compress each poll response with a longer message header",
      "C": "Send the tags in one large request every few seconds",
      "D": "Report by exception with deadbands to send changes"
    },
    "answer": "D",
    "explanation": "Exception reporting with deadbands sends data only when a value moves beyond a set amount, which suits slow signals on narrow links. Polling everything wastes bandwidth, and bigger requests do not reduce the volume.",
    "id": 368
  },
  {
    "domain": "des_data_networks",
    "question": "A plant replaces an OPC DA server with OPC UA. Which security benefit does OPC UA bring?",
    "options": {
      "A": "Certificate-based authentication with message signing and encryption, no DCOM",
      "B": "Automatic firewall bypass so clients on other networks connect more easily",
      "C": "Fixed user names built into the protocol and shared by every client",
      "D": "Encryption that is applied to the process data on the PLC backplane"
    },
    "answer": "A",
    "explanation": "OPC UA includes secure channels, application certificates and optional signing and encryption, and it does not depend on Windows DCOM, which was a weak point of classic OPC. It does not bypass firewalls.",
    "id": 369
  },
  {
    "domain": "des_data_networks",
    "question": "An OPC UA server is deployed with default settings. Which TCP port will clients normally use to reach it?",
    "options": {
      "A": "TCP 502, the registered Modbus TCP port",
      "B": "TCP 2222, the port used for EtherNet/IP I/O data",
      "C": "TCP 4840, the registered OPC UA port",
      "D": "TCP 8883, the port used for MQTT over TLS"
    },
    "answer": "C",
    "explanation": "OPC UA's registered discovery and binary port is 4840. The other numbers belong to other protocols, so a firewall rule built on them would block the connection.",
    "id": 370
  },
  {
    "domain": "des_data_networks",
    "question": "Edge gateways must send plant data to several cloud consumers, and the consumers should not each poll the gateways. Which protocol suits this pattern?",
    "options": {
      "A": "Modbus RTU, where the master polls each slave in turn",
      "B": "HART multidrop, where devices answer in sequence on one loop",
      "C": "PROFIBUS DP, where a class 1 master cyclically polls its slaves",
      "D": "MQTT, where devices publish topics to a broker and consumers subscribe"
    },
    "answer": "D",
    "explanation": "MQTT is a lightweight publish/subscribe protocol. A broker distributes each topic to every subscriber, so the senders do not manage consumers. The others are polling protocols.",
    "id": 371
  },
  {
    "domain": "des_data_networks",
    "question": "An MQTT sensor reports a reading once a second, and an occasional lost reading is acceptable. Which quality of service has the lowest overhead?",
    "options": {
      "A": "QoS 1, which delivers at least once and can produce duplicates",
      "B": "QoS 0, which delivers at most once with no acknowledgment",
      "C": "QoS 2, which delivers exactly once using a four-step handshake",
      "D": "QoS 1 with a retained flag, which stores each reading in the broker"
    },
    "answer": "B",
    "explanation": "QoS 0 sends the message once without acknowledgment, so it has the least overhead and tolerates occasional loss. QoS 1 and 2 add acknowledgments and handshakes that this use does not need.",
    "id": 372
  },
  {
    "domain": "des_data_networks",
    "question": "A legacy plant network built on hubs shows collisions and unpredictable latency. What is the best improvement?",
    "options": {
      "A": "Add more hubs so traffic is spread over more collision domains",
      "B": "Lower the cable length by using thicker copper conductors",
      "C": "Replace the hubs with switches running full-duplex links",
      "D": "Add a repeater to each segment to boost the signal level"
    },
    "answer": "C",
    "explanation": "Hubs share one collision domain using CSMA/CD. Switches with full-duplex ports give each link its own domain with no collisions, making latency far more predictable.",
    "id": 373
  },
  {
    "domain": "des_data_networks",
    "question": "On a managed switch, EtherNet/IP I/O multicast traffic is flooding ports that have no consumers. Which feature limits it to the ports that need it?",
    "options": {
      "A": "IGMP snooping",
      "B": "Port mirroring",
      "C": "Link aggregation",
      "D": "Spanning tree"
    },
    "answer": "A",
    "explanation": "IGMP snooping lets the switch learn which ports have joined a multicast group and forwards the frames only there. The other features copy, bundle or loop-protect traffic and do not filter multicast.",
    "id": 374
  },
  {
    "domain": "des_data_networks",
    "question": "A machine builder needs 16 synchronized servo axes with cycle times of 250 microseconds and very low jitter on PROFINET. Which communication class is appropriate?",
    "options": {
      "A": "PROFINET RT, which prioritizes frames but shares the cycle with other traffic",
      "B": "PROFINET IRT, which reserves time slots in the cycle",
      "C": "PROFINET over plain TCP/IP, which handles motion data like other traffic",
      "D": "PROFINET over a Wi-Fi bridge, which adds mobility to the axes"
    },
    "answer": "B",
    "explanation": "IRT uses a scheduled, time-slotted cycle and special hardware to give sub-millisecond, low-jitter performance. RT is prioritized but not scheduled, so jitter is higher.",
    "id": 375
  },
  {
    "domain": "des_data_networks",
    "question": "A barcode reader is 80 m from the PLC that reads it, and the engineer proposes RS-232. What is the issue?",
    "options": {
      "A": "RS-232 is rated for roughly 15 m, so RS-422 or RS-485 should be used",
      "B": "RS-232 is rated for roughly 1 km, so the length is acceptable",
      "C": "RS-232 works at that length if the baud rate is raised",
      "D": "RS-232 requires a repeater every 40 m on a serial cable"
    },
    "answer": "A",
    "explanation": "RS-232 is a single-ended point-to-point standard with a typical reach of about 15 m. RS-422 and RS-485 use differential signaling and cover hundreds of meters. Raising the baud rate shortens the reach.",
    "id": 376
  },
  {
    "domain": "des_data_networks",
    "question": "A Modbus RTU network is being addressed. Which range can be assigned to individual slave devices?",
    "options": {
      "A": "0 to 255, with address 255 reserved for broadcast",
      "B": "1 to 127, the same range used by serial USB devices",
      "C": "1 to 247, with address 0 reserved for broadcast",
      "D": "1 to 32, one address per RS-485 unit load"
    },
    "answer": "C",
    "explanation": "Modbus RTU slave addresses run from 1 to 247, and address 0 is the broadcast address that every device accepts. The 32-device figure is a driver loading guideline, not an addressing limit.",
    "id": 377
  },
  {
    "domain": "des_data_networks",
    "question": "A 32-bit floating point setpoint is to be exposed over Modbus. How is it usually mapped?",
    "options": {
      "A": "One 16-bit holding register, with the extra bits stored in a coil",
      "B": "Four coils, each carrying one byte of the number",
      "C": "One input register, because setpoints are static values",
      "D": "Two consecutive 16-bit holding registers, with word order agreed"
    },
    "answer": "D",
    "explanation": "Modbus registers are 16 bits, so a REAL spans two consecutive registers, and the two devices must agree on word order. Coils are single bits, and a writable setpoint needs holding registers.",
    "id": 378
  },
  {
    "domain": "des_data_networks",
    "question": "A manufacturing execution system schedules production orders and tracks work in process. At which ISA-95 level does it belong?",
    "options": {
      "A": "Level 1, basic control and sensing",
      "B": "Level 3, manufacturing operations management",
      "C": "Level 2, supervisory control",
      "D": "Level 4, business planning and logistics"
    },
    "answer": "B",
    "explanation": "ISA-95 places MES and other operations management at Level 3. Level 1 is basic control, Level 2 is supervision, and Level 4 holds enterprise systems such as ERP.",
    "id": 379
  },
  {
    "domain": "des_data_networks",
    "question": "Business users need historian data from the plant. Which design keeps the control network protected while meeting the need?",
    "options": {
      "A": "Open a rule from the business network straight to the control historian",
      "B": "Give business users a VPN account on the control network switch",
      "C": "Place the historian on the business network and the PLCs beside it",
      "D": "Replicate historian data to a server in a DMZ that the business network reads"
    },
    "answer": "D",
    "explanation": "A DMZ replica lets the business network see the data without any direct connection into the control zone. Direct rules, VPN access to control switches or mixed placement all weaken the separation.",
    "id": 380
  },
  {
    "domain": "des_data_networks",
    "question": "A power substation needs a network where a single failure causes zero recovery time by sending each frame over two independent LANs. Which protocol provides this?",
    "options": {
      "A": "RSTP, which reconfigures the ring after a link failure",
      "B": "VRRP, which moves a gateway address to a standby router",
      "C": "PRP, Parallel Redundancy Protocol from IEC 62439-3",
      "D": "LACP, which bundles parallel links into a single logical link"
    },
    "answer": "C",
    "explanation": "PRP duplicates every frame onto two separate networks, so a failure causes no recovery delay. RSTP and VRRP recover after a delay, and LACP only bundles links between two devices.",
    "id": 381
  },
  {
    "domain": "des_data_networks",
    "question": "Instruments in a distant tank farm are hard to cable. Which wireless option is designed for process instrumentation?",
    "options": {
      "A": "WirelessHART, a time-slotted, channel-hopping mesh on 2.4 GHz",
      "B": "Bluetooth, a point-to-point link with a range of several kilometers",
      "C": "Wi-Fi in ad hoc mode, which gives deterministic response for control",
      "D": "RFID, a passive tag system that streams analog values"
    },
    "answer": "A",
    "explanation": "WirelessHART is based on IEEE 802.15.4, uses time-division access with channel hopping and mesh routing, and carries HART data from field devices. The other options lack its determinism or reach.",
    "id": 382
  },
  {
    "domain": "des_data_networks",
    "question": "A closed control loop is being run over a network. Which characteristic is usually more important than raw bandwidth?",
    "options": {
      "A": "The highest possible throughput in megabits per second",
      "B": "Low and predictable latency with limited jitter",
      "C": "The greatest number of devices on a single segment",
      "D": "The longest cable length between switches"
    },
    "answer": "B",
    "explanation": "Control loops depend on updates arriving on time, so latency and jitter matter more than bandwidth. A fast network with variable delay can still destabilize a loop.",
    "id": 383
  },
  {
    "domain": "des_data_networks",
    "question": "A Cat6 UTP cable runs beside 480 V VFD cables and the switch port shows rising CRC errors. What is the best fix?",
    "options": {
      "A": "Enable jumbo frames so fewer frames are exposed to the noise",
      "B": "Raise the port speed to 1 Gbit/s to overcome the interference",
      "C": "Separate it from the power cables, or use shielded cable or fiber",
      "D": "Coil the spare cable length near the drive to filter the noise"
    },
    "answer": "C",
    "explanation": "CRC errors that rise near drives point to induced noise. Physical separation, shielding or fiber address the cause. Jumbo frames and speed changes do not reduce interference, and coiling cable can add coupling.",
    "id": 384
  },
  {
    "domain": "des_data_networks",
    "question": "What does a data flow diagram prepared during system design primarily document?",
    "options": {
      "A": "The cable colors and terminal numbers used for each field device",
      "B": "The alarm priorities that apply to each operator display",
      "C": "The schedule for factory acceptance testing of each subsystem",
      "D": "Data sources, destinations, update rates and protocols used"
    },
    "answer": "D",
    "explanation": "A data flow diagram shows where data originates, where it goes, how much and how often, and over which protocol. That information sizes networks and servers. Wiring, alarms and test plans are separate documents.",
    "id": 385
  },
  {
    "domain": "des_data_networks",
    "question": "A historian will store 10,000 tags sampled every second at 8 bytes per sample. About how much raw data is generated per day before compression?",
    "options": {
      "A": "About 6.9 GB",
      "B": "About 0.69 GB",
      "C": "About 69 GB",
      "D": "About 690 MB"
    },
    "answer": "A",
    "explanation": "Ten thousand tags at 8 bytes is 80,000 bytes per second. Multiplied by 86,400 seconds this is about 6.9 billion bytes per day. Compression and deadbands then reduce what is actually stored.",
    "id": 386
  },
  {
    "domain": "des_data_networks",
    "question": "A Modbus TCP to Modbus RTU gateway has three serial slaves behind it. What does the Unit Identifier in the Modbus TCP header do?",
    "options": {
      "A": "It identifies the TCP port that the gateway uses for the session",
      "B": "It carries the checksum used to validate the Ethernet frame",
      "C": "It defines the register type to be read or written in the slave",
      "D": "It picks the serial slave address behind the gateway"
    },
    "answer": "D",
    "explanation": "The gateway uses the Unit Identifier as the RTU slave address when it forwards a request onto the serial line. It is not a port, a checksum or a function code.",
    "id": 387
  },
  {
    "domain": "des_data_networks",
    "question": "Three HART transmitters are wired in multidrop on one pair. What is true of this arrangement?",
    "options": {
      "A": "Each holds a fixed loop current, so values are read digitally",
      "B": "Each device still reports its measurement as a 4-20 mA signal on the pair",
      "C": "The devices share the 20 mA signal and report their values by averaging",
      "D": "Each device is read faster than in point-to-point mode through HART"
    },
    "answer": "A",
    "explanation": "In multidrop mode each transmitter's current is fixed (typically 4 mA) and the process values are read through digital HART polling. Analog readings are not available, and the update rate is slower.",
    "id": 388
  },
  {
    "domain": "des_data_networks",
    "question": "Two 1 Gbit/s uplinks connect a pair of switches. The team wants them to act as one logical link that survives a single cable failure. Which feature is used?",
    "options": {
      "A": "Port mirroring between both uplinks",
      "B": "VLAN tagging on both uplinks",
      "C": "Link aggregation using LACP",
      "D": "Storm control on both uplinks"
    },
    "answer": "C",
    "explanation": "LACP (IEEE 802.1AX) bundles parallel links into one logical link, adding capacity and keeping traffic flowing if one fails. Mirroring, VLAN tags and storm control do not.",
    "id": 389
  },
  {
    "domain": "des_data_networks",
    "question": "A second cable is added between two switches for redundancy and the network immediately becomes unstable with broadcast storms. Which action addresses the root cause?",
    "options": {
      "A": "Disable the unused ports so the second cable is the primary path",
      "B": "Enable RSTP so that one of the redundant paths is blocked until it is needed",
      "C": "Raise the broadcast limit on both switches to absorb the extra traffic",
      "D": "Change the switches to hubs so that frames are repeated without loops"
    },
    "answer": "B",
    "explanation": "A redundant Layer 2 path creates a loop, and frames circulate without limit. Spanning tree protocols block one path while keeping it ready. Raising limits or using hubs does not remove the loop.",
    "id": 390
  },
  {
    "domain": "des_data_networks",
    "question": "A sequence-of-events recorder needs timestamps from many devices that agree within microseconds. Which time synchronization method fits?",
    "options": {
      "A": "PTP, IEEE 1588 Precision Time Protocol",
      "B": "NTP, which typically agrees to within milliseconds",
      "C": "Manual clock setting at each shift change",
      "D": "Clock updates sent by the SCADA server once per minute"
    },
    "answer": "A",
    "explanation": "PTP can reach sub-microsecond accuracy when supported by hardware, while NTP typically reaches milliseconds. Manual or once-a-minute updates cannot keep devices aligned at that level.",
    "id": 391
  },
  {
    "domain": "des_data_networks",
    "question": "Which addressing practice is recommended for PLCs and other control devices on an industrial network?",
    "options": {
      "A": "Dynamic DHCP leases that change whenever a device restarts",
      "B": "Addresses chosen by each technician when a device is installed",
      "C": "Documented static addresses, or DHCP reservations, from a plant IP plan",
      "D": "Public Internet addresses so vendors can reach each device"
    },
    "answer": "C",
    "explanation": "Control devices should keep stable, recorded addresses so that connections, firewall rules and troubleshooting stay predictable. Changing, ad hoc or public addresses undermine this.",
    "id": 392
  },
  {
    "domain": "des_data_networks",
    "question": "A FOUNDATION Fieldbus H1 segment is reported with three terminators installed. What is the correct arrangement?",
    "options": {
      "A": "Three terminators spaced evenly along the trunk",
      "B": "Two terminators, one at each end of the trunk",
      "C": "One terminator at the power supply end",
      "D": "A terminator fitted inside every field device"
    },
    "answer": "B",
    "explanation": "An H1 segment is terminated at both ends of the trunk. Extra terminators load the signal and reduce its amplitude, and a single terminator leaves reflections at the other end.",
    "id": 393
  },
  {
    "domain": "des_data_networks",
    "question": "A pressure transmitter is ranged 0 to 250 psi and its loop reads 14 mA. What is the pressure?",
    "options": {
      "A": "175.00 psi",
      "B": "218.75 psi",
      "C": "125.00 psi",
      "D": "156.25 psi"
    },
    "answer": "D",
    "explanation": "The span is 16 mA, so the fraction is (14 - 4) / 16 = 0.625, which is 156.25 psi. Dividing 14 by 20 or 16 ignores the 4 mA live zero.",
    "id": 394
  },
  {
    "domain": "des_data_networks",
    "question": "A 24 V loop supply powers a transmitter that needs at least 10.5 V at its terminals. At 20 mA, what is the maximum total loop resistance?",
    "options": {
      "A": "1,200 ohms",
      "B": "525 ohms",
      "C": "3,375 ohms",
      "D": "675 ohms"
    },
    "answer": "D",
    "explanation": "The available voltage drop is 24 - 10.5 = 13.5 V. At 20 mA the maximum resistance is 13.5 / 0.020 = 675 ohms. Using the full 24 V or the 4 mA current gives the wrong figures.",
    "id": 395
  },
  {
    "domain": "des_data_networks",
    "question": "At which OSI layer does a router make forwarding decisions?",
    "options": {
      "A": "Layer 3, the network layer, using IP addresses",
      "B": "Layer 2, the data link layer, using MAC addresses",
      "C": "Layer 4, the transport layer, using port numbers",
      "D": "Layer 1, the physical layer, using signal levels"
    },
    "answer": "A",
    "explanation": "Routers forward packets based on IP addresses at Layer 3. Layer 2 switches use MAC addresses, Layer 4 deals with ports, and Layer 1 repeaters work on signals.",
    "id": 396
  },
  {
    "domain": "des_data_networks",
    "question": "A failed PROFINET IO device is replaced with a new one from stock. How can the controller assign the correct device name without a technician using a tool?",
    "options": {
      "A": "The new device copies its name from the PLC through a Modbus request",
      "B": "The switch stores the old name and gives it to the new MAC address",
      "C": "Topology detection with LLDP lets the controller assign the name",
      "D": "The device downloads its name from the HMI when it first connects"
    },
    "answer": "C",
    "explanation": "With topology information from LLDP, a PROFINET controller can recognize the replacement from its position and name it using DCP. Modbus, switch storage and HMIs are not part of this mechanism.",
    "id": 397
  },
  {
    "domain": "des_data_networks",
    "question": "Which protocol family carries the Common Industrial Protocol (CIP) over standard Ethernet, TCP and UDP?",
    "options": {
      "A": "PROFINET",
      "B": "EtherNet/IP",
      "C": "EtherCAT",
      "D": "Modbus TCP"
    },
    "answer": "B",
    "explanation": "EtherNet/IP encapsulates CIP in TCP and UDP. PROFINET and EtherCAT use their own mechanisms, and Modbus TCP carries Modbus function codes.",
    "id": 398
  },
  {
    "domain": "des_data_networks",
    "question": "A switch with unused ports sits in an unlocked cabinet on the plant floor. Which design practice reduces the risk of unauthorized connections?",
    "options": {
      "A": "Leave the ports on so technicians can plug in laptops quickly",
      "B": "Label the ports by color so unauthorized plugs are easy to spot",
      "C": "Set every port to a different speed to confuse unknown devices",
      "D": "Disable unused ports and apply port security to those in service"
    },
    "answer": "D",
    "explanation": "Disabling unused ports and limiting which MAC addresses are allowed on active ports prevents casual access. Labels and speed settings do not stop a device from connecting.",
    "id": 399
  },
  {
    "domain": "des_data_networks",
    "question": "A utility wants telemetry from remote substations over a slow, noisy link with timestamped events sent when something changes. Which protocol is designed for this?",
    "options": {
      "A": "DNP3, which supports report by exception with time-stamped events",
      "B": "EtherNet/IP, which streams implicit I/O over multicast",
      "C": "PROFINET IRT, which reserves time slots for motion control",
      "D": "HART, which superimposes digital data on analog loops"
    },
    "answer": "A",
    "explanation": "DNP3 was built for SCADA telemetry, with unsolicited reporting, event buffering and time stamps that suit slow and unreliable links. The other protocols target plant-floor or loop-level communication.",
    "id": 400
  },
  {
    "domain": "des_functional_testreq",
    "question": "In which project phase of the CAP lifecycle is the functional description normally written?",
    "options": {
      "A": "Definition, as part of the first stakeholder interviews on user needs",
      "B": "Deployment, once the site acceptance test has been completed on the plant",
      "C": "Operation, after the system has run long enough to show how it behaves",
      "D": "System Design, after the basis of design is approved"
    },
    "answer": "D",
    "explanation": "The functional description translates the approved basis of design into how the system will behave, so it belongs to System Design. Programming and testing follow from it.",
    "id": 401
  },
  {
    "domain": "des_functional_testreq",
    "question": "What is the main purpose of a functional description for an automation system?",
    "options": {
      "A": "To list the price of each component so that the purchase order can be issued",
      "B": "To describe how the system operates: modes, sequences, interlocks and alarms",
      "C": "To record the contact details of each stakeholder who attended design reviews",
      "D": "To show the physical layout of cable trays and conduit in the plant"
    },
    "answer": "B",
    "explanation": "A functional description explains intended system behavior so that programmers and testers share one understanding. Prices, contacts or tray layouts are separate documents.",
    "id": 402
  },
  {
    "domain": "des_functional_testreq",
    "question": "A functional description for a tank level loop states the pump starts at 40 percent and stops at 80 percent. Which testing requirement follows directly from this?",
    "options": {
      "A": "A test that measures the weight of the pump skid on the plant scale",
      "B": "An audit of the vendor invoices for the level transmitter and valves",
      "C": "A simulated fill and drain test of the pump start and stop levels",
      "D": "A review of the paint specification for the tank exterior and supports"
    },
    "answer": "C",
    "explanation": "Every statement in the functional description should map to a test case with an expected result, here the start and stop levels. Weight, paint and invoices are unrelated.",
    "id": 403
  },
  {
    "domain": "des_functional_testreq",
    "question": "What is a requirements traceability matrix used for in testing requirements?",
    "options": {
      "A": "It records the daily weather conditions at the test site",
      "B": "It links each requirement to its design element and its test case",
      "C": "It converts the I/O list into a wiring schedule with cable lengths",
      "D": "It ranks the project team by the number of tests each person has written"
    },
    "answer": "B",
    "explanation": "Traceability shows that each requirement is designed and tested and helps find gaps. It does not rank staff, build wiring schedules, or log weather.",
    "id": 404
  },
  {
    "domain": "des_functional_testreq",
    "question": "Which element belongs in a well written test case?",
    "options": {
      "A": "A general statement that the system works well, signed by the project manager",
      "B": "A list of names of everyone who might attend the test and their phone numbers",
      "C": "Objective, prerequisites, steps, expected results and a pass or fail record",
      "D": "A drawing of the test room with the location of the vending machines"
    },
    "answer": "C",
    "explanation": "A test case must be repeatable and verifiable, so it lists objectives, setup, steps and expected outcomes. Vague approval statements are not tests.",
    "id": 405
  },
  {
    "domain": "des_functional_testreq",
    "question": "A testing requirement says the FAT will be witnessed by the client. What should the test procedure include to support this?",
    "options": {
      "A": "A statement that the client can change the criteria during the test without notice",
      "B": "Blank pages so the witness can write a free-form opinion at the end",
      "C": "Instructions for the vendor to run the test alone and send a summary later",
      "D": "Signature lines for the tester and witness, and clear acceptance criteria"
    },
    "answer": "D",
    "explanation": "Witnessed tests need agreed criteria and a record that someone verified the outcome. Open criteria or unwitnessed runs defeat the point.",
    "id": 406
  },
  {
    "domain": "des_functional_testreq",
    "question": "Which statement best distinguishes a functional requirement from a non-functional requirement for a control system?",
    "options": {
      "A": "A functional requirement states what the system does, and a non-functional one states how well",
      "B": "A functional requirement is written by the vendor, and a non-functional one is written by the client",
      "C": "A functional requirement is optional, and a non-functional requirement is required by contract",
      "D": "A functional requirement applies to hardware, and a non-functional one applies to software"
    },
    "answer": "A",
    "explanation": "Functional requirements describe behavior, while non-functional ones set quality attributes such as response time, reliability or security level. Ownership or optional status do not define them.",
    "id": 407
  },
  {
    "domain": "des_functional_testreq",
    "question": "A functional description for an exothermic reactor states that the feed valve must close if reactor temperature exceeds 120 degrees C. Which document element should record this action so that it can be tested?",
    "options": {
      "A": "A color code in the HMI style guide for the temperature trend display",
      "B": "A line in the training matrix for new operators of the reactor area",
      "C": "A maintenance task in the preventive maintenance schedule for the reactor",
      "D": "A cause and effect entry with the trip setpoint and the resulting valve state"
    },
    "answer": "D",
    "explanation": "Trip actions are documented in cause and effect charts or interlock lists so they can be programmed and tested. HMI colors, maintenance tasks and training records do not define the logic.",
    "id": 408
  },
  {
    "domain": "des_functional_testreq",
    "question": "What does a cause and effect matrix show?",
    "options": {
      "A": "Which operators are responsible for each alarm on a given shift",
      "B": "Which suppliers deliver each instrument in the instrument index",
      "C": "Which input conditions trigger which outputs or actions in the system",
      "D": "Which drawings are revised in a project change request"
    },
    "answer": "C",
    "explanation": "A cause and effect matrix maps initiating events to the resulting outputs and is a key source for test cases. It does not assign staff, suppliers, or revisions.",
    "id": 409
  },
  {
    "domain": "des_functional_testreq",
    "question": "A sequential batch process is described as a series of states: idle, running, holding, held, restarting, complete. Which ISA standard defines such a state model for batch phases?",
    "options": {
      "A": "ISA-95, the enterprise and control integration standard",
      "B": "ISA-88, the batch control standard",
      "C": "ISA-5.1, the instrumentation symbols standard",
      "D": "ISA-18.2, the alarm management standard"
    },
    "answer": "B",
    "explanation": "ISA-88 defines the procedural model and state model for batch phases, including hold and restart. ISA-95 deals with enterprise integration, and the other two concern alarms and symbols.",
    "id": 410
  },
  {
    "domain": "des_functional_testreq",
    "question": "Why should the functional description specify the failure state of each control valve and output?",
    "options": {
      "A": "So design, code and tests agree on the safe state after power loss",
      "B": "So that the valve vendor can print the failure state on the invoice",
      "C": "So that the HMI can show a different color each day of the week",
      "D": "So that the maintenance plan can drop the need for valve inspections"
    },
    "answer": "A",
    "explanation": "Fail open or fail closed positions affect safety and must be consistent across documents and tests. They have no relation to invoices, colors, or inspection needs.",
    "id": 411
  },
  {
    "domain": "des_functional_testreq",
    "question": "What are entry criteria for a formal factory acceptance test?",
    "options": {
      "A": "Conditions that list the vendors allowed to bid for follow-on work",
      "B": "Conditions that decide when the test is closed, such as zero open items at the end",
      "C": "Conditions to meet before testing starts, such as approved procedures",
      "D": "Conditions that set the price of the system if the test is delayed"
    },
    "answer": "C",
    "explanation": "Entry criteria confirm readiness to begin, including approved procedures and a controlled software version. Exit criteria define when testing is complete.",
    "id": 412
  },
  {
    "domain": "des_functional_testreq",
    "question": "Which are examples of exit criteria for a test phase?",
    "options": {
      "A": "Critical tests passed, deviations approved and the punch list agreed",
      "B": "The test script has been formatted in the company template font",
      "C": "The test engineer arrives on time and the room is booked for the day",
      "D": "The project manager approves the lunch order for the test team"
    },
    "answer": "A",
    "explanation": "Exit criteria define the results needed to close a phase, such as passed critical tests and agreed open items. Scheduling and formatting items are not outcomes.",
    "id": 413
  },
  {
    "domain": "des_functional_testreq",
    "question": "A testing requirement specifies that instruments used to verify analog input accuracy have a valid calibration certificate. What is the main reason?",
    "options": {
      "A": "Results are trustworthy when reference equipment is traceable",
      "B": "The certificate removes the need to record measured values during the test",
      "C": "The certificate lowers the cost of the test by shortening the schedule",
      "D": "The certificate is required so the vendor can resell the test equipment"
    },
    "answer": "A",
    "explanation": "Traceable references give confidence in the measured results. The certificate does not remove recording, schedule, or resale needs.",
    "id": 414
  },
  {
    "domain": "des_functional_testreq",
    "question": "An analog input is scaled 4 to 20 mA for 0 to 200 degrees C. During a test, 12 mA is injected. What value should the controller show?",
    "options": {
      "A": "100 degrees C",
      "B": "60 degrees C",
      "C": "150 degrees C",
      "D": "120 degrees C"
    },
    "answer": "A",
    "explanation": "The span of 16 mA covers 200 degrees, so 12 mA is 8 mA above the 4 mA zero, or half span, which is 100 degrees. The other values mis-handle the live zero offset.",
    "id": 415
  },
  {
    "domain": "des_functional_testreq",
    "question": "A 4 to 20 mA input is scaled 0 to 10 bar. The test requirement lists 6.4 bar. What current should be injected?",
    "options": {
      "A": "10.24 mA",
      "B": "12.80 mA",
      "C": "6.40 mA",
      "D": "14.24 mA"
    },
    "answer": "D",
    "explanation": "Six point four bar is 64 percent of span, and 4 mA plus 0.64 times 16 mA gives 14.24 mA. Injecting 6.40 mA ignores the live zero, and the other values apply the wrong fraction.",
    "id": 416
  },
  {
    "domain": "des_functional_testreq",
    "question": "A control loop test requirement says the controller output must go to 100 percent when the operator selects manual and enters the value. Which test type is this?",
    "options": {
      "A": "A mechanical test of the valve actuator spring rate and travel",
      "B": "A performance test of the historian data compression settings",
      "C": "A functional test of manual mode output against the specified behavior",
      "D": "A security test of the user account lockout policy for operators"
    },
    "answer": "C",
    "explanation": "Entering manual output and observing the result checks a specified function. Historian, accounts and actuator mechanics are separate tests.",
    "id": 417
  },
  {
    "domain": "des_functional_testreq",
    "question": "Which description best defines a simulation based test in FAT?",
    "options": {
      "A": "Running the logic on the live plant while the process is operating at full load",
      "B": "Using recorded video of the plant in place of real input signals from the field",
      "C": "Using simulated inputs and process models to test the logic before plant delivery",
      "D": "Reviewing the code on paper without running it on hardware at the factory"
    },
    "answer": "C",
    "explanation": "Simulated I/O and models let teams test logic safely at the factory. Live testing is SAT, and paper review is a separate activity.",
    "id": 418
  },
  {
    "domain": "des_functional_testreq",
    "question": "Which project document normally states the acceptance criteria for FAT and SAT before they are carried out?",
    "options": {
      "A": "The spare parts list prepared for the first year of operation",
      "B": "The training matrix prepared for the operations team",
      "C": "The approved test plan and its test procedures",
      "D": "The invoice schedule agreed with the integrator"
    },
    "answer": "C",
    "explanation": "Acceptance criteria belong in the approved test plan and procedures, which come from the functional design. Training, spares and invoices do not set them.",
    "id": 419
  },
  {
    "domain": "des_functional_testreq",
    "question": "A tester finds that a test step fails because the functional description and the programmed logic disagree. What is the correct handling?",
    "options": {
      "A": "Change the functional description quietly after the test to match the code",
      "B": "Log a deviation, settle it through change control, correct and retest",
      "C": "Mark the step as passed since the logic works the way the programmer meant it",
      "D": "Delete the step from the test procedure so the report shows full completion"
    },
    "answer": "B",
    "explanation": "Mismatches are logged as deviations and resolved through a controlled decision and retest. Hiding or silently editing documents breaks traceability.",
    "id": 420
  },
  {
    "domain": "des_functional_testreq",
    "question": "What is regression testing after a change to a control program?",
    "options": {
      "A": "Repeating selected earlier tests to check existing functions",
      "B": "Removing the changed code to restore the previous software release",
      "C": "Writing new user requirements after the change is complete and approved",
      "D": "Testing the original design from scratch with a different team"
    },
    "answer": "A",
    "explanation": "Regression testing checks that a change did not break existing behavior. It is not a rewrite or a rollback.",
    "id": 421
  },
  {
    "domain": "des_functional_testreq",
    "question": "Why do testing requirements for a safety instrumented system normally call for testing the complete safety function, from sensor to final element?",
    "options": {
      "A": "Final elements are covered by the plant control system, so the safety loop skips them",
      "B": "The complete function is tested to reduce the number of drawings needed",
      "C": "The logic solver is the main part that can fail, so the sensor needs no test",
      "D": "A failure anywhere in the loop can block the safety action"
    },
    "answer": "D",
    "explanation": "IEC 61511 based verification looks at the entire safety instrumented function, including sensor and final element, since each can fail dangerously. Testing the logic solver alone leaves gaps.",
    "id": 422
  },
  {
    "domain": "des_functional_testreq",
    "question": "Which statement about a functional description and the user requirement specification (URS) is correct?",
    "options": {
      "A": "It shows how the design meets each URS need and traces back to the URS",
      "B": "The two documents are written by the same person on the same day and are identical",
      "C": "The functional description replaces the URS so the URS can be withdrawn",
      "D": "The URS describes the code, and the functional description describes the business case"
    },
    "answer": "A",
    "explanation": "The URS states needs, and the functional description shows how the design satisfies them, with traceability between the two. They are not identical or interchangeable.",
    "id": 423
  },
  {
    "domain": "des_functional_testreq",
    "question": "A functional description has a section for operating modes. Which list is most typical for a control loop?",
    "options": {
      "A": "Draft, review and approved, with rules for how documents are signed",
      "B": "Online, offline and archived, with rules for how files are backed up",
      "C": "Day, evening and night, with rules for how staff are scheduled",
      "D": "Manual, automatic and cascade, plus rules for mode transfers"
    },
    "answer": "D",
    "explanation": "Loop operating modes describe who or what sets the controller output, such as manual, automatic and cascade. The other lists describe data, document or staffing states.",
    "id": 424
  },
  {
    "domain": "des_functional_testreq",
    "question": "A startup sequence for a furnace is specified as a series of permissives. What is a permissive?",
    "options": {
      "A": "A condition required before the next step or start is allowed",
      "B": "A report listing the equipment that is permitted to run overnight",
      "C": "A request from an operator to bypass a trip for a short time",
      "D": "A signature authorizing a contractor to enter the control room"
    },
    "answer": "A",
    "explanation": "Permissives are logic conditions required before an action, such as purge complete before ignition. A bypass request or signature is something different.",
    "id": 425
  },
  {
    "domain": "des_functional_testreq",
    "question": "What is the main reason to define alarm priorities in the functional description?",
    "options": {
      "A": "So that the maintenance team can skip the alarm tests in SAT",
      "B": "So alarm design, configuration and tests follow the alarm philosophy",
      "C": "So that the alarm vendor can reduce the license price of the software",
      "D": "So that the historian can record each alarm in a different file format"
    },
    "answer": "B",
    "explanation": "Alarm priorities come from the alarm philosophy such as ISA-18.2 and support testing and operator action. They are not about licenses, file formats, or skipping tests.",
    "id": 426
  },
  {
    "domain": "des_functional_testreq",
    "question": "In a test record, why does each executed step include the actual result and a signature or initials?",
    "options": {
      "A": "To provide objective evidence of what happened and who confirmed it",
      "B": "To allow the vendor to charge for each signature on the form",
      "C": "To help the HMI team select a font for the display",
      "D": "To make the document longer so that it appears more thorough"
    },
    "answer": "A",
    "explanation": "Recorded results and sign off show the outcome of each step and who checked it, which is the evidence acceptance depends on.",
    "id": 427
  },
  {
    "domain": "des_functional_testreq",
    "question": "Which test level checks the interaction between several controllers and the network after each has been tested alone?",
    "options": {
      "A": "Document review",
      "B": "Unit testing",
      "C": "Integration testing",
      "D": "Smoke testing of the HMI"
    },
    "answer": "C",
    "explanation": "Integration testing verifies that tested parts work together across interfaces. Unit tests cover single modules.",
    "id": 428
  },
  {
    "domain": "des_functional_testreq",
    "question": "A functional description says a flow controller output is limited to 5 to 95 percent. Which test best verifies this?",
    "options": {
      "A": "Ask the operator whether the limits seem reasonable for the process",
      "B": "Confirm the valve color matches the piping specification for the unit",
      "C": "Drive the setpoint past the range and confirm the output clamps",
      "D": "Read the controller tag name on the loop drawing to confirm it matches"
    },
    "answer": "C",
    "explanation": "A limit is verified by trying to exceed it and observing the output clamp. Tag names, colors or opinions do not test the function.",
    "id": 429
  },
  {
    "domain": "des_functional_testreq",
    "question": "What does the term interlock mean in a functional description?",
    "options": {
      "A": "A contract term that links the vendor payments to project milestones",
      "B": "Logic that blocks or forces an action to protect equipment or people",
      "C": "A physical lock on the cabinet door that holds the panel closed",
      "D": "A network protocol that links two switches into one logical unit"
    },
    "answer": "B",
    "explanation": "An interlock is logic preventing unsafe or damaging actions, such as not starting a pump with its suction valve closed. It is not a lock, protocol, or contract term.",
    "id": 430
  },
  {
    "domain": "des_functional_testreq",
    "question": "Which regulatory driver most often shapes the testing requirements for an automation system in a pharmaceutical plant?",
    "options": {
      "A": "Municipal rules on the color of exterior signs at the site entrance",
      "B": "Computer system validation, with documented specifications and traceability",
      "C": "Building code rules for ventilation in the plant office wing",
      "D": "Environmental permit conditions for stack emissions near the plant"
    },
    "answer": "B",
    "explanation": "Regulated pharmaceutical systems need validation evidence tying requirements to testing. Office ventilation codes, signage rules and stack emission permits do not shape the test content.",
    "id": 431
  },
  {
    "domain": "des_functional_testreq",
    "question": "What is the benefit of writing testing requirements during the design phase instead of after programming finishes?",
    "options": {
      "A": "The schedule becomes shorter by the length of the test plan",
      "B": "Test needs shape the design, and gaps in requirements show early",
      "C": "The vendor can skip FAT because test cases already exist on paper",
      "D": "The code no longer needs a review before it reaches the plant"
    },
    "answer": "B",
    "explanation": "Early test planning reveals untestable or unclear requirements while changes are cheap. It does not remove reviews, guarantee schedule savings, or replace FAT.",
    "id": 432
  },
  {
    "domain": "des_functional_testreq",
    "question": "A network of 60 field devices will be polled by a PLC over a serial bus. The functional requirement is a 1 second update. If each poll takes 25 ms, can the requirement be met?",
    "options": {
      "A": "No, because 60 polls at 25 ms need 1.5 seconds per full cycle",
      "B": "Yes, because the polls can overlap on a single serial bus",
      "C": "No, because 60 polls at 25 ms need 15 seconds per full cycle",
      "D": "Yes, because 25 ms is far less than one second for each device"
    },
    "answer": "A",
    "explanation": "Sixty times 25 ms equals 1,500 ms, more than the one second requirement, so the design or the number of devices per bus must change. The test requirement should capture this scan time.",
    "id": 433
  },
  {
    "domain": "des_functional_testreq",
    "question": "What is a typical content of a control narrative for a heat exchanger temperature loop?",
    "options": {
      "A": "A summary of the vendor's financial reports for the last year",
      "B": "Measured variable, control mode, setpoint source, output action and alarms",
      "C": "A calendar of the plant's annual shutdown activities",
      "D": "The preferred snack list for night shift operators in the control room"
    },
    "answer": "B",
    "explanation": "A control narrative states how each loop measures, controls, alarms and protects. Other topics belong to different documents.",
    "id": 434
  },
  {
    "domain": "des_functional_testreq",
    "question": "A tester must verify that the system recovers correctly after a power failure. Which testing requirement is most suitable?",
    "options": {
      "A": "A visual check that the power cord is plugged in at the outlet",
      "B": "A test of the HMI screen saver timeout and the display brightness",
      "C": "A review of the electricity invoice from the utility for the month",
      "D": "A power loss and restoration test checking output states and retained values"
    },
    "answer": "D",
    "explanation": "A power cycle test shows how the system returns to a known safe state, including retained data and outputs. Cords, invoices and screen savers do not.",
    "id": 435
  },
  {
    "domain": "des_functional_testreq",
    "question": "The testing requirements specify FAT test data sheets. What should the data sheet for a loop test record?",
    "options": {
      "A": "Tag, applied input, expected output, actual output, tolerance and result",
      "B": "Tag, operator name, shift time, weather conditions and test location",
      "C": "Tag, paint color, cabinet weight, shipping pallet size and crate number",
      "D": "Tag, supplier name, invoice number, delivery date and purchase order"
    },
    "answer": "A",
    "explanation": "Loop data sheets capture the applied input and the observed response against tolerance so accuracy can be judged. Commercial or logistic data does not show performance.",
    "id": 436
  },
  {
    "domain": "des_functional_testreq",
    "question": "A cause and effect chart shows that high high level in a separator closes the inlet valve and trips the feed pump. The test requirement should verify what?",
    "options": {
      "A": "That the feed pump keeps running when the cause is simulated at the separator",
      "B": "That the cause appears in the printed chart with a bold border and label",
      "C": "That each effect occurs when the cause is simulated and nothing else triggers",
      "D": "That the inlet valve opens when the cause is simulated at the separator"
    },
    "answer": "C",
    "explanation": "Testing confirms the specified effects happen and no unintended ones occur. Keeping the pump running or opening the valve contradicts the chart.",
    "id": 437
  },
  {
    "domain": "des_functional_testreq",
    "question": "What is the role of an acceptance criterion in a test step?",
    "options": {
      "A": "It names the team member who will perform the step",
      "B": "It defines the result needed for a pass",
      "C": "It describes the budget allowed for the step",
      "D": "It records the date on which the step was written"
    },
    "answer": "B",
    "explanation": "A criterion gives an objective pass standard so different testers reach the same verdict. Budget, staffing and dates do not.",
    "id": 438
  },
  {
    "domain": "des_functional_testreq",
    "question": "A functional description is reviewed by operations, process engineering and controls. What does this review mainly achieve?",
    "options": {
      "A": "Groups confirm the description matches the intended process behavior",
      "B": "It changes the project phase from Design to Deployment",
      "C": "It transfers responsibility for the code from the integrator to the operator",
      "D": "It replaces the need for a factory acceptance test"
    },
    "answer": "A",
    "explanation": "A cross functional review catches misunderstandings early, when changes are inexpensive. It does not shift code ownership, replace FAT, or change the phase.",
    "id": 439
  },
  {
    "domain": "des_functional_testreq",
    "question": "When writing testing requirements, which approach best deals with a requirement that cannot be tested on the factory floor, such as a real process disturbance?",
    "options": {
      "A": "Mark it as passed at FAT based on the vendor's confidence in the design",
      "B": "Delay the entire project until the factory can reproduce the disturbance",
      "C": "Drop the requirement from the functional description since it is untestable at the factory",
      "D": "Plan to verify it at SAT and state this in the test plan with criteria"
    },
    "answer": "D",
    "explanation": "Some behavior only appears with real equipment, so the plan assigns it to SAT with defined criteria. Dropping or presuming a pass leaves the risk untested.",
    "id": 440
  },
  {
    "domain": "des_functional_testreq",
    "question": "Which document set best supports consistent testing between the integrator at the factory and the owner at site?",
    "options": {
      "A": "A verbal agreement made at the kickoff meeting without a written record",
      "B": "A single summary page listing the test dates but no steps",
      "C": "A shared test plan with FAT and SAT procedures that reuse test cases",
      "D": "Two separate plans written by different teams with no common cases"
    },
    "answer": "C",
    "explanation": "Reusing test cases across FAT and SAT gives comparable results and clear traceability. Verbal agreements and date lists give none.",
    "id": 441
  },
  {
    "domain": "des_functional_testreq",
    "question": "A tester measures a scan time of 40 ms for a program, and the requirement states a maximum of 50 ms. What is the proper conclusion, assuming the test conditions match the specification?",
    "options": {
      "A": "The requirement is met if the scan time equals exactly 50 ms",
      "B": "The requirement is not met because 40 is below the 50 ms target",
      "C": "The test is invalid because scan time cannot be measured",
      "D": "The requirement is met, with a margin of 10 ms"
    },
    "answer": "D",
    "explanation": "A maximum is a ceiling, and 40 ms is under 50 ms with 10 ms to spare. Being below the limit is a pass, not a failure.",
    "id": 442
  },
  {
    "domain": "des_functional_testreq",
    "question": "A requirement says the system will reach 99.9 percent availability. Which testing requirement best addresses this?",
    "options": {
      "A": "A review of the label font used on the panel nameplates and tags",
      "B": "A comparison of the project schedule against the approved budget",
      "C": "A one time check that the lamps on the panel light up when pressed",
      "D": "Reliability analysis and redundancy failover tests for component failures"
    },
    "answer": "D",
    "explanation": "High availability depends on redundancy and recovery, so analysis plus failover testing supports it. Labels, lamp tests or budgets do not.",
    "id": 443
  },
  {
    "domain": "des_functional_testreq",
    "question": "Which element is most useful in a functional description for a sequence, as opposed to a continuous loop?",
    "options": {
      "A": "A list of the network IP addresses of the operator stations",
      "B": "A step table or flowchart with actions, transition conditions and timeouts",
      "C": "A trend chart of the last month of temperature readings for the unit",
      "D": "A spreadsheet of the instrument purchase prices and quotes"
    },
    "answer": "B",
    "explanation": "Sequences are clearest as steps with transitions and time limits, which is also what testers need to cover. Trends, prices, and IP lists do not describe sequence logic.",
    "id": 444
  },
  {
    "domain": "des_functional_testreq",
    "question": "Why is it important to freeze the software version before starting a formal FAT?",
    "options": {
      "A": "So the programmers can stop documenting their work for the rest of the project",
      "B": "So the test can be repeated by a different vendor on a different system",
      "C": "So the HMI can be edited freely without a record during the test",
      "D": "So results apply to a known version and later changes are retested"
    },
    "answer": "D",
    "explanation": "A frozen version makes the test evidence meaningful, and changes afterward are controlled. It does not stop documentation or allow undocumented edits.",
    "id": 445
  },
  {
    "domain": "des_detailed_docs",
    "question": "On a P&ID, an instrument is tagged FIC-101. According to ISA-5.1 lettering, what does the tag tell the reader?",
    "options": {
      "A": "A flow indicating converter",
      "B": "A flow indicating controller",
      "C": "A force instrument with a control relay",
      "D": "A final indicating contact"
    },
    "answer": "B",
    "explanation": "In ISA-5.1 the first letter F is the measured variable flow, and the succeeding letters I and C stand for indicating and controlling. FIC is therefore a flow indicating controller.",
    "id": 446
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which tag identifies a high level alarm switch according to ISA-5.1 letter conventions?",
    "options": {
      "A": "LAL-210",
      "B": "PSH-210",
      "C": "TAH-210",
      "D": "LSH-210"
    },
    "answer": "D",
    "explanation": "L is level, S is switch and H is high, so LSH is a level switch high. LAL would be a level alarm low, and the letters P and T refer to pressure and temperature.",
    "id": 447
  },
  {
    "domain": "des_detailed_docs",
    "question": "What is the main purpose of an instrument loop diagram, as described in ISA-5.4?",
    "options": {
      "A": "To show the process equipment, piping and flows for the unit area",
      "B": "To list the instruments of the plant sorted by tag number",
      "C": "To describe the control strategy for the loop in plain words",
      "D": "To show the devices, wires and terminals that make up one loop"
    },
    "answer": "D",
    "explanation": "A loop diagram follows a single loop from field device through junction boxes and marshalling to the controller, with wire and terminal identification. It is used for installation, loop checks and troubleshooting.",
    "id": 448
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which document shows process equipment, piping, major valves and the instrument connections but not the terminal-level wiring?",
    "options": {
      "A": "The instrument loop diagram",
      "B": "The panel wiring schedule",
      "C": "The cable block diagram for the network",
      "D": "The piping and instrumentation diagram (P&ID)"
    },
    "answer": "D",
    "explanation": "A P&ID presents the process and how instruments relate to it, while terminal and wire details are left to loop diagrams and wiring drawings.",
    "id": 449
  },
  {
    "domain": "des_detailed_docs",
    "question": "A 4-20 mA signal flows through a 250 ohm precision resistor at the input card. What voltage does the card read at 12 mA?",
    "options": {
      "A": "3.0 V",
      "B": "1.0 V",
      "C": "2.4 V",
      "D": "5.0 V"
    },
    "answer": "A",
    "explanation": "By Ohm law, 0.012 A x 250 ohm equals 3.0 V. The range 1 to 5 V corresponds to 4 to 20 mA, and 12 mA sits at the midpoint of that span.",
    "id": 450
  },
  {
    "domain": "des_detailed_docs",
    "question": "A 24 VDC loop supply feeds a transmitter that needs at least 10.5 V at its terminals. The loop current can reach 20 mA. What is the maximum total external loop resistance?",
    "options": {
      "A": "675 ohm",
      "B": "525 ohm",
      "C": "1,200 ohm",
      "D": "1,050 ohm"
    },
    "answer": "A",
    "explanation": "The usable voltage is 24 minus 10.5, or 13.5 V. At 20 mA the maximum resistance is 13.5 divided by 0.02, which is 675 ohm.",
    "id": 451
  },
  {
    "domain": "des_detailed_docs",
    "question": "A 4 to 20 mA loop has a 24 V supply and a transmitter that needs 10.5 V, so the maximum loop resistance at 20 mA is 675 ohm. A 250 ohm input resistor is used. About how much cable resistance, at most, can the design allow?",
    "options": {
      "A": "250 ohm",
      "B": "675 ohm",
      "C": "425 ohm",
      "D": "925 ohm"
    },
    "answer": "C",
    "explanation": "The total allowed is 675 ohm. After the 250 ohm input resistor, 425 ohm remains for the wiring and any barriers.",
    "id": 452
  },
  {
    "domain": "des_detailed_docs",
    "question": "A designer sizes conduit for four control conductors using the standard National Electrical Code fill rule for more than two conductors. What maximum fill percentage applies?",
    "options": {
      "A": "31 percent",
      "B": "40 percent",
      "C": "53 percent",
      "D": "60 percent"
    },
    "answer": "B",
    "explanation": "NEC Chapter 9 Table 1 limits conduit fill to 40 percent for more than two conductors, 31 percent for two and 53 percent for one.",
    "id": 453
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which feature best identifies intrinsically safe wiring in a field junction box where wiring is color-coded?",
    "options": {
      "A": "Red insulation, run together with the nearby power circuits in the tray",
      "B": "Bare copper conductor, bonded to the enclosure at several points",
      "C": "Light blue color, kept apart from non-intrinsically safe circuits",
      "D": "Yellow striped insulation, run in the same duct as motor leads"
    },
    "answer": "C",
    "explanation": "The NEC calls for intrinsically safe wiring to be identified, commonly by light blue color, and kept separated from other circuits so energy cannot reach the hazardous area.",
    "id": 454
  },
  {
    "domain": "des_detailed_docs",
    "question": "On a shielded twisted-pair analog signal cable, where is the shield normally grounded to reduce ground loops?",
    "options": {
      "A": "At both ends of each cable to give the noise a second path",
      "B": "At no point along the run so that the shield floats free",
      "C": "At the middle junction box to split the noise current",
      "D": "At one end only, usually the control system end"
    },
    "answer": "D",
    "explanation": "Single-point shield grounding prevents circulating current between different ground potentials while still giving noise protection. The signal reference and shield plan is shown on the drawings.",
    "id": 455
  },
  {
    "domain": "des_detailed_docs",
    "question": "A cable tray carries 480 V motor power. Where should 4-20 mA signal cables be routed relative to it?",
    "options": {
      "A": "In a separate tray or behind a barrier, crossing power at right angles",
      "B": "In the same tray as the power cable, held down with plastic cable ties",
      "C": "Directly on the power cable so the tray can carry the combined weight",
      "D": "Bundled with the power cable in a shared conduit to save space"
    },
    "answer": "A",
    "explanation": "Separation and 90 degree crossings limit induced noise from power circuits. The design drawings and cable schedule record the segregation classes.",
    "id": 456
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which information appears in a cable schedule?",
    "options": {
      "A": "Controller scan times, task priorities and memory use by program area",
      "B": "Process fluid properties, flow limits and design pressure ratings",
      "C": "Alarm priorities, setpoints and operator response times by area",
      "D": "Cable tag, from and to locations, type, conductor count and length"
    },
    "answer": "D",
    "explanation": "A cable schedule is the register of each cable and its route and construction. Installation crews and procurement use it to pull and order cable.",
    "id": 457
  },
  {
    "domain": "des_detailed_docs",
    "question": "A designer needs the list of every field signal with its tag, type, range and location to size controller cards and cabinets. Which document should be used?",
    "options": {
      "A": "The loop diagram for one loop",
      "B": "The I/O list",
      "C": "The functional safety manual",
      "D": "The vendor warranty record"
    },
    "answer": "B",
    "explanation": "The I/O list is the complete point register. It drives card counts, spare allocation, cabinet sizing and the checking of signals during acceptance tests.",
    "id": 458
  },
  {
    "domain": "des_detailed_docs",
    "question": "A cabinet design contains devices that dissipate a total of 600 W. About how many BTU per hour must the cooling system remove from this heat load? (1 W equals 3.41 BTU/h)",
    "options": {
      "A": "About 176 BTU/h",
      "B": "About 600 BTU/h",
      "C": "About 3,410 BTU/h",
      "D": "About 2,046 BTU/h"
    },
    "answer": "D",
    "explanation": "Multiplying 600 W by 3.41 gives about 2,046 BTU/h. Cabinet heat loads are used to size fans, air conditioners and enclosure surface area.",
    "id": 459
  },
  {
    "domain": "des_detailed_docs",
    "question": "A panel has a 24 VDC load of 12 A, and the project standard requires 25 percent spare capacity on power supplies. What is the minimum supply rating?",
    "options": {
      "A": "12 A",
      "B": "13 A",
      "C": "15 A",
      "D": "24 A"
    },
    "answer": "C",
    "explanation": "12 A x 1.25 equals 15 A, so the next standard size at or above that value is selected. Sizing to the bare load leaves no margin.",
    "id": 460
  },
  {
    "domain": "des_detailed_docs",
    "question": "An enclosure will be placed outdoors in a washdown area with salt spray. Which NEMA type is the best match?",
    "options": {
      "A": "NEMA 1",
      "B": "NEMA 12",
      "C": "NEMA 4X",
      "D": "NEMA 3R without gasket seals"
    },
    "answer": "C",
    "explanation": "NEMA 4X is watertight, hose-resistant and corrosion resistant. NEMA 12 is for indoor dust and dripping, and NEMA 1 gives only basic indoor protection.",
    "id": 461
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which drawing shows how a pressure transmitter is physically connected to the process, including root valve, impulse tubing and manifold?",
    "options": {
      "A": "The instrument hook-up (installation detail) drawing",
      "B": "The network topology drawing for the control system area",
      "C": "The control narrative that describes the process area",
      "D": "The alarm list showing the priority of each alarm"
    },
    "answer": "A",
    "explanation": "Hook-up drawings describe the mechanical connection of an instrument to the process line, including fittings and materials, so installers build it consistently.",
    "id": 462
  },
  {
    "domain": "des_detailed_docs",
    "question": "A design package carries the status 'Issued for Construction'. What does this status tell the project team?",
    "options": {
      "A": "The drawing is a draft awaiting comments",
      "B": "The drawing shows the final installed condition",
      "C": "The drawing is approved for installation work to proceed",
      "D": "The drawing has been cancelled"
    },
    "answer": "C",
    "explanation": "Issued for Construction (IFC) is released for field use. Earlier statuses such as Issued for Review are used for comment, and as-built is set after installation.",
    "id": 463
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which drawing status is applied after construction to show what was actually installed?",
    "options": {
      "A": "As-built",
      "B": "Issued for review",
      "C": "Issued for bid",
      "D": "Preliminary"
    },
    "answer": "A",
    "explanation": "As-built drawings are marked up after field changes so they match reality. They are a key part of the handover package.",
    "id": 464
  },
  {
    "domain": "des_detailed_docs",
    "question": "A thermocouple extension cable is being specified. Which rule applies to the cable and its polarity?",
    "options": {
      "A": "Use extension grade matched to the thermocouple type, and keep polarity (red negative)",
      "B": "Use ordinary copper instrument cable in a gauge that suits the length of the field run",
      "C": "Use shielded wire of a different thermocouple type, since shielding removes the error",
      "D": "Swap the polarity at the connection head so that the voltage errors cancel out"
    },
    "answer": "A",
    "explanation": "Extension wires are matched to the thermocouple type so they do not add error voltage. In the ANSI color convention the red lead is the negative one.",
    "id": 465
  },
  {
    "domain": "des_detailed_docs",
    "question": "Why is a 3-wire connection often specified for an RTD in a long cable run?",
    "options": {
      "A": "It increases the RTD sensor resistance at low temperature",
      "B": "It lets the transmitter compensate for lead wire resistance",
      "C": "It converts the RTD into a thermocouple",
      "D": "It removes the need for shielding"
    },
    "answer": "B",
    "explanation": "A third wire gives the measuring circuit a way to measure and subtract lead resistance, assuming the leads are matched. A 4-wire connection compensates even more closely.",
    "id": 466
  },
  {
    "domain": "des_detailed_docs",
    "question": "A 1,000 ft run of two-wire loop cable uses 18 AWG copper at about 6.4 ohm per 1,000 ft per conductor. What is the approximate loop resistance of the cable?",
    "options": {
      "A": "About 12.8 ohm",
      "B": "About 6.4 ohm",
      "C": "About 3.2 ohm",
      "D": "About 128 ohm"
    },
    "answer": "A",
    "explanation": "Current travels out and back, so the length is 2,000 ft of conductor: 2 x 6.4 gives about 12.8 ohm.",
    "id": 467
  },
  {
    "domain": "des_detailed_docs",
    "question": "An intrinsically safe loop uses a barrier with Voc of 28 V, Isc of 93 mA and Ca of 0.083 microfarad. Which field device entity parameter set is acceptable?",
    "options": {
      "A": "Vmax 24 V, Imax 100 mA, Ci 0.01 microfarad, total capacitance within Ca",
      "B": "Vmax 30 V, Imax 100 mA, Ci 0.01 microfarad, total capacitance within Ca",
      "C": "Vmax 30 V, Imax 80 mA, Ci 0.01 microfarad, total capacitance within Ca",
      "D": "Vmax 30 V, Imax 100 mA, Ci 0.09 microfarad, total capacitance within Ca"
    },
    "answer": "B",
    "explanation": "The device Vmax and Imax must be at or above the barrier Voc and Isc, and device plus cable capacitance must stay below Ca. The other sets fail on voltage, current or capacitance.",
    "id": 468
  },
  {
    "domain": "des_detailed_docs",
    "question": "A single-mode fiber link is 2 km long with 0.4 dB per km attenuation, two connector pairs at 0.5 dB each and two splices at 0.1 dB each. What is the link loss budget needed?",
    "options": {
      "A": "0.8 dB",
      "B": "1.8 dB",
      "C": "2.0 dB",
      "D": "2.4 dB"
    },
    "answer": "C",
    "explanation": "Fiber loss is 0.8 dB, connectors add 1.0 dB and splices add 0.2 dB, for a total of 2.0 dB. The link must be compared with the transceiver power budget.",
    "id": 469
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which drawing or document records IP addresses, VLAN assignments and switch port connections for the control network?",
    "options": {
      "A": "The network architecture and addressing plan",
      "B": "The instrument hook-up detail for the field devices",
      "C": "The P&ID legend sheet with the symbols used",
      "D": "The valve data sheet for the final control elements"
    },
    "answer": "A",
    "explanation": "This plan documents the logical and physical layout of the control network so installers, operators and security staff work from the same design.",
    "id": 470
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which ISA standard covers binary logic diagrams for process operations, used to draw interlock and sequence logic on design drawings?",
    "options": {
      "A": "ISA-5.2",
      "B": "ISA-5.4",
      "C": "ISA-5.5",
      "D": "ISA-18.2"
    },
    "answer": "A",
    "explanation": "ISA-5.2 sets symbols for binary logic diagrams. ISA-5.4 covers loop diagrams, ISA-5.5 covers process display symbols and ISA-18.2 deals with alarm management.",
    "id": 471
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which size is a standard ANSI D drawing sheet?",
    "options": {
      "A": "8.5 x 11 inches",
      "B": "17 x 22 inches",
      "C": "22 x 34 inches",
      "D": "34 x 44 inches"
    },
    "answer": "C",
    "explanation": "ANSI sheets run A 8.5 x 11, B 11 x 17, C 17 x 22, D 22 x 34 and E 34 x 44 inches. Project drawing standards define which size is used.",
    "id": 472
  },
  {
    "domain": "des_detailed_docs",
    "question": "A control valve is specified as air-to-open with a spring that closes it on air failure. How should this be shown for the design documentation?",
    "options": {
      "A": "As fail open (FO) on the P&ID",
      "B": "As fail last position, left blank on the data sheet",
      "C": "As fail closed (FC) on the P&ID and data sheet",
      "D": "As normally open with no fail note"
    },
    "answer": "C",
    "explanation": "An air-to-open valve with a closing spring moves to closed on loss of air. The fail position is a safety-relevant detail that appears on the P&ID and in the data sheet.",
    "id": 473
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which document lists, for each safety instrumented function, the inputs, outputs and the required safe action, as required before detailed design?",
    "options": {
      "A": "The safety requirements specification (SRS)",
      "B": "The vendor catalog for the safety system hardware",
      "C": "The as-built loop folder for the finished plant",
      "D": "The training attendance record for the operators"
    },
    "answer": "A",
    "explanation": "IEC 61511 requires an SRS defining each safety function, its performance and its safe state. Detailed design of the safety system follows from it.",
    "id": 474
  },
  {
    "domain": "des_detailed_docs",
    "question": "A cause-and-effect matrix for a process unit has a row for each initiating event. What does a mark at the crossing with a column indicate?",
    "options": {
      "A": "That the two devices share the same cable and terminal strip",
      "B": "That the initiating event drives the action in that column",
      "C": "That the action has been tested",
      "D": "That the action is not required"
    },
    "answer": "B",
    "explanation": "A cause-and-effect matrix maps initiating causes to the effects they trigger, and it becomes a basis for logic programming and testing.",
    "id": 475
  },
  {
    "domain": "des_detailed_docs",
    "question": "A project needs to prepare operations and maintenance manuals for turnover. When should the planning for them start?",
    "options": {
      "A": "During design, by listing manuals and vendor submittals in the register",
      "B": "After startup is complete, when the operators have found what is missing",
      "C": "After the first maintenance failure shows which manuals are needed",
      "D": "When the warranty period ends and the vendor sends the final documents"
    },
    "answer": "A",
    "explanation": "Planning early lets the team ask suppliers for manuals, set formats and collect content as equipment is bought, instead of rushing at turnover.",
    "id": 476
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which item belongs in the spare parts list prepared during detailed design?",
    "options": {
      "A": "The names and phone numbers of the vendor sales representatives involved",
      "B": "Commissioning and operating spares, with part numbers and quantities",
      "C": "The full vendor catalog pages for the product lines supplied",
      "D": "The purchase prices and payment terms for the main equipment"
    },
    "answer": "B",
    "explanation": "A spare parts list supports startup and early operation, and it feeds the plant's maintenance and inventory system after turnover.",
    "id": 477
  },
  {
    "domain": "des_detailed_docs",
    "question": "A multicore cable has 12 pairs, and 9 are allocated to signals. The project standard asks for at least 20 percent spare pairs. Does the cable comply?",
    "options": {
      "A": "No, the spare share is 15 percent of the cable",
      "B": "No, the spare share is 12 percent",
      "C": "Yes, 3 spare pairs are 25 percent of the cable",
      "D": "No, the spare share is 8 percent"
    },
    "answer": "C",
    "explanation": "Three unused pairs out of 12 equals 25 percent, which meets the 20 percent target. The other percentages come from dividing by the wrong count.",
    "id": 478
  },
  {
    "domain": "des_detailed_docs",
    "question": "A designer places analog transmitters on a segment of Foundation Fieldbus H1 and needs the drawing set to show device addresses and the terminator locations. Which document type carries this?",
    "options": {
      "A": "A hazardous area classification plan",
      "B": "A heat balance diagram",
      "C": "A purchase requisition",
      "D": "A fieldbus segment drawing"
    },
    "answer": "D",
    "explanation": "Fieldbus segment drawings show the trunk, spurs, couplers, terminators and device addresses so installers and technicians can check the topology.",
    "id": 479
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which drawing is used to plan where each device is mounted on the door and the backplate of a control panel?",
    "options": {
      "A": "The loop diagram for the instruments inside the panel",
      "B": "The process flow diagram for the unit area",
      "C": "The SIS validation plan for the safety functions",
      "D": "The panel layout (general arrangement) drawing"
    },
    "answer": "D",
    "explanation": "Layout drawings show the scaled position of every device, with clearances and heat considerations, so the shop can build the panel and the inspection can compare it.",
    "id": 480
  },
  {
    "domain": "des_detailed_docs",
    "question": "What is the purpose of terminal and wire numbering rules stated in the project standards?",
    "options": {
      "A": "To reduce the amount of copper that is purchased for the job",
      "B": "To set the scan time of the controller that reads the wires",
      "C": "To let each wire be traced between drawings and the field",
      "D": "To define the alarm priority of each signal on the drawings"
    },
    "answer": "C",
    "explanation": "A consistent scheme means a wire number on a drawing matches the label on the cable, simplifying construction, loop checks and later fault finding.",
    "id": 481
  },
  {
    "domain": "des_detailed_docs",
    "question": "A drawing revision block shows revision C dated last month, but the field copy is revision B. What risk does this create?",
    "options": {
      "A": "The drawing will print in the wrong color scheme",
      "B": "The plant will be classified as a hazardous area",
      "C": "The controller will lose its program",
      "D": "Installation or testing may follow outdated information"
    },
    "answer": "D",
    "explanation": "Document control keeps all users on the current revision. Work done to a superseded drawing leads to rework and errors.",
    "id": 482
  },
  {
    "domain": "des_detailed_docs",
    "question": "Hazardous area drawings show a pump area as Class I, Division 2 under the NEC. What does this classification mean for the area?",
    "options": {
      "A": "Ignitable gas is present in normal operation or during frequent repairs",
      "B": "Combustible dust forms layers on the equipment during normal operation",
      "C": "The area is free of fire risk once the equipment is rated for it",
      "D": "Ignitable gas is not normally present but may appear if something fails"
    },
    "answer": "D",
    "explanation": "Division 2 areas are those where hazardous concentrations are handled in closed systems or are prevented by ventilation, and arise only under abnormal conditions. Division 1 is where they exist normally.",
    "id": 483
  },
  {
    "domain": "des_detailed_docs",
    "question": "A designer lists the documents for the detailed design phase. Which item belongs to this phase and not to the Definition phase?",
    "options": {
      "A": "The user requirements specification document",
      "B": "Loop diagrams and instrument installation details",
      "C": "The preliminary cost estimate",
      "D": "The conceptual summary"
    },
    "answer": "B",
    "explanation": "Detailed design produces loop diagrams, wiring, panel layouts and installation details. Requirements, estimates and the basis of design come from earlier phases.",
    "id": 484
  },
  {
    "domain": "des_detailed_docs",
    "question": "A reviewer finds that the same instrument tag appears on two different loop diagrams. What should the design team do?",
    "options": {
      "A": "Keep both because the two tags look similar to each other",
      "B": "Correct the tag so each device has one unique identifier",
      "C": "Delete both drawings and ask the contractor to redraw them",
      "D": "Add a note to the drawing and issue it for construction"
    },
    "answer": "B",
    "explanation": "Tags must be unique so that data sheets, I/O lists, loops and maintenance records point to one device. Duplicates cause purchasing and commissioning errors.",
    "id": 485
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which drawing is the most useful reference for the technician who must check a junction box terminal strip during a loop check?",
    "options": {
      "A": "The process flow diagram",
      "B": "The loop diagram with terminal numbers",
      "C": "The functional specification text",
      "D": "The training plan"
    },
    "answer": "B",
    "explanation": "Loop diagrams show terminal numbers and wire IDs from the field device to the system input, which is exactly what a loop check follows.",
    "id": 486
  },
  {
    "domain": "des_detailed_docs",
    "question": "A hazardous area drawing is missing from the design package, but the instrument list shows certified devices. What is the best action?",
    "options": {
      "A": "Assume the devices are suitable for the area because certificates exist",
      "B": "Obtain the classification drawing and check device ratings against it",
      "C": "Install the devices in the safe area until the plans arrive",
      "D": "Ask the contractor to choose ratings during the installation"
    },
    "answer": "B",
    "explanation": "Equipment selection and wiring methods depend on the classified area boundaries. Without that drawing nobody can confirm the ratings are right.",
    "id": 487
  },
  {
    "domain": "des_detailed_docs",
    "question": "A document register for a control project lists each deliverable with a number, title, owner and status. What is its main benefit?",
    "options": {
      "A": "It sets the scan rate of the controllers listed on the register",
      "B": "It replaces the need for drawings and data sheets in the project team",
      "C": "It shows what is required, who owns it and whether it is complete",
      "D": "It stores the process data collected by the historian each day"
    },
    "answer": "C",
    "explanation": "A document register supports planning and tracking, and it helps ensure no deliverable is missed before turnover.",
    "id": 488
  },
  {
    "domain": "des_detailed_docs",
    "question": "An engineer plans the documentation for the control system software. Which item should the plan include?",
    "options": {
      "A": "Functional design specifications, I/O assignments and standards",
      "B": "The list of user passwords and the keys for the control room door",
      "C": "The HMI screen colors and fonts chosen by the operators",
      "D": "The vendor invoice and the payment record for the software"
    },
    "answer": "A",
    "explanation": "Software documentation should describe how the system behaves and is built, so it can be tested, maintained and changed later in a controlled way.",
    "id": 489
  },
  {
    "domain": "des_detailed_docs",
    "question": "Which activity is part of planning FAT documentation during detailed design?",
    "options": {
      "A": "Waiting to write the tests after the equipment ships to the site yard",
      "B": "Replacing the written tests with a visual check by the supplier",
      "C": "Writing tests from the finished program to match what it does",
      "D": "Defining test procedures and criteria that trace to the requirements"
    },
    "answer": "D",
    "explanation": "Test documents drafted early from the requirements prove the system meets them. Writing tests from the finished code only proves it does what it does.",
    "id": 490
  },
  {
    "domain": "dev_hmi_database",
    "question": "Which standard provides guidance for the design, implementation and management of human machine interfaces for process automation systems?",
    "options": {
      "A": "ISA-18.2",
      "B": "ISA-101",
      "C": "ISA-88",
      "D": "ISA-95"
    },
    "answer": "B",
    "explanation": "ISA-101 covers HMIs. ISA-18.2 addresses alarm management, ISA-88 batch control and ISA-95 enterprise-control integration.",
    "id": 491
  },
  {
    "domain": "dev_hmi_database",
    "question": "A high-performance HMI uses a gray background and reserves color for abnormal conditions. What is the main reason?",
    "options": {
      "A": "Gray screens use less electrical power",
      "B": "Color cannot be shown on industrial displays",
      "C": "Abnormal states stand out quickly because normal operation is visually quiet",
      "D": "Operators prefer one familiar set of colors for every condition on screen"
    },
    "answer": "C",
    "explanation": "Muted normal graphics make colored abnormal indications easy to notice. Display power and color capability are not the driver.",
    "id": 492
  },
  {
    "domain": "dev_hmi_database",
    "question": "In an ISA-101 style navigation hierarchy, which level typically presents the detailed view of a single piece of equipment?",
    "options": {
      "A": "Level 1, the whole-process overview",
      "B": "Level 2, the unit control display",
      "C": "Level 4, the system configuration page",
      "D": "Level 3, the equipment detail display"
    },
    "answer": "D",
    "explanation": "Level 1 gives an overview, level 2 supports control of a unit, level 3 shows detail of equipment and level 4 contains support and diagnostic content.",
    "id": 493
  },
  {
    "domain": "dev_hmi_database",
    "question": "A graphic uses red for a running pump and green for a stopped pump, while red is also used for critical alarms. What is the problem?",
    "options": {
      "A": "Color meaning is inconsistent and can mislead operators in an abnormal situation",
      "B": "The pump symbols are too small",
      "C": "Green is not allowed on a control screen",
      "D": "Running pumps cannot be shown on an overview display of the process unit"
    },
    "answer": "A",
    "explanation": "A color used for normal state conflicts with its alarm meaning. A style guide assigns each color one meaning, usually reserving alarm colors for alarms.",
    "id": 494
  },
  {
    "domain": "dev_hmi_database",
    "question": "Why should an alarm indication use a shape or text in addition to color?",
    "options": {
      "A": "Color is not visible on dark screens",
      "B": "Shapes need less processing power",
      "C": "Standards ban the use of color for alarm indication",
      "D": "Some operators cannot distinguish certain colors"
    },
    "answer": "D",
    "explanation": "Redundant coding supports color-vision deficiencies and reading in poor lighting. Color remains permitted for alarm indication.",
    "id": 495
  },
  {
    "domain": "dev_hmi_database",
    "question": "Which presentation of a tank level is most consistent with high-performance HMI practice?",
    "options": {
      "A": "A large number with no scale or limits",
      "B": "A bar indicator with the operating range and alarm limits marked beside the number",
      "C": "A flashing animated tank with 3D shading effects and a blinking outline",
      "D": "A text label stating the level in words"
    },
    "answer": "B",
    "explanation": "Showing the value in context of its range and limits lets operators judge trends and margin at a glance. Numbers alone and decorative effects hide that context.",
    "id": 496
  },
  {
    "domain": "dev_hmi_database",
    "question": "What belongs in an HMI style guide?",
    "options": {
      "A": "Colors, fonts, symbol library, object behavior and layout rules",
      "B": "Operator shift schedules, call lists and overtime records for the plant",
      "C": "Instrument calibration certificates for the field devices",
      "D": "The plant fire evacuation plan for the control building"
    },
    "answer": "A",
    "explanation": "A style guide ensures consistency across displays by defining how each element looks and behaves.",
    "id": 497
  },
  {
    "domain": "dev_hmi_database",
    "question": "A historian uses a swinging door compression with a deviation of 0.5 percent of span. What does it do?",
    "options": {
      "A": "Stores each value at twice the scan rate",
      "B": "Averages the values over each hour and stores the hourly mean value",
      "C": "Skips storing points that can be rebuilt by a straight line within the tolerance",
      "D": "Deletes stored values after they are older than 30 days"
    },
    "answer": "C",
    "explanation": "Swinging door compression stores only the points needed to reproduce the signal within the set deviation, which saves storage with controlled loss of detail.",
    "id": 498
  },
  {
    "domain": "dev_hmi_database",
    "question": "A historian records 2,000 tags once per second, with 8 bytes stored per sample and no compression. About how much storage does one day need?",
    "options": {
      "A": "About 14 MB",
      "B": "About 1.4 GB",
      "C": "About 140 MB",
      "D": "About 14 GB"
    },
    "answer": "B",
    "explanation": "2,000 x 86,400 seconds x 8 bytes is about 1.38 billion bytes, close to 1.4 GB. Compression would reduce this.",
    "id": 499
  },
  {
    "domain": "dev_hmi_database",
    "question": "Why should timestamps in a historian preferably be applied at the data source or collector with synchronized clocks?",
    "options": {
      "A": "To keep the sequence of events accurate across devices",
      "B": "To reduce the size of the database files stored on the server",
      "C": "To make reports print faster at the end of each shift",
      "D": "To avoid the need for alarm priorities"
    },
    "answer": "A",
    "explanation": "Accurate and synchronized timestamps (for example using NTP or PTP) allow event ordering for incident analysis. Storage and printing are not affected.",
    "id": 500
  },
  {
    "domain": "dev_hmi_database",
    "question": "A process variable has significant variation every 2 seconds. Which historian sampling interval is the most suitable?",
    "options": {
      "A": "About every 10 seconds",
      "B": "About every 30 seconds",
      "C": "About every 60 seconds",
      "D": "At most 1 second"
    },
    "answer": "D",
    "explanation": "To capture a signal, sampling should be at least twice as fast as its fastest component, so 1 second or quicker is needed. Slower intervals miss or distort the variation.",
    "id": 501
  },
  {
    "domain": "dev_hmi_database",
    "question": "Which tag name best follows ISA-5.1 conventions for a flow indicating controller on loop 101?",
    "options": {
      "A": "F-101-C",
      "B": "CONTROL-FLOW-101",
      "C": "FIC-101",
      "D": "101FICON"
    },
    "answer": "C",
    "explanation": "ISA-5.1 uses letters for the measured variable and function followed by the loop number, so FIC-101 is a flow indicating controller.",
    "id": 502
  },
  {
    "domain": "dev_hmi_database",
    "question": "A table named batch_log holds columns batch_id, temp and ts. Which query returns the average temperature of batch B1042?",
    "options": {
      "A": "SELECT SUM(temp) FROM batch_log GROUP BY batch_id;",
      "B": "SELECT AVG(temp) FROM batch_log WHERE batch_id = 'B1042';",
      "C": "SELECT temp FROM batch_log ORDER BY ts;",
      "D": "DELETE FROM batch_log WHERE batch_id = 'B1042';"
    },
    "answer": "B",
    "explanation": "AVG calculates the mean and WHERE restricts it to one batch. SUM gives a total, an ordered list returns raw rows, and DELETE removes data.",
    "id": 503
  },
  {
    "domain": "dev_hmi_database",
    "question": "A report needs the operator name from a users table next to each row of an events table, using the shared user_id column. Which SQL feature joins them?",
    "options": {
      "A": "A GROUP BY on user_id",
      "B": "A TRUNCATE on the users table",
      "C": "A UNION of the two tables",
      "D": "An INNER JOIN on user_id"
    },
    "answer": "D",
    "explanation": "A join combines rows from tables on a shared key. UNION stacks results, GROUP BY aggregates, and TRUNCATE deletes.",
    "id": 504
  },
  {
    "domain": "dev_hmi_database",
    "question": "Which query counts alarms by tag from a table alarms(tag, priority, ts)?",
    "options": {
      "A": "SELECT COUNT(tag) FROM alarms WHERE tag IS NOT NULL;",
      "B": "SELECT * FROM alarms ORDER BY COUNT;",
      "C": "SELECT tag, COUNT(*) FROM alarms GROUP BY tag;",
      "D": "SELECT tag FROM alarms HAVING tag;"
    },
    "answer": "C",
    "explanation": "GROUP BY with COUNT gives one count per tag. The other statements are invalid or do not return counts by tag.",
    "id": 505
  },
  {
    "domain": "dev_hmi_database",
    "question": "What is the purpose of a primary key in a relational table?",
    "options": {
      "A": "To uniquely identify each row",
      "B": "To encrypt the table contents",
      "C": "To store the largest value in a column",
      "D": "To limit the number of columns"
    },
    "answer": "A",
    "explanation": "A primary key has a unique value for each row so records can be referenced reliably, for example by other tables.",
    "id": 506
  },
  {
    "domain": "dev_hmi_database",
    "question": "A report page builds an SQL string from text typed by users. Which practice best prevents SQL injection?",
    "options": {
      "A": "Parameterized queries with input validation",
      "B": "Hiding the report page from the menu of the HMI client",
      "C": "Using longer table names in the database design",
      "D": "Running the report on weekdays during office hours"
    },
    "answer": "A",
    "explanation": "Parameters keep user input separate from the command text so it cannot change the query. Obscurity does not stop an attack.",
    "id": 507
  },
  {
    "domain": "dev_hmi_database",
    "question": "Which report is the best fit for a regulated batch record that must show who changed what and when?",
    "options": {
      "A": "A trend screenshot saved to a desktop folder by the operator",
      "B": "A batch report that includes the audit trail and electronic signatures",
      "C": "A weekly summary of average temperatures",
      "D": "A printout of the HMI start-up screen"
    },
    "answer": "B",
    "explanation": "Regulated records need traceable, attributable changes. Audit trails and signatures support data integrity, which screenshots and summaries cannot.",
    "id": 508
  },
  {
    "domain": "dev_hmi_database",
    "question": "In data integrity, which set of principles is described by the ALCOA acronym?",
    "options": {
      "A": "Automated, logged, controlled, owned, archived",
      "B": "Accessible, logged, confirmed, operational, and authenticated",
      "C": "Attributable, legible, contemporaneous, original, accurate",
      "D": "Assigned, linked, calibrated, observed, approved"
    },
    "answer": "C",
    "explanation": "ALCOA describes data quality for records: attributable, legible, contemporaneous, original and accurate.",
    "id": 509
  },
  {
    "domain": "dev_hmi_database",
    "question": "Daily management reports slow down the production historian every morning at 08:00. Which solution is most appropriate?",
    "options": {
      "A": "Increase the historian scan rate during the morning hours",
      "B": "Delete older data every morning to free space",
      "C": "Reduce the number of operators who have access to the report screens",
      "D": "Run the reports against a replicated reporting database or off-peak"
    },
    "answer": "D",
    "explanation": "Moving heavy queries to a copy or to quiet hours protects the production data service. More scanning or deleting data makes things worse.",
    "id": 510
  },
  {
    "domain": "dev_hmi_database",
    "question": "A flow averaged 120 cubic meters per hour for 8 hours. What is the totalized volume?",
    "options": {
      "A": "960 cubic meters",
      "B": "15 cubic meters",
      "C": "128 cubic meters",
      "D": "1,120 cubic meters"
    },
    "answer": "A",
    "explanation": "Volume is rate times time: 120 x 8 = 960 cubic meters. Dividing the rate by time gives a meaningless figure.",
    "id": 511
  },
  {
    "domain": "dev_hmi_database",
    "question": "Which alarm state is described as an active alarm that the operator has seen and acknowledged?",
    "options": {
      "A": "Return-to-normal unacknowledged",
      "B": "Acknowledged alarm",
      "C": "Suppressed by design",
      "D": "Shelved"
    },
    "answer": "B",
    "explanation": "In the ISA-18.2 alarm state model, an acknowledged alarm is active and has been accepted by the operator. Shelved and suppressed are different states.",
    "id": 512
  },
  {
    "domain": "dev_hmi_database",
    "question": "What is the function of a faceplate on an HMI?",
    "options": {
      "A": "A protective cover fitted over the control room monitor screen to cut glare",
      "B": "A report summarizing the weekly production totals by unit",
      "C": "A configuration page for the network switch",
      "D": "A pop-up showing the controller values and mode with controls for operator interaction"
    },
    "answer": "D",
    "explanation": "A faceplate presents values like PV, SP and output with mode selection, so an operator can interact with a point in context.",
    "id": 513
  },
  {
    "domain": "dev_hmi_database",
    "question": "An operator account can change setpoints, but alarm limit changes should be limited. What design approach supports this?",
    "options": {
      "A": "A single shared password for every user on the HMI",
      "B": "Allowing every user to change a parameter on whichever display they happen to open",
      "C": "Role-based access levels with different rights for operators and engineers",
      "D": "Removing the log-in function from the HMI to save time"
    },
    "answer": "C",
    "explanation": "Role-based access gives each role only the rights it needs and records who made changes, which supports both safety and traceability.",
    "id": 514
  },
  {
    "domain": "dev_hmi_database",
    "question": "An operator types 5,000 into a temperature setpoint field whose process range is 0 to 500 degrees. What HMI feature should prevent this?",
    "options": {
      "A": "A larger font on the field label and units",
      "B": "Range validation on the data entry field",
      "C": "A faster display refresh rate",
      "D": "A different background color"
    },
    "answer": "B",
    "explanation": "Entry limits reject values that are outside what is safe or meaningful, which reduces the risk of operator error.",
    "id": 515
  },
  {
    "domain": "dev_hmi_database",
    "question": "On a trend used for loop tuning, which set of variables is most useful to display together?",
    "options": {
      "A": "The process variable on its own scale with no other signals",
      "B": "The alarm count for the last shift and the previous week",
      "C": "Ambient temperature and operator name",
      "D": "Process variable, setpoint and controller output"
    },
    "answer": "D",
    "explanation": "Seeing PV, SP and output on one time axis shows how the loop reacts to changes, which is what tuning needs.",
    "id": 516
  },
  {
    "domain": "dev_hmi_database",
    "question": "A data link to a PLC fails and an HMI keeps displaying the last value in the normal color. What is the problem?",
    "options": {
      "A": "Bad or stale data quality is not shown, so operators may trust old values",
      "B": "The screen refresh rate is too fast for the operators to read",
      "C": "The color of the value is too bright for the control room",
      "D": "The tag name is too long to fit in the display field"
    },
    "answer": "A",
    "explanation": "Displays should show data quality clearly, for example with a distinct marker, so operators know a value is not live.",
    "id": 517
  },
  {
    "domain": "dev_hmi_database",
    "question": "A data collector loses its connection to the historian for 10 minutes. Which feature prevents loss of data?",
    "options": {
      "A": "A shorter alarm timeout on the collector link",
      "B": "A larger font on the trend displays",
      "C": "Store-and-forward buffering on the collector",
      "D": "A second monitor in the control room for trends"
    },
    "answer": "C",
    "explanation": "A collector with buffering saves data locally and sends it once the link returns, so the historian has no gap.",
    "id": 518
  },
  {
    "domain": "dev_hmi_database",
    "question": "A historian stores timestamps in local time, and a clock change occurs in autumn. What problem can result?",
    "options": {
      "A": "A repeated hour with duplicate or ambiguous times",
      "B": "A faster scan rate for one day",
      "C": "A change in the engineering units of the stored values",
      "D": "A loss of the primary key"
    },
    "answer": "A",
    "explanation": "Local time repeats an hour at the change, so records can be ambiguous. Storing UTC and converting for display avoids this.",
    "id": 519
  },
  {
    "domain": "dev_hmi_database",
    "question": "Report queries on a large events table are slow. Which database feature is most likely to improve read speed?",
    "options": {
      "A": "A longer table name for the events table",
      "B": "A second primary key added to the same table",
      "C": "A reduced number of reports run per day",
      "D": "An index on the columns used in the filter"
    },
    "answer": "D",
    "explanation": "An index lets the database find rows quickly. The cost is slightly slower writes and more storage.",
    "id": 520
  },
  {
    "domain": "dev_hmi_database",
    "question": "What is the main aim of normalizing a relational database design?",
    "options": {
      "A": "To make every table in the schema as wide as possible",
      "B": "To reduce redundant data and keep values consistent",
      "C": "To store the data in one table",
      "D": "To remove the keys from tables"
    },
    "answer": "B",
    "explanation": "Normalization splits data into related tables so each fact is stored once, which limits inconsistency and update errors.",
    "id": 521
  },
  {
    "domain": "dev_hmi_database",
    "question": "Which statement about SQL WHERE and HAVING is correct?",
    "options": {
      "A": "WHERE filters groups and HAVING filters rows",
      "B": "Both clauses perform exactly the same operation",
      "C": "WHERE filters rows before grouping and HAVING filters groups after aggregation",
      "D": "HAVING can be used in INSERT statements but not in SELECT statements"
    },
    "answer": "C",
    "explanation": "WHERE restricts the rows going into a group, while HAVING restricts the grouped results, for example counts above a number.",
    "id": 522
  },
  {
    "domain": "dev_hmi_database",
    "question": "In the ISA-101 lifecycle, which activity comes first?",
    "options": {
      "A": "Detailed display design",
      "B": "Operator training",
      "C": "Developing the HMI philosophy",
      "D": "Ongoing maintenance of the displays"
    },
    "answer": "C",
    "explanation": "The lifecycle starts with a philosophy, followed by a style guide and toolkit, then design, implementation, operation and maintenance.",
    "id": 523
  },
  {
    "domain": "dev_hmi_database",
    "question": "What does an HMI philosophy document capture?",
    "options": {
      "A": "Design principles, user needs, display hierarchy and alarm presentation approach",
      "B": "Spare part numbers for the operator stations and servers in the plant",
      "C": "Vendor payment terms and the contract schedule for deliveries",
      "D": "Personnel vacation schedules and the on-call roster by month"
    },
    "answer": "A",
    "explanation": "The philosophy states how the HMI should support operators and guides all later design decisions.",
    "id": 524
  },
  {
    "domain": "dev_hmi_database",
    "question": "How does a high-performance display typically present a key process variable compared with a traditional mimic?",
    "options": {
      "A": "Shows one large number in a bright color for emphasis",
      "B": "Shows its trend with a normal range so the operator sees context",
      "C": "Shows a change in the pipe color without numbers",
      "D": "Shows a photograph of the equipment and its tag"
    },
    "answer": "B",
    "explanation": "Trend and range give situational awareness, which a plain number lacks.",
    "id": 525
  },
  {
    "domain": "dev_hmi_database",
    "question": "During HMI development, prototype screens are reviewed with operators. What is the main benefit?",
    "options": {
      "A": "The need for a style guide is removed",
      "B": "The control logic no longer needs testing before the FAT",
      "C": "The alarm list becomes unnecessary",
      "D": "Problems with layout and wording are found before FAT"
    },
    "answer": "D",
    "explanation": "Early operator feedback catches usability issues cheaply. It supports, but does not replace, the style guide, logic testing or alarm design.",
    "id": 526
  },
  {
    "domain": "dev_hmi_database",
    "question": "A 4 to 20 mA transmitter spans 0 to 200 degrees C and sends 12 mA. What temperature should the HMI show?",
    "options": {
      "A": "60 degrees C",
      "B": "120 degrees C",
      "C": "150 degrees C",
      "D": "100 degrees C"
    },
    "answer": "D",
    "explanation": "12 mA is halfway through the 4 to 20 mA span: (12 - 4) / 16 = 0.5, and 0.5 x 200 = 100 degrees C.",
    "id": 527
  },
  {
    "domain": "dev_hmi_database",
    "question": "An analog input card reports raw counts from 0 to 27,648 for a 0 to 10 bar range. A reading of 20,736 counts is shown. What pressure does it represent?",
    "options": {
      "A": "5.0 bar",
      "B": "7.0 bar",
      "C": "7.5 bar",
      "D": "8.0 bar"
    },
    "answer": "C",
    "explanation": "20,736 divided by 27,648 is 0.75, and 0.75 x 10 bar is 7.5 bar.",
    "id": 528
  },
  {
    "domain": "dev_hmi_database",
    "question": "A historian holds irregularly spaced compressed samples. Which method gives the best daily average for a report?",
    "options": {
      "A": "A time-weighted average",
      "B": "The simple average of the stored points",
      "C": "The highest value of the day",
      "D": "The most recent value stored"
    },
    "answer": "A",
    "explanation": "Compressed data has uneven spacing, so each value must count in proportion to how long it applied. A simple mean overweights busy periods.",
    "id": 529
  },
  {
    "domain": "dev_hmi_database",
    "question": "According to commonly cited alarm management guidance, about how many alarms per operator per 10 minutes is manageable on average?",
    "options": {
      "A": "About ten",
      "B": "About one",
      "C": "About twenty",
      "D": "About fifty"
    },
    "answer": "B",
    "explanation": "A rate of around one alarm per 10 minutes is a widely used target for manageable steady operation. Higher rates overload operators.",
    "id": 530
  },
  {
    "domain": "dev_hmi_database",
    "question": "Which description best distinguishes a process historian from a relational database used for batch records?",
    "options": {
      "A": "A historian stores text records while a relational database stores numeric values over time",
      "B": "A relational database is optimized for compressing sensor values",
      "C": "A historian is optimized for time-series data, while a relational database handles structured records",
      "D": "They differ mainly in the color schemes of their user interfaces"
    },
    "answer": "C",
    "explanation": "Historians store and retrieve large volumes of timestamped values efficiently, while relational databases support relationships, queries and transactions.",
    "id": 531
  },
  {
    "domain": "dev_hmi_database",
    "question": "Why do engineers use reusable object libraries on HMI displays?",
    "options": {
      "A": "To allow each screen designer to use a different look and layout",
      "B": "To keep behavior consistent and reduce effort when changes are made",
      "C": "To remove the need for tag names",
      "D": "To increase the number of alarms"
    },
    "answer": "B",
    "explanation": "A shared library lets one change update every instance and keeps appearance and behavior consistent.",
    "id": 532
  },
  {
    "domain": "dev_hmi_database",
    "question": "Which display practice is discouraged by high-performance HMI guidance?",
    "options": {
      "A": "Gray backgrounds for normal conditions with color for abnormal",
      "B": "Consistent use of alarm colors",
      "C": "Trend displays with limits",
      "D": "Decorative three-dimensional shading on equipment symbols"
    },
    "answer": "D",
    "explanation": "Decoration distracts and uses visual contrast that should go to abnormal states. Gray backgrounds and consistent alarm color are recommended.",
    "id": 533
  },
  {
    "domain": "dev_hmi_database",
    "question": "When an operator calls up a display during an abnormal situation, what navigation design is preferred?",
    "options": {
      "A": "Consistent, shallow navigation with quick access from overviews",
      "B": "Deep menu layers with a different layout for each separate plant area",
      "C": "Navigation through typed text commands without graphic links",
      "D": "Access limited to the engineering group during abnormal events"
    },
    "answer": "A",
    "explanation": "Consistent and quick navigation reduces time to find information when it matters most.",
    "id": 534
  },
  {
    "domain": "dev_hmi_database",
    "question": "A report must show the number of alarms by priority for the last shift. Which source is the best?",
    "options": {
      "A": "The operator logbook handwriting",
      "B": "The printed P&ID",
      "C": "The alarm and event database",
      "D": "The instrument calibration file"
    },
    "answer": "C",
    "explanation": "Alarm and event records are time-stamped and include priority, so counts can be queried reliably.",
    "id": 535
  },
  {
    "domain": "dev_control_programming",
    "question": "A pressure transmitter is ranged 0 to 250 psi and outputs 4 to 20 mA. The PLC analog input reads 12 mA. What pressure does this represent?",
    "options": {
      "A": "150 psi",
      "B": "62.5 psi",
      "C": "125 psi",
      "D": "187.5 psi"
    },
    "answer": "C",
    "explanation": "A 12 mA signal sits at (12 - 4) / 16 = 50 percent of span, which is 125 psi. Dividing 12 by 20 ignores the 4 mA live zero and gives the 150 psi mistake.",
    "id": 536
  },
  {
    "domain": "dev_control_programming",
    "question": "A temperature transmitter is ranged 0 to 100 degrees C with a 4 to 20 mA output. The loop current measures 8 mA. What is the temperature?",
    "options": {
      "A": "40 degrees C",
      "B": "50 degrees C",
      "C": "12.5 degrees C",
      "D": "25 degrees C"
    },
    "answer": "D",
    "explanation": "The span fraction is (8 - 4) / 16 = 0.25, so the temperature is 25 degrees C. Using 8 / 20 forgets the 4 mA offset, and half scale would need 12 mA.",
    "id": 537
  },
  {
    "domain": "dev_control_programming",
    "question": "A programmer needs to write a batch recipe sequence with clear steps and transition conditions. Which IEC 61131-3 language fits that structure best?",
    "options": {
      "A": "Ladder Diagram, because it models relay contacts and coils",
      "B": "Instruction List, because it gives the most compact code",
      "C": "Function Block Diagram, because it wires blocks into data flows",
      "D": "Sequential Function Chart, because it models steps and transitions directly"
    },
    "answer": "D",
    "explanation": "Sequential Function Chart expresses a process as steps, actions and transitions, which matches a batch sequence. Ladder and function block diagrams can implement it but hide the sequence structure.",
    "id": 538
  },
  {
    "domain": "dev_control_programming",
    "question": "A control engineer must code a calculation with loops, conditional branches and array handling inside a PLC. Which language is the most natural choice?",
    "options": {
      "A": "Ladder Diagram, a graphic language based on relay rungs and contacts on a power rail",
      "B": "Structured Text, a high-level text language with IF, FOR and CASE statements",
      "C": "Sequential Function Chart, a language for step sequencing with transitions",
      "D": "Function Block Diagram, a language for signal flow wiring between blocks"
    },
    "answer": "B",
    "explanation": "Structured Text supports loops, branching and array logic compactly. Ladder is awkward for iterative math and the other two organize sequences or signal flow rather than computation.",
    "id": 539
  },
  {
    "domain": "dev_control_programming",
    "question": "Which IEC 61131-3 language was marked as deprecated in the third edition of the standard published in 2013?",
    "options": {
      "A": "Structured Text",
      "B": "Instruction List",
      "C": "Ladder Diagram",
      "D": "Sequential Function Chart"
    },
    "answer": "B",
    "explanation": "Instruction List, the low-level mnemonic language, was deprecated in the 2013 edition. Structured Text, Ladder and Sequential Function Chart remain in active use.",
    "id": 540
  },
  {
    "domain": "dev_control_programming",
    "question": "A technician asks why a timer instance keeps its elapsed time between program scans while a plain function does not. What explains the difference?",
    "options": {
      "A": "A function stores its outputs in retentive memory after each call, which a function block does not",
      "B": "A function block has its own instance memory that holds internal values between calls",
      "C": "A function block executes in a separate task that runs at higher priority than the main program",
      "D": "A function block is compiled into firmware while a function is interpreted at run time by the CPU"
    },
    "answer": "B",
    "explanation": "Function blocks are instantiated with private data, so internal states such as elapsed time persist from scan to scan. A function returns a result from its inputs and keeps no state.",
    "id": 541
  },
  {
    "domain": "dev_control_programming",
    "question": "A level loop under PI control shows a small steady offset from setpoint that never clears. Which term is missing or too weak?",
    "options": {
      "A": "Integral action, which removes offset by accumulating error over time",
      "B": "Derivative action, which speeds up the response to noise",
      "C": "Proportional gain, which removes offset when it is set high enough",
      "D": "Output filtering, which smooths the controller output signal"
    },
    "answer": "A",
    "explanation": "Integral action keeps adding the error until it reaches zero, so a persistent offset points to weak or absent integral. Proportional-only control leaves a residual offset at any finite gain.",
    "id": 542
  },
  {
    "domain": "dev_control_programming",
    "question": "An operator notices a temperature loop overshoots badly after a long period when the heater output was pinned at 100 percent. What is the most likely cause?",
    "options": {
      "A": "Derivative kick, because the setpoint changed in a single step",
      "B": "Integral windup, because the integral term kept growing while the output was saturated",
      "C": "Excess dead time, because the sensor was relocated farther downstream of the heater element",
      "D": "Reverse action, because the controller was set to direct acting"
    },
    "answer": "B",
    "explanation": "While the output is saturated the integral term keeps accumulating, then needs a long overshoot to unwind. Anti-windup logic stops or clamps that accumulation.",
    "id": 543
  },
  {
    "domain": "dev_control_programming",
    "question": "A fast flow loop has a noisy measurement. Which controller structure is the usual starting point?",
    "options": {
      "A": "PID control, with a high derivative time to speed the response",
      "B": "Proportional control with a high gain to speed up the flow response",
      "C": "PI control, with derivative left off to avoid amplifying noise",
      "D": "Derivative control with heavy filtering on the setpoint"
    },
    "answer": "C",
    "explanation": "Derivative action amplifies measurement noise, and flow processes are fast with little lag, so PI is the standard choice. Adding derivative would make the output jitter without much benefit.",
    "id": 544
  },
  {
    "domain": "dev_control_programming",
    "question": "In a closed-loop Ziegler-Nichols test, the ultimate gain is 4 and the ultimate period is 60 seconds. Using the classic PI rule (Kp = 0.45 Ku, Ti = Pu / 1.2), what are the settings?",
    "options": {
      "A": "Kp = 2.4 and Ti = 30 seconds",
      "B": "Kp = 1.8 and Ti = 120 seconds",
      "C": "Kp = 1.8 and Ti = 50 seconds",
      "D": "Kp = 4.0 and Ti = 60 seconds"
    },
    "answer": "C",
    "explanation": "Kp is 0.45 times 4, which is 1.8, and Ti is 60 divided by 1.2, which is 50 seconds. The 2.4 value comes from the PID rule for Kp, and using the ultimate values directly would make the loop oscillate.",
    "id": 545
  },
  {
    "domain": "dev_control_programming",
    "question": "A closed-loop test gives Ku = 5 and Pu = 40 seconds. Using the classic Ziegler-Nichols PID rule (Kp = 0.6 Ku, Ti = Pu / 2, Td = Pu / 8), what is the derivative time?",
    "options": {
      "A": "20 seconds",
      "B": "10 seconds",
      "C": "0.6 seconds",
      "D": "5 seconds"
    },
    "answer": "D",
    "explanation": "Td equals Pu divided by 8, which is 40 / 8 = 5 seconds. Twenty seconds is the integral time, and 3 is the proportional gain for this loop.",
    "id": 546
  },
  {
    "domain": "dev_control_programming",
    "question": "A reactor jacket temperature disturbs the reactor temperature through a slow path. Which strategy puts a fast inner loop on the jacket to protect the reactor loop?",
    "options": {
      "A": "Cascade control, with the reactor controller setting the jacket controller setpoint",
      "B": "Ratio control, with jacket flow set as a fixed fraction of reactor feed",
      "C": "Split-range control, with two valves sharing one controller output signal",
      "D": "Override control, with a high selector limiting the jacket valve"
    },
    "answer": "A",
    "explanation": "In cascade, the primary controller output becomes the secondary controller setpoint, so the inner loop corrects jacket disturbances before they reach the reactor.",
    "id": 547
  },
  {
    "domain": "dev_control_programming",
    "question": "Feed flow to a heat exchanger changes often and upsets outlet temperature. Which addition reacts to the flow change before the temperature moves?",
    "options": {
      "A": "Integral action, using accumulated error to adjust the output after it appears",
      "B": "Derivative action, using the rate of change of the temperature",
      "C": "Feedforward control, using the measured feed flow to adjust the output",
      "D": "Gain scheduling, using the temperature to pick the tuning set"
    },
    "answer": "C",
    "explanation": "Feedforward uses a measured disturbance to act ahead of the error. Feedback terms such as integral and derivative can only respond after the temperature has already moved.",
    "id": 548
  },
  {
    "domain": "dev_control_programming",
    "question": "A blending station must keep additive flow at 5 percent of the main stream flow, even as the main flow changes. Which scheme does this?",
    "options": {
      "A": "Cascade control, with the additive loop driving the main flow loop",
      "B": "Selector control, with the lower of two flows chosen as the setpoint for the additive",
      "C": "Ratio control, with the main flow measurement scaled to set the additive flow setpoint",
      "D": "Deadband control, with the additive valve held within a fixed window"
    },
    "answer": "C",
    "explanation": "Ratio control multiplies the wild flow by a ratio to create the setpoint for the controlled flow, keeping the blend proportion steady.",
    "id": 549
  },
  {
    "domain": "dev_control_programming",
    "question": "A heating loop uses an air-to-open steam valve. When the temperature rises above setpoint, the valve must close. Which controller action is correct?",
    "options": {
      "A": "Direct acting, so the output rises as the measurement rises",
      "B": "Reverse acting, so the output falls as the measurement rises",
      "C": "Direct acting, so the output falls as the setpoint rises",
      "D": "Reverse acting, so the output rises as the measurement rises"
    },
    "answer": "B",
    "explanation": "An air-to-open valve closes when the signal drops, so a rising temperature must lower the output, which is reverse action. A direct-acting controller would open the steam further.",
    "id": 550
  },
  {
    "domain": "dev_control_programming",
    "question": "An operator switches a PID controller from manual to automatic and the valve does not jump. What feature provides this?",
    "options": {
      "A": "Anti-windup, which clamps the integral term at the output limits of the controller",
      "B": "Setpoint weighting, which reduces the effect of setpoint steps",
      "C": "Deadband, which ignores errors smaller than a set band",
      "D": "Bumpless transfer, which initializes the controller to the current output"
    },
    "answer": "D",
    "explanation": "Bumpless transfer makes the controller start from the output the valve already has, so the mode change causes no step. Anti-windup addresses saturation rather than mode changes.",
    "id": 551
  },
  {
    "domain": "dev_control_programming",
    "question": "Which sequence correctly lists the main parts of a typical PLC scan cycle?",
    "options": {
      "A": "Update outputs, read inputs, run housekeeping, then execute the program",
      "B": "Execute the program, read inputs, run communications, then update outputs and housekeeping",
      "C": "Run communications, update outputs, execute the program, then read inputs",
      "D": "Read inputs, execute the program, update outputs, then run housekeeping and communications"
    },
    "answer": "D",
    "explanation": "A PLC samples the inputs into an image table, solves the logic using that image, writes the outputs, and then services communications and diagnostics.",
    "id": 552
  },
  {
    "domain": "dev_control_programming",
    "question": "A PLC program takes 2 ms to execute, the input and output updates take 3 ms together, and communications overhead is 1 ms. What is the approximate scan time?",
    "options": {
      "A": "5 ms",
      "B": "3 ms",
      "C": "6 ms",
      "D": "2 ms"
    },
    "answer": "C",
    "explanation": "Scan time is the sum of its parts: 2 + 3 + 1 = 6 ms. Leaving out the overhead or the I/O update understates how long an input change can wait.",
    "id": 553
  },
  {
    "domain": "dev_control_programming",
    "question": "The scan time of a PLC exceeds the watchdog setting after a large program download. What typically happens?",
    "options": {
      "A": "The CPU faults and outputs go to their configured fault state",
      "B": "The CPU skips the last rungs and continues with a warning",
      "C": "The CPU doubles the watchdog setting and resumes the scan at once",
      "D": "The CPU slows the communications task and keeps outputs on"
    },
    "answer": "A",
    "explanation": "The watchdog timer exists to catch runaway or overlong scans, so a violation faults the controller and drives outputs to a defined safe state.",
    "id": 554
  },
  {
    "domain": "dev_control_programming",
    "question": "A pump run-hour totalizer must keep its value through a power failure. Which memory setting should the programmer use?",
    "options": {
      "A": "Temporary memory, so the value is cleared at the start of each scan",
      "B": "Input image memory, so the value follows the field wiring",
      "C": "Retentive memory, so the value persists across power cycles",
      "D": "Constant memory, so the value is fixed at download time"
    },
    "answer": "C",
    "explanation": "Retentive variables hold their values through a power loss or restart. Non-retentive variables return to initial values and would lose the accumulated hours.",
    "id": 555
  },
  {
    "domain": "dev_control_programming",
    "question": "A motor start circuit uses a start pushbutton, a stop pushbutton and a holding contact from the motor output. What is this pattern called?",
    "options": {
      "A": "A one-shot circuit, where the output pulses for a single scan",
      "B": "A seal-in circuit, where the output contact holds the coil after release",
      "C": "An interlock circuit, where a second output blocks the first from starting",
      "D": "A watchdog circuit, where a timer resets when the output drops"
    },
    "answer": "B",
    "explanation": "A seal-in or latching circuit uses the output's own contact in parallel with the start button to hold the run state until the stop contact opens.",
    "id": 556
  },
  {
    "domain": "dev_control_programming",
    "question": "A tank fill valve must open for exactly one scan on each rising edge of a start signal. Which instruction is used?",
    "options": {
      "A": "A one-shot rising instruction, which gives a single-scan pulse",
      "B": "An on-delay timer, which delays the output by a preset time",
      "C": "An up counter, which counts transitions to a preset value",
      "D": "A latch coil, which holds the output until it is reset"
    },
    "answer": "A",
    "explanation": "A one-shot detects the false-to-true transition and produces a true output for one scan only, which prevents repeated triggering while the input stays on.",
    "id": 557
  },
  {
    "domain": "dev_control_programming",
    "question": "A program uses a TON timer with a preset of 10 seconds. The input is true for 6 seconds, then false. What is the done bit?",
    "options": {
      "A": "True, because the timer reached more than half of the preset",
      "B": "True, because the timer holds the done bit until it is reset",
      "C": "False, because the input dropped before the preset elapsed",
      "D": "False, because the done bit is set after the input returns"
    },
    "answer": "C",
    "explanation": "A standard on-delay timer resets when its input goes false, so with only 6 of the 10 seconds elapsed the done bit never sets.",
    "id": 558
  },
  {
    "domain": "dev_control_programming",
    "question": "A count of tank fills is stored in a signed 16-bit integer (INT). What is the maximum value it can hold?",
    "options": {
      "A": "65,535",
      "B": "16,384",
      "C": "32,768",
      "D": "32,767"
    },
    "answer": "D",
    "explanation": "A signed 16-bit integer ranges from -32,768 to 32,767. The value 65,535 applies to an unsigned 16-bit word, and a count past the limit wraps negative.",
    "id": 559
  },
  {
    "domain": "dev_control_programming",
    "question": "Which data type is the right choice for a stored analog engineering value such as 123.45 kPa with a decimal fraction?",
    "options": {
      "A": "INT, a signed 16-bit integer type",
      "B": "REAL, a 32-bit floating point type",
      "C": "BOOL, a single-bit true or false type",
      "D": "WORD, a 16-bit unsigned bit string type"
    },
    "answer": "B",
    "explanation": "REAL stores fractional values in 32-bit floating point format. An integer would drop the decimals and a BOOL holds only one bit.",
    "id": 560
  },
  {
    "domain": "dev_control_programming",
    "question": "A 4 to 20 mA input card reads 2 mA on a transmitter that normally reads between 4 and 20 mA. What does this most likely indicate?",
    "options": {
      "A": "A process value below the bottom of the calibrated range",
      "B": "A normal zero reading from a transmitter at its lower range value",
      "C": "A wiring fault or loss of signal such as an open circuit",
      "D": "A scaling error caused by a 24 V supply that is too high"
    },
    "answer": "C",
    "explanation": "A healthy loop never goes below about 3.6 mA, so 2 mA points to a broken wire or failed device. A real process reading at the bottom of range produces 4 mA.",
    "id": 561
  },
  {
    "domain": "dev_control_programming",
    "question": "The control code should flag a bad analog input before the PID block uses it. Which practice supports this?",
    "options": {
      "A": "Add a larger filter time on the analog input so the bad value fades out slowly",
      "B": "Add a clamp that holds the last good value for the rest of the production shift",
      "C": "Add a scaling offset that moves the failed value back inside the range",
      "D": "Add a signal quality check with an out-of-range alarm that switches the loop to manual"
    },
    "answer": "D",
    "explanation": "A range or quality check detects the failed signal and transfers control to a safe state. Filtering, holding stale data or offsetting the value hides the fault.",
    "id": 562
  },
  {
    "domain": "dev_control_programming",
    "question": "In interlock logic, what is the difference between a permissive and an interlock?",
    "options": {
      "A": "A permissive stops equipment on a trip, while an interlock allows a manual start of it",
      "B": "A permissive is a software setting, while an interlock is a hardwired relay circuit",
      "C": "A permissive allows a start when conditions are met; an interlock stops or blocks equipment",
      "D": "A permissive applies to safety systems, while an interlock applies to HMI screens"
    },
    "answer": "C",
    "explanation": "Permissives are conditions that must be satisfied before a start, and interlocks act to stop or inhibit equipment when an unsafe or invalid condition exists.",
    "id": 563
  },
  {
    "domain": "dev_control_programming",
    "question": "In the ISA-88 procedural model, which element is the lowest level of the procedure hierarchy?",
    "options": {
      "A": "Operation",
      "B": "Phase",
      "C": "Unit procedure",
      "D": "Procedure"
    },
    "answer": "B",
    "explanation": "The ISA-88 procedural hierarchy runs procedure, unit procedure, operation and phase, with the phase as the lowest level that performs a basic process task.",
    "id": 564
  },
  {
    "domain": "dev_control_programming",
    "question": "In the ISA-88 physical model, which level is the lowest and typically groups a single device such as a valve with its control logic?",
    "options": {
      "A": "Equipment module",
      "B": "Control module",
      "C": "Unit",
      "D": "Process cell"
    },
    "answer": "B",
    "explanation": "The physical model descends from enterprise, site and area through process cell and unit to equipment module and control module, which is the lowest grouping.",
    "id": 565
  },
  {
    "domain": "dev_control_programming",
    "question": "An operator puts a PID block in manual and types an output of 40 percent. What does the block do?",
    "options": {
      "A": "It trims the output toward the setpoint using proportional action alone",
      "B": "It follows the setpoint sent from the supervisory system",
      "C": "It ramps the output to 40 percent and then returns to auto mode",
      "D": "It holds the output at the value entered by the operator and ignores the error"
    },
    "answer": "D",
    "explanation": "In manual mode the operator sets the output directly, and the algorithm does not calculate from the error. Controllers track the output so the return to auto is bumpless.",
    "id": 566
  },
  {
    "domain": "dev_control_programming",
    "question": "A pH loop behaves very differently at the neutral point than at either extreme. Which technique addresses this nonlinear gain?",
    "options": {
      "A": "Ratio control, which holds acid and base in a fixed proportion to feed",
      "B": "Gain scheduling, which changes the tuning according to the operating region",
      "C": "Anti-windup, which stops the integral term from accumulating during saturation",
      "D": "Setpoint ramping, which limits how fast the target moves"
    },
    "answer": "B",
    "explanation": "Gain scheduling selects different tuning parameters for different operating regions, which suits a titration curve whose steepness varies.",
    "id": 567
  },
  {
    "domain": "dev_control_programming",
    "question": "When using lambda tuning on a self-regulating process, what does the lambda value represent?",
    "options": {
      "A": "The process dead time that sets the sample rate of the controller loop",
      "B": "The ultimate period that sets the oscillation rate of the loop during a closed-loop test",
      "C": "The proportional band that sets the output range of the controller",
      "D": "The desired closed-loop time constant that sets how fast the loop responds"
    },
    "answer": "D",
    "explanation": "Lambda is chosen by the engineer as the closed-loop response time, and a larger lambda gives a slower but more robust response. Integral time is usually set to the process time constant.",
    "id": 568
  },
  {
    "domain": "dev_control_programming",
    "question": "An engineer performs an open-loop step test on a process. Which three parameters are typically extracted from the response curve?",
    "options": {
      "A": "Process gain, time constant and dead time",
      "B": "Ultimate gain, ultimate period and phase margin",
      "C": "Integral time, derivative time and output limits",
      "D": "Setpoint, deadband and alarm limit"
    },
    "answer": "A",
    "explanation": "A step test on a first-order-plus-dead-time process yields gain, time constant and dead time, which feed tuning rules such as lambda or Cohen-Coon.",
    "id": 569
  },
  {
    "domain": "dev_control_programming",
    "question": "A project standard requires tags to follow a consistent pattern such as FIC-101 for a flow indicating controller. What benefit does a structured naming convention give?",
    "options": {
      "A": "Smaller program size because the compiler removes unused characters from long tag names",
      "B": "Higher scan speed because short names are read faster by the CPU",
      "C": "Lower licence cost because tag counts are billed by name length",
      "D": "Faster troubleshooting, since logic, graphics and drawings refer to the same names"
    },
    "answer": "D",
    "explanation": "A consistent convention lets engineers and operators find the same device across logic, HMI and drawings. It does not change scan speed or licensing in the CPU.",
    "id": 570
  },
  {
    "domain": "dev_control_programming",
    "question": "A team wants to reuse the same motor control logic on 40 pumps with consistent behavior. Which programming approach fits best?",
    "options": {
      "A": "Create one parameterized function block and instantiate it for each pump",
      "B": "Copy and paste the rungs 40 times and edit the tag names by hand",
      "C": "Write one large routine that handles the pumps with indirect addressing",
      "D": "Use separate programs for each pump with unique local variable sets"
    },
    "answer": "A",
    "explanation": "A reusable block gives one tested piece of logic and a single place to fix defects. Copying logic by hand multiplies the review effort and the risk of inconsistent edits.",
    "id": 571
  },
  {
    "domain": "dev_control_programming",
    "question": "What is the main purpose of version control for control system projects?",
    "options": {
      "A": "To increase the scan speed by compressing old program versions in controller memory",
      "B": "To track each change with an author and comment so earlier versions can be restored",
      "C": "To prevent operators from changing setpoints at the HMI",
      "D": "To keep a second CPU synchronized with the primary controller"
    },
    "answer": "B",
    "explanation": "Version control records who changed what and why, and lets a team compare or roll back. It does not alter run-time performance or access to setpoints.",
    "id": 572
  },
  {
    "domain": "dev_control_programming",
    "question": "What is the key purpose of testing control logic against a simulated process model before FAT?",
    "options": {
      "A": "To find logic and sequence errors early without risk to equipment or product",
      "B": "To replace the factory acceptance test with a shorter simulation run on the vendor laptop",
      "C": "To confirm that field wiring is landed on the correct terminals",
      "D": "To prove that instruments are calibrated to their stated accuracy"
    },
    "answer": "A",
    "explanation": "Simulation lets logic and sequences be exercised safely and early. It supports but does not replace FAT, and it cannot confirm wiring or calibration of real devices.",
    "id": 573
  },
  {
    "domain": "dev_control_programming",
    "question": "A team lead schedules a peer code review before the program goes to FAT. What is the best focus for the reviewer?",
    "options": {
      "A": "Checking that the code uses the fewest rungs possible in every routine and task",
      "B": "Checking that the author has used the newest instruction set available",
      "C": "Checking the code against the functional specification and programming standard",
      "D": "Checking that comments repeat each instruction in plain words"
    },
    "answer": "C",
    "explanation": "A review should confirm the logic meets the specified behavior and follows the naming, structure and safety conventions. Minimizing rung count or restating instructions adds little.",
    "id": 574
  },
  {
    "domain": "dev_control_programming",
    "question": "Which comment style is most useful in control code for later maintainers?",
    "options": {
      "A": "Repeating the instruction in words, such as stating that a contact examines a bit",
      "B": "Describing the intent or reason for the logic, such as why a permissive exists",
      "C": "Listing the date and initials of the author on every single rung",
      "D": "Leaving comments out so the code is easier to read in the editor"
    },
    "answer": "B",
    "explanation": "Maintainers can read what an instruction does, but they cannot see why the designer included it. Intent comments capture that missing reasoning.",
    "id": 575
  },
  {
    "domain": "dev_control_programming",
    "question": "During an upset, an operator needs to know which trip started a cascade of alarms. Which logic feature supports this?",
    "options": {
      "A": "First-out annunciation, which captures the initial alarm in a sequence",
      "B": "Alarm shelving, which hides an alarm for a set period by operator choice",
      "C": "Alarm deadband, which prevents chatter around an alarm limit value",
      "D": "Alarm suppression by state, which hides alarms during a shutdown"
    },
    "answer": "A",
    "explanation": "First-out logic latches the first trip so operators can see the root event rather than the many follow-on alarms.",
    "id": 576
  },
  {
    "domain": "dev_control_programming",
    "question": "A high-level alarm repeatedly turns on and off as the level wobbles around the limit. What configuration setting best reduces this chatter?",
    "options": {
      "A": "Raise the alarm priority so it stays on the screen longer",
      "B": "Add an alarm deadband or an on-delay timer",
      "C": "Move the alarm limit to the top of the instrument range",
      "D": "Convert the analog value into a digital input at the card"
    },
    "answer": "B",
    "explanation": "A deadband or on-delay filters short crossings of the limit and stops repeated alarm cycles. Changing priority or the limit location does not remove chatter.",
    "id": 577
  },
  {
    "domain": "dev_control_programming",
    "question": "A technician proposes forcing an input on in the PLC to get past a stuck limit switch during a test. Which concern is most important?",
    "options": {
      "A": "A forced value increases the scan time for every other instruction",
      "B": "A forced value erases the retentive memory in the controller",
      "C": "A forced value overrides the real field signal and can mask a hazard",
      "D": "A forced value changes the IP address of the communication module"
    },
    "answer": "C",
    "explanation": "Forces disconnect logic from the true state of the field device. Many sites require authorization, a record and removal after the test.",
    "id": 578
  },
  {
    "domain": "dev_control_programming",
    "question": "What is a real risk of making an online edit to a running controller program?",
    "options": {
      "A": "A logic error or a mistaken change can take effect immediately on live equipment",
      "B": "The changes are lost when the programming terminal is disconnected from the controller",
      "C": "The scan time resets to zero until the program is restarted",
      "D": "The controller stops accepting new tag names until it is rebooted"
    },
    "answer": "A",
    "explanation": "Online edits act on running equipment right away, so errors can start or stop devices unexpectedly. Sites usually require a test, a backup and approval first.",
    "id": 579
  },
  {
    "domain": "dev_control_programming",
    "question": "Why should a full backup of the controller project be saved before a download of a revised program?",
    "options": {
      "A": "So the controller can run both versions at the same time during the download",
      "B": "So the compiler can skip the verification step when it builds the new code",
      "C": "So the communication drivers can reuse the old network addresses",
      "D": "So the earlier working version can be restored if the new version fails"
    },
    "answer": "D",
    "explanation": "A backup gives a known good state to return to. Without it, a failed change may leave the team unable to recover the previous behavior.",
    "id": 580
  },
  {
    "domain": "dev_control_programming",
    "question": "A function block diagram program shows a PID block with its output wired into a valve output block. What is the main advantage of this language for continuous control?",
    "options": {
      "A": "It runs faster than the other languages on every controller platform",
      "B": "It removes the need to define variables or data types in the program",
      "C": "It allows a program to be edited when the controller is stopped",
      "D": "It shows the signal flow between blocks clearly, which suits loop strategies"
    },
    "answer": "D",
    "explanation": "Function block diagrams present control strategies as connected blocks, which is easy to read for loops. Execution speed depends on the platform and not on the language.",
    "id": 581
  },
  {
    "domain": "dev_control_programming",
    "question": "A setpoint change to a PID loop causes a sudden jump in output because of the proportional term. Which option reduces this effect?",
    "options": {
      "A": "Setpoint weighting or a setpoint ramp, which softens the step response",
      "B": "Increasing the derivative time so the output moves farther at once",
      "C": "Switching the controller from reverse action to direct action",
      "D": "Removing the integral term so the output follows the error alone, with no offset"
    },
    "answer": "A",
    "explanation": "Setpoint weighting and ramps limit how much of a setpoint step reaches the proportional term, which reduces the output jump without changing disturbance rejection.",
    "id": 582
  },
  {
    "domain": "dev_control_programming",
    "question": "A loop has a long dead time compared with its time constant. Which statement describes what makes it hard to control?",
    "options": {
      "A": "The controller cannot see the effect of its action until the dead time passes",
      "B": "The process responds instantly, so the controller output keeps oscillating",
      "C": "The process gain is zero, so the output has no effect on the measurement",
      "D": "The dead time speeds up the loop, so derivative action becomes essential for stability"
    },
    "answer": "A",
    "explanation": "With long dead time the feedback is delayed, so aggressive gain leads to instability and tuning must be conservative. Special methods such as a Smith predictor can help.",
    "id": 583
  },
  {
    "domain": "dev_control_programming",
    "question": "In a program for a motor starter, which design choice best supports safe operation if the PLC loses power and restarts?",
    "options": {
      "A": "Require a new operator start command before the motor runs again",
      "B": "Design the logic so the motor restarts at once from the last retained state",
      "C": "Design the logic so the motor starts when an input changes after power-up",
      "D": "Design the logic so the outputs follow the last forced value in memory"
    },
    "answer": "A",
    "explanation": "A restart after power loss should not surprise personnel, so common practice is to require a deliberate start command unless the process specifically needs a restart.",
    "id": 584
  },
  {
    "domain": "dev_control_programming",
    "question": "A cascade loop has the secondary controller in manual. What is the usual effect on the primary controller?",
    "options": {
      "A": "The primary output has nowhere to go, so it should track to avoid windup",
      "B": "The primary controller output speeds up to compensate for the secondary loop",
      "C": "The primary controller changes its action from reverse to direct",
      "D": "The primary controller sets the valve position directly through the secondary"
    },
    "answer": "A",
    "explanation": "When the inner loop is not in cascade mode, the primary must track or initialize so it does not wind up and cause a bump on the return to cascade.",
    "id": 585
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Which TCP port does Modbus TCP use by default?",
    "options": {
      "A": "Port 4840",
      "B": "Port 44818",
      "C": "Port 502",
      "D": "Port 1883"
    },
    "answer": "C",
    "explanation": "Modbus TCP is registered on TCP port 502. Port 4840 is OPC UA, 44818 is EtherNet/IP explicit messaging, and 1883 is MQTT without encryption.",
    "id": 586
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "An engineer configures EtherNet/IP explicit messaging through a firewall. Which TCP port must the rule allow for it?",
    "options": {
      "A": "TCP port 502",
      "B": "TCP port 4840",
      "C": "TCP port 44818",
      "D": "TCP port 8883"
    },
    "answer": "C",
    "explanation": "EtherNet/IP uses TCP 44818 for explicit messaging, with UDP 2222 used for implicit I/O. Port 502 is Modbus TCP and 4840 is OPC UA.",
    "id": 587
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "An OPC UA server is installed with its default endpoint. Which TCP port does it normally listen on?",
    "options": {
      "A": "Port 502",
      "B": "Port 102",
      "C": "Port 4840",
      "D": "Port 1883"
    },
    "answer": "C",
    "explanation": "The registered port for OPC UA binary (opc.tcp) is 4840. Port 102 is used by S7 communications, and 502 by Modbus TCP.",
    "id": 588
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "A plant sends sensor data through an MQTT broker and wants the traffic encrypted. Which default port does MQTT use with TLS?",
    "options": {
      "A": "Port 1883",
      "B": "Port 8883",
      "C": "Port 4840",
      "D": "Port 443"
    },
    "answer": "B",
    "explanation": "MQTT uses 1883 for unencrypted traffic and 8883 for TLS-secured traffic.",
    "id": 589
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Which error-checking method does the Modbus RTU frame use?",
    "options": {
      "A": "An 8-bit longitudinal redundancy check (LRC)",
      "B": "A simple parity bit on the whole frame",
      "C": "A 16-bit cyclic redundancy check (CRC)",
      "D": "A 32-bit frame check sequence"
    },
    "answer": "C",
    "explanation": "Modbus RTU appends a 16-bit CRC. The LRC belongs to Modbus ASCII, and the 32-bit frame check sequence is an Ethernet feature.",
    "id": 590
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "A Modbus device reports a 32-bit floating point value. How many 16-bit registers does it occupy?",
    "options": {
      "A": "One register",
      "B": "Two registers",
      "C": "Four registers",
      "D": "Three registers"
    },
    "answer": "B",
    "explanation": "A 32-bit value needs two 16-bit registers. The word order of the pair then has to match between the device and the master.",
    "id": 591
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "A device manual lists a holding register as 40101, using the traditional notation. What address is placed in the Modbus request, assuming zero-based addressing?",
    "options": {
      "A": "101",
      "B": "40101",
      "C": "100",
      "D": "4101"
    },
    "answer": "C",
    "explanation": "The leading 4 marks holding registers and the numbering starts at 1, so 40101 is the 101st register, which is address 100 in the request. Using 101 is an off-by-one error.",
    "id": 592
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "A float read over Modbus shows a huge, meaningless number although both registers are read correctly. What is the most likely cause?",
    "options": {
      "A": "The word or byte order does not match the master's setting",
      "B": "The baud rate of the network is too low for this poll cycle",
      "C": "The firewall is blocking the second register read request",
      "D": "The device is using the wrong TCP port number for replies"
    },
    "answer": "A",
    "explanation": "Registers that arrive correctly but decode wrongly point to a swapped order. A wrong baud rate or a blocked port would give no data or errors.",
    "id": 593
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "On an RS-485 multidrop network, where should the 120 ohm terminating resistors be placed?",
    "options": {
      "A": "At the two physical ends of the trunk cable",
      "B": "At each device drop along the trunk cable",
      "C": "At the master end of the trunk cable",
      "D": "At the electrical midpoint of the trunk cable"
    },
    "answer": "A",
    "explanation": "Termination matches the cable impedance at the ends of the line. A resistor at every drop or at the middle distorts the signal.",
    "id": 594
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "A Modbus RTU request of 8 bytes is sent at 9,600 baud, with 11 bits per character. About how long does it take to transmit the request?",
    "options": {
      "A": "About 6.7 ms",
      "B": "About 9.2 ms",
      "C": "About 7.3 ms",
      "D": "About 18.3 ms"
    },
    "answer": "B",
    "explanation": "8 characters x 11 bits = 88 bits, and 88 / 9,600 = 0.0092 s, or about 9.2 ms. Using 8 bits per character gives 6.7 ms, which leaves out the start, parity, and stop bits.",
    "id": 595
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "A master polls 20 slave devices one after another. Each exchange takes 40 ms including the response. What is the shortest time before a given device is polled again?",
    "options": {
      "A": "40 ms",
      "B": "800 ms",
      "C": "20 ms",
      "D": "400 ms"
    },
    "answer": "B",
    "explanation": "20 devices x 40 ms = 800 ms for a complete scan cycle. A faster update is not possible without polling fewer devices or running a second channel.",
    "id": 596
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "An analog tag has a deadband of 0.5 percent of span on a communication driver. What is the effect?",
    "options": {
      "A": "The value is rounded to the nearest half percent on the HMI screen",
      "B": "A new value is sent when it changes by over 0.5 percent of span",
      "C": "The device is polled once each 0.5 seconds on the network",
      "D": "The value is clamped to a maximum of 0.5 percent of span"
    },
    "answer": "B",
    "explanation": "Deadband suppresses updates for small changes and so reduces traffic. It is a reporting filter, not a poll interval or a clamp.",
    "id": 597
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "A 16-bit raw input has a range of 0 to 32,767 counts representing 0 to 150 psi. What pressure does a raw value of 16,384 represent?",
    "options": {
      "A": "About 75 psi",
      "B": "About 50 psi",
      "C": "About 150 psi",
      "D": "About 37.5 psi"
    },
    "answer": "A",
    "explanation": "16,384 / 32,767 is about 0.5, and 0.5 x 150 psi = 75 psi. The scaling is linear from zero.",
    "id": 598
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Which OPC UA security mode gives both message integrity and confidentiality between client and server?",
    "options": {
      "A": "No protection applied",
      "B": "Sign without encryption",
      "C": "Anonymous login",
      "D": "SignAndEncrypt"
    },
    "answer": "D",
    "explanation": "SignAndEncrypt uses certificates to sign and encrypt messages. Sign protects integrity only, and None provides no protection.",
    "id": 599
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Why is classic OPC (based on COM and DCOM) hard to use across firewalls?",
    "options": {
      "A": "It uses dynamic ports and host security settings that are hard to filter",
      "B": "It uses a single fixed port that most firewalls keep reserved for other uses",
      "C": "It is encrypted with keys that firewalls cannot inspect or read",
      "D": "It requires a separate physical cable for each client connection"
    },
    "answer": "A",
    "explanation": "DCOM opens a range of dynamic ports and depends on host security settings, which is why OPC UA, with its single endpoint, replaced it for cross-zone links.",
    "id": 600
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "During development of a gateway tag list, which practice reduces mapping errors between systems?",
    "options": {
      "A": "Different names in each system to avoid confusion between the vendors",
      "B": "Short names created as each tag is needed",
      "C": "Names based on the order tags were added",
      "D": "A structured naming convention with one master tag list for every address"
    },
    "answer": "D",
    "explanation": "A consistent naming convention and a single source for mapping keep addresses, scaling and descriptions aligned between systems.",
    "id": 601
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "A safety instrumented function needs a temporary bypass during maintenance. Which control is the best practice?",
    "options": {
      "A": "A documented, time-limited bypass with authorization and an alarm",
      "B": "A verbal agreement between two operators on the current shift",
      "C": "A program force left in place until the next planned shutdown",
      "D": "A jumper installed in the field cabinet by the technician on duty"
    },
    "answer": "A",
    "explanation": "Bypasses weaken protection, so they need authorization, limited time, indication to operators, and removal check. Informal forcing leaves the risk unmanaged.",
    "id": 602
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "According to good practice under IEC 61511, how should a safety instrumented system relate to the basic process control system?",
    "options": {
      "A": "It shares the BPCS controller to reduce hardware and licensing cost",
      "B": "It is programmed in the BPCS and watched by a separate monitor",
      "C": "It is kept independent of the BPCS as far as practical",
      "D": "It uses BPCS sensors for the safety functions to ensure agreement"
    },
    "answer": "C",
    "explanation": "Independence limits common cause failure, so the SIS uses its own logic solver, and ideally its own sensors and final elements.",
    "id": 603
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "An engineer needs to force an input in a safety logic solver during a test. What is the correct control?",
    "options": {
      "A": "Apply the force and trust the engineer to remove it afterward",
      "B": "Use a written procedure with authorization and a removal check",
      "C": "Apply the force from the operator workstation to save test time",
      "D": "Use the force and leave it out of the test record"
    },
    "answer": "B",
    "explanation": "Forces change the protection that the SIS gives, so they are controlled by procedure, visible, and checked off when removed.",
    "id": 604
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Which feature on many PLCs helps prevent unauthorized program changes by operators at the panel?",
    "options": {
      "A": "A larger memory card inside the processor module",
      "B": "A faster scan time set in the project settings",
      "C": "A keyswitch that holds the controller in RUN",
      "D": "A second Ethernet port with a different address"
    },
    "answer": "C",
    "explanation": "A mode keyswitch in RUN stops program downloads and edits from the front panel. Memory size, scan time, and extra ports do not restrict changes.",
    "id": 605
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Which design uses role-based access control for an HMI?",
    "options": {
      "A": "Users log in with a single shared account to save time",
      "B": "Operators acknowledge, engineers edit limits, admins add users",
      "C": "Users can change settings once they have logged in to the HMI",
      "D": "Users get rights according to the order in which they log in"
    },
    "answer": "B",
    "explanation": "Role-based control grants rights by job function and applies least privilege so that no account has more access than its duties need.",
    "id": 606
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Why are individual accounts preferred to a shared 'operator' account?",
    "options": {
      "A": "They remove the need for a password policy on the HMI stations",
      "B": "They allow faster logins during an alarm flood",
      "C": "They reduce the number of licenses needed",
      "D": "They support accountability by linking each action to a person"
    },
    "answer": "D",
    "explanation": "Audit trails are only useful if actions are tied to named users. Shared accounts hide who did what.",
    "id": 607
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "A vendor needs remote access to a PLC for support. Which approach is most consistent with good security practice?",
    "options": {
      "A": "A permanent open port on the PLC network firewall for the vendor to use",
      "B": "A modem left connected and powered up on the control network",
      "C": "A shared password written on the label of the cabinet door",
      "D": "Access through a jump host in the DMZ with multi-factor authentication and logging"
    },
    "answer": "D",
    "explanation": "A controlled entry point with strong authentication and logs limits exposure. Permanent open paths and shared passwords raise the risk.",
    "id": 608
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Why should a patch for a control system be tested before wide deployment?",
    "options": {
      "A": "It may affect compatibility with controllers, drivers, or applications on the live system",
      "B": "It replaces the need for a backup of the whole system image",
      "C": "It gives the patch a permanent digital signature from the vendor",
      "D": "It resets every user password to the vendor default values on each station"
    },
    "answer": "A",
    "explanation": "Patches can break vendor-supported combinations, so they are checked on an offline or test system and approved by the vendor before release.",
    "id": 609
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Which security control lets only approved programs run on an HMI workstation?",
    "options": {
      "A": "Signature-based scanning",
      "B": "Disk defragmentation",
      "C": "Screen saver locking",
      "D": "Application whitelisting"
    },
    "answer": "D",
    "explanation": "Application whitelisting blocks unlisted executables, which suits fixed-function control workstations. Scanning relies on known signatures.",
    "id": 610
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Under ISA/IEC 62443, data between the control network and the enterprise network is often exchanged through",
    "options": {
      "A": "a DMZ with firewalls on both sides",
      "B": "a direct link from a controller to a business server",
      "C": "a shared flat network with a single switch carrying the traffic",
      "D": "a wireless bridge on the control network"
    },
    "answer": "A",
    "explanation": "A DMZ separates zones and limits conduits, so no direct connection runs between control and enterprise networks.",
    "id": 611
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "In ISA/IEC 62443-3-3, a target of security level 2 (SL 2) is described as protection against",
    "options": {
      "A": "accidental violation by a trusted employee or contractor on site",
      "B": "violation by a sophisticated attack using high resources and skills",
      "C": "intentional violation using simple means and low motivation",
      "D": "violation by a national agency with specialized skills and funding"
    },
    "answer": "C",
    "explanation": "SL 1 covers casual or coincidental violation, SL 2 simple means and low motivation, SL 3 sophisticated means, and SL 4 extended resources and high motivation.",
    "id": 612
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Which item is NOT one of the seven foundational requirements of ISA/IEC 62443?",
    "options": {
      "A": "Restricted data flow between zones",
      "B": "Cost optimization of the schedule",
      "C": "Timely response to events and incidents",
      "D": "Resource availability under attack"
    },
    "answer": "B",
    "explanation": "The seven FRs are identification and authentication control, use control, system integrity, data confidentiality, restricted data flow, timely response to events, and resource availability.",
    "id": 613
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "What is the best default configuration of a firewall between control zones?",
    "options": {
      "A": "Deny all traffic, then allow documented conduits",
      "B": "Allow traffic by default, then block known bad addresses",
      "C": "Allow outgoing traffic of every kind from control devices",
      "D": "Allow management traffic from addresses outside the site"
    },
    "answer": "A",
    "explanation": "Default-deny with explicit allow rules keeps the conduits small and documented. Default-allow leaves unknown paths open.",
    "id": 614
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Hardening a new controller before commissioning should include",
    "options": {
      "A": "leaving the default services switched on for vendor access",
      "B": "enabling the available protocols to ease later changes",
      "C": "sharing one default password among the devices on the site",
      "D": "disabling unused ports and services and changing default credentials"
    },
    "answer": "D",
    "explanation": "Removing what is not needed and changing defaults reduces the attack surface. Leaving defaults gives easy entry.",
    "id": 615
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "A safety function is assigned SIL 2 in low demand mode. What is the required range of average probability of failure on demand (PFDavg)?",
    "options": {
      "A": "From 10^-2 up to below 10^-1",
      "B": "From 10^-4 up to below 10^-3",
      "C": "From 10^-5 up to below 10^-4",
      "D": "From 10^-3 up to below 10^-2"
    },
    "answer": "D",
    "explanation": "SIL 2 in low demand mode corresponds to PFDavg between 0.001 and 0.01, a risk reduction factor of 100 to 1,000.",
    "id": 616
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "A safety function requires a risk reduction factor of between 1,000 and 10,000. Which SIL does this match in low demand mode?",
    "options": {
      "A": "SIL 3",
      "B": "SIL 1",
      "C": "SIL 2",
      "D": "SIL 4"
    },
    "answer": "A",
    "explanation": "SIL 3 has PFDavg from 10^-4 to below 10^-3, a risk reduction factor of 1,000 to 10,000. SIL 4 starts at 10,000.",
    "id": 617
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Before changing a controller program, what should the developer do to allow an exact rollback?",
    "options": {
      "A": "Overwrite the old file with the newly changed version of it",
      "B": "Print the logic and file it with other drawings",
      "C": "Ask the operator to remember the old setpoints",
      "D": "Save a versioned baseline of the current program and record the change"
    },
    "answer": "D",
    "explanation": "A saved, versioned baseline and a change record enable comparison and quick recovery. Overwriting removes the rollback point.",
    "id": 618
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Why do control systems send logs to a central log server?",
    "options": {
      "A": "To increase the processing speed of the controller CPU modules",
      "B": "To keep an audit trail that cannot be altered by a compromised device",
      "C": "To reduce the amount of network cabling needed",
      "D": "To remove the need for alarm management"
    },
    "answer": "B",
    "explanation": "Central logging preserves event records away from the source device, which supports investigation and compliance.",
    "id": 619
  },
  {
    "domain": "dev_comms_safety_security",
    "question": "Which Modbus function code is used to read holding registers?",
    "options": {
      "A": "Function code 01",
      "B": "Function code 04",
      "C": "Function code 03",
      "D": "Function code 06"
    },
    "answer": "C",
    "explanation": "Function code 03 reads holding registers. Code 01 reads coils, 04 reads input registers, and 06 writes a single holding register.",
    "id": 620
  },
  {
    "domain": "dev_reviews_fat",
    "question": "A control system integrator completes programming and the owner's team visits the integrator's facility to run documented tests against the functional specification before shipment. What is this activity?",
    "options": {
      "A": "A feasibility review, done in the first phase",
      "B": "A site acceptance test (SAT), done in the Deployment phase",
      "C": "A factory acceptance test (FAT), done in Development",
      "D": "A management of change review, done in Operation"
    },
    "answer": "C",
    "explanation": "Testing at the vendor's facility against the specification before shipment is the FAT. SAT is done on site after installation.",
    "id": 621
  },
  {
    "domain": "dev_reviews_fat",
    "question": "Which item is a required element of a well-formed FAT test case?",
    "options": {
      "A": "A sales summary of similar projects the vendor has done",
      "B": "A stated test step with the expected result and pass or fail criterion",
      "C": "The tester's travel plan for the days of the test",
      "D": "A list of vendor discounts and payment terms for the equipment under test"
    },
    "answer": "B",
    "explanation": "Each test case defines what is done, what should happen and how success is judged so results can be recorded objectively.",
    "id": 622
  },
  {
    "domain": "dev_reviews_fat",
    "question": "A test plan for the control system is being finalized. Which content is most appropriate to include?",
    "options": {
      "A": "A list of competitor products and the reasons they were not selected",
      "B": "Scope, environment, roles, schedule, entry and exit criteria, and deviation handling",
      "C": "The operator training certificates and the shift roster for the site staff",
      "D": "The final invoice, the payment dates and the warranty terms agreed for the whole project"
    },
    "answer": "B",
    "explanation": "A test plan describes how and when testing is done, by whom and under what rules. Commercial and unrelated records do not belong.",
    "id": 623
  },
  {
    "domain": "dev_reviews_fat",
    "question": "During FAT a tester finds that a pump start permissive differs from the approved functional specification. The correct action is to:",
    "options": {
      "A": "Mark it as passed since the pump does run in the end",
      "B": "Fix the code quietly and continue without noting the change",
      "C": "Record it as a deviation, assign an owner, correct it with approval, and retest",
      "D": "Delete the test step from the procedure and note that it is not applicable here"
    },
    "answer": "C",
    "explanation": "A difference from the approved specification is a deviation that is logged, resolved through approval and verified by retest. Silent changes destroy traceability.",
    "id": 624
  },
  {
    "domain": "dev_reviews_fat",
    "question": "Why are I/O simulators or loop-back devices often used in FAT?",
    "options": {
      "A": "They remove the need for a later site acceptance test on the installed system",
      "B": "They replace the written test procedures with a standard set of expected results",
      "C": "They let the system be tested with signals before field devices are installed",
      "D": "They shorten the time the HMI takes to start up during the test"
    },
    "answer": "C",
    "explanation": "Simulators inject and read signals so logic, graphics and alarms can be tested without the real field wiring. SAT is still needed.",
    "id": 625
  },
  {
    "domain": "dev_reviews_fat",
    "question": "A requirements traceability matrix is updated during FAT. What does it show?",
    "options": {
      "A": "The salary range and working hours of each test engineer on the project team",
      "B": "Each requirement linked to the test case that verified it, with the result",
      "C": "The shipping weight of each cabinet in the system",
      "D": "The color of each object on the HMI displays"
    },
    "answer": "B",
    "explanation": "Traceability confirms that every requirement has been tested and what the result was.",
    "id": 626
  },
  {
    "domain": "dev_reviews_fat",
    "question": "Before FAT begins, a test readiness review is held. What is its main purpose?",
    "options": {
      "A": "To approve the final payment to the integrator for the work that was completed",
      "B": "To confirm software, hardware, procedures and test equipment are ready",
      "C": "To select the supplier of the field devices",
      "D": "To train the operators on the plant process"
    },
    "answer": "B",
    "explanation": "A readiness review checks that prerequisites are met so that testing is productive and not interrupted by missing items.",
    "id": 627
  },
  {
    "domain": "dev_reviews_fat",
    "question": "After a defect is corrected during FAT, the software is changed in 3 of 40 function blocks. Which approach to retesting is most appropriate?",
    "options": {
      "A": "Retest the HMI graphics, since those are the part most operators will notice",
      "B": "Skip retesting because the change was small and local to a single function block of code",
      "C": "Retest the corrected items and run regression tests on functions that could be affected",
      "D": "Retest the network cabling and the HMI graphics, since users see those first"
    },
    "answer": "C",
    "explanation": "A fix can break related logic, so the changed items and potentially affected functions are retested.",
    "id": 628
  },
  {
    "domain": "dev_reviews_fat",
    "question": "A peer review of the PLC program is planned. Which practice makes the review most effective?",
    "options": {
      "A": "Review the section chosen by the programmer and approve the rest by default",
      "B": "Ask the original programmer to review the work alone and sign the record",
      "C": "Use a checklist covering naming, safety logic, comments, error handling and standards",
      "D": "Review the code after the plant has started production, when real operating data exists"
    },
    "answer": "C",
    "explanation": "A checklist and an independent reviewer give coverage and objectivity. Self review and late review reduce value.",
    "id": 629
  },
  {
    "domain": "dev_reviews_fat",
    "question": "Which of the following should be completed before the configuration is frozen for FAT?",
    "options": {
      "A": "Internal testing and review of the application, with known defects logged",
      "B": "Delivery of the as-built documents to the owner after start-up",
      "C": "Completion of operator training at the site",
      "D": "Final site acceptance sign-off by the owner"
    },
    "answer": "A",
    "explanation": "A freeze point means the tested software is a known version. Internal testing and defect logging come first. The other items occur later.",
    "id": 630
  },
  {
    "domain": "dev_reviews_fat",
    "question": "A FAT report lists 12 punch list items. 3 are classified as critical. What is the usual rule for shipment?",
    "options": {
      "A": "The items are closed after shipment at the vendor's convenience and a date to be set",
      "B": "Critical items are closed before shipment, minor items go to site under a plan",
      "C": "Shipment is approved by the vendor with no review of the items",
      "D": "The items are ignored since the FAT is already complete"
    },
    "answer": "B",
    "explanation": "Critical items affect safe or correct operation and are normally resolved before release, while minor items can be tracked and closed later by agreement.",
    "id": 631
  },
  {
    "domain": "dev_reviews_fat",
    "question": "The owner wants proof that the system responds correctly when a communication link between two controllers is lost. Which type of test covers this?",
    "options": {
      "A": "A fault injection test that disconnects the link and verifies the defined behavior",
      "B": "A review of the graphic colors and layout on the HMI displays",
      "C": "A test of the shipping container and the packing used for the cabinets before they leave",
      "D": "A review of the project schedule with the team and the sponsor"
    },
    "answer": "A",
    "explanation": "Fault injection tests the response to failures such as lost communication and confirms that the system goes to the specified state.",
    "id": 632
  },
  {
    "domain": "dev_reviews_fat",
    "question": "What is the best way to verify an alarm on high temperature during FAT?",
    "options": {
      "A": "Read the alarm table and sign the test sheet without running a test",
      "B": "Wait for the real plant to exceed the limit before signing the test",
      "C": "Change the limit to match the simulated value and confirm the alarm appears",
      "D": "Simulate the input above the limit and check the annunciation, priority and acknowledgment"
    },
    "answer": "D",
    "explanation": "A functional test applies the condition and checks the whole alarm behavior. Reading a table is not verification, and changing the limit alters the design.",
    "id": 633
  },
  {
    "domain": "dev_reviews_fat",
    "question": "Who should normally witness and sign FAT test results for acceptance?",
    "options": {
      "A": "The integrator's sales manager, who negotiated the contract",
      "B": "Authorized representatives of the owner and the integrator",
      "C": "A visitor from another plant who attended the demonstration",
      "D": "The supplier's shipping coordinator, who arranges the delivery"
    },
    "answer": "B",
    "explanation": "Both parties sign to show agreement on the results. Sales or shipping staff and visitors are not authorized for acceptance.",
    "id": 634
  },
  {
    "domain": "dev_reviews_fat",
    "question": "A programmer finds that tag names in the controller differ from the P&ID tag names. At which review is this most appropriately checked?",
    "options": {
      "A": "The warranty review held at the end of the first year of operation",
      "B": "The budget review held during the feasibility study for the project sponsor",
      "C": "The shipping inspection carried out before the cabinets leave the integrator facility for site",
      "D": "A stakeholder or peer review that compares the configuration with the design documents"
    },
    "answer": "D",
    "explanation": "Tag consistency between code and design documents is checked in design-to-code reviews during Development.",
    "id": 635
  },
  {
    "domain": "dev_reviews_fat",
    "question": "In which situation should a FAT be repeated in whole or in part?",
    "options": {
      "A": "When the vendor changes the packaging used for shipping the control cabinets to the site",
      "B": "When changes after the FAT affect tested functions and are not covered by a retest",
      "C": "When the project manager moves to another office during the test period",
      "D": "When the vendor updates the HMI wallpaper and fonts on the workstation"
    },
    "answer": "B",
    "explanation": "If functional changes occur after a FAT, the affected tests should be repeated to maintain confidence in the system.",
    "id": 636
  },
  {
    "domain": "dev_reviews_fat",
    "question": "A test engineer executes a test step and gets a result that is slightly different from the expected value, within the stated tolerance of 1 percent. How should it be recorded?",
    "options": {
      "A": "As a pass, with the actual value and the tolerance noted",
      "B": "As not applicable since the value differs",
      "C": "As a fail because the value is not identical",
      "D": "As a deviation that needs a new specification written by the vendor"
    },
    "answer": "A",
    "explanation": "If the result is within the tolerance in the acceptance criterion, it passes. Recording the actual value gives evidence.",
    "id": 637
  },
  {
    "domain": "dev_reviews_fat",
    "question": "Which document defines how deviations found during FAT are classified, tracked and closed?",
    "options": {
      "A": "The purchase order for the hardware",
      "B": "The marketing brochure for the control system hardware line",
      "C": "The operator's logbook from the plant",
      "D": "The test plan or the deviation management procedure it references"
    },
    "answer": "D",
    "explanation": "The test plan, or the quality procedure it references, sets classification, ownership and closure rules for deviations.",
    "id": 638
  },
  {
    "domain": "dev_reviews_fat",
    "question": "The owner requests a new function during FAT that was not in the specification. What should happen?",
    "options": {
      "A": "Treat it as a change request and assess scope, cost and schedule first",
      "B": "Reject the request without discussing it with the owner or the sponsor",
      "C": "Add it after shipping without telling the project team about the change",
      "D": "Add it immediately because the owner asked for it during the test"
    },
    "answer": "A",
    "explanation": "New functions are changes in scope and go through change control to protect cost, schedule and traceability.",
    "id": 639
  },
  {
    "domain": "dev_reviews_fat",
    "question": "What is the main objective of a functional acceptance test of the HMI?",
    "options": {
      "A": "To verify that navigation, displays, controls and alarms operate as specified",
      "B": "To measure the electrical resistance of the field cables and grounding",
      "C": "To confirm the weight and dimensions of the cabinets before shipment",
      "D": "To calibrate the field instruments against a traceable reference standard on site"
    },
    "answer": "A",
    "explanation": "A functional HMI test checks that operators can see, control and respond as designed.",
    "id": 640
  },
  {
    "domain": "dev_reviews_fat",
    "question": "A test log entry reads 'OK' with no date, tester name or test case number. Why is this a problem?",
    "options": {
      "A": "It uses too few characters for the test database to store the entry",
      "B": "It makes the HMI respond more slowly when commands are sent to it",
      "C": "It lacks traceable evidence linking the result to a person, a time and a test case",
      "D": "It increases the cost of the cables and the labor used in the project"
    },
    "answer": "C",
    "explanation": "Test records must identify what was tested, by whom and when to serve as evidence for acceptance and audits.",
    "id": 641
  },
  {
    "domain": "dev_reviews_fat",
    "question": "What does a configuration baseline include for a FAT release?",
    "options": {
      "A": "Software versions, firmware, configuration files and documents of the tested system",
      "B": "The names of the staff who attended the test and their job titles",
      "C": "The price of each component and the labor hours spent on the cabinets",
      "D": "A list of vendors that were not selected and the reasons why"
    },
    "answer": "A",
    "explanation": "A baseline identifies exactly what was tested so later versions can be compared and the tested state restored.",
    "id": 642
  },
  {
    "domain": "dev_reviews_fat",
    "question": "Which test checks that an operator command results in the correct motor start with all interlocks considered?",
    "options": {
      "A": "A functional logic test of the motor module, including permissives and interlocks",
      "B": "A visual inspection of the motor paint finish and the nameplate data",
      "C": "A review of the project budget with the sponsor before shipment",
      "D": "A check of the HMI screen resolution settings and the display sizes"
    },
    "answer": "A",
    "explanation": "Functional testing exercises the logic with permissives and interlocks to confirm the correct response.",
    "id": 643
  },
  {
    "domain": "dev_reviews_fat",
    "question": "Which statement about test equipment used in FAT is correct?",
    "options": {
      "A": "It is replaced after each test whether it is needed or not",
      "B": "It may be uncalibrated when the test is internal",
      "C": "It needs no records since the results are visual",
      "D": "It is calibrated and traceable, and the calibration status is recorded"
    },
    "answer": "D",
    "explanation": "Results are credible only if the instruments that produce them are calibrated and the status is documented.",
    "id": 644
  },
  {
    "domain": "dev_reviews_fat",
    "question": "A safety logic function is modified after the FAT started. Which additional step is appropriate?",
    "options": {
      "A": "Release it since safety logic is not affected by changes made after the FAT starts",
      "B": "Accept the change without further review since the code looks the same",
      "C": "Discuss the change with the HMI designer and release it after that meeting",
      "D": "Re-verify the safety function through its test cases and update the documentation"
    },
    "answer": "D",
    "explanation": "Safety logic changes need independent verification and document updates so the safety integrity is not compromised.",
    "id": 645
  },
  {
    "domain": "dev_reviews_fat",
    "question": "During stakeholder review of the HMI, operators say the overview screen is hard to read because of bright colors for normal states. Which guidance supports a change?",
    "options": {
      "A": "ISA-95 integration levels, using bright colors for each value",
      "B": "IEC 61511 rules, using a flashing background for the normal states of each process unit",
      "C": "ISA-88 batch rules, using red text for the names",
      "D": "ISA-101 principles, using muted normal states and bright colors for abnormal conditions"
    },
    "answer": "D",
    "explanation": "ISA-101 and high performance HMI practice recommend a calm display for normal operation so abnormal conditions stand out.",
    "id": 646
  },
  {
    "domain": "dev_reviews_fat",
    "question": "In a FAT, tests of the historian confirm that a tag logged every 5 seconds produces how many samples in 10 minutes?",
    "options": {
      "A": "120 samples",
      "B": "12 samples",
      "C": "200 samples",
      "D": "60 samples"
    },
    "answer": "A",
    "explanation": "10 minutes is 600 seconds, and 600 / 5 = 120 samples.",
    "id": 647
  },
  {
    "domain": "dev_reviews_fat",
    "question": "What is an exit criterion for a FAT?",
    "options": {
      "A": "A statement from the team that the test has gone on long enough",
      "B": "A condition set in advance, such as critical tests passed and deviations closed",
      "C": "The date the vendor wants to ship, whatever the results of the test",
      "D": "A request from the vendor that the FAT be shortened to save cost"
    },
    "answer": "B",
    "explanation": "Exit criteria are objective conditions set in advance that determine when testing is complete.",
    "id": 648
  },
  {
    "domain": "dev_reviews_fat",
    "question": "A FAT shows that the system supports a failover from the primary server to the standby in 8 seconds. The requirement states a maximum of 30 seconds. What is the result?",
    "options": {
      "A": "Fail, since a failover should be instant",
      "B": "Not testable, since a failover cannot be measured",
      "C": "Pass, since 8 seconds is within the 30 second maximum",
      "D": "Fail, since 8 seconds is not the same as the 30 seconds stated"
    },
    "answer": "C",
    "explanation": "The requirement sets a maximum, and the measured time is within it, so the test passes.",
    "id": 649
  },
  {
    "domain": "dev_reviews_fat",
    "question": "After FAT the integrator sends a revised program with some unmentioned changes. What is the main problem?",
    "options": {
      "A": "The controller will run the revised program more slowly than the version that was tested",
      "B": "The HMI screens will lose their colors when the revised program is loaded",
      "C": "The network cabling will have to be changed to match the new program",
      "D": "The tested baseline is no longer known, and the changes cannot be verified or traced"
    },
    "answer": "D",
    "explanation": "Untracked changes break configuration control and invalidate the evidence from the test.",
    "id": 650
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A 4-20 mA transmitter output is at 50 percent of span. What current should a technician measure in the loop?",
    "options": {
      "A": "10 mA, because half of the 20 mA maximum is 10 mA",
      "B": "8 mA, because 50 percent of the 16 mA span is 8 mA",
      "C": "14 mA, because the midpoint of 8 and 20 mA is 14 mA",
      "D": "12 mA, since 4 mA plus half of the 16 mA span is 12 mA"
    },
    "answer": "D",
    "explanation": "The 4-20 mA signal has a live zero at 4 mA, so 50 percent is 4 + 0.5 x 16 = 12 mA. Taking half of 20 mA ignores the offset.",
    "id": 651
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A pressure transmitter is ranged 0 to 200 psi and the loop current is 14 mA. What pressure does it represent?",
    "options": {
      "A": "140 psi",
      "B": "70 psi",
      "C": "125 psi",
      "D": "100 psi"
    },
    "answer": "C",
    "explanation": "Percent of span = (14 - 4) / 16 = 62.5 percent, and 62.5 percent of 200 psi is 125 psi. Using 14/20 gives 140 psi, which ignores the 4 mA offset.",
    "id": 652
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A temperature transmitter is ranged minus 50 to 150 degrees C. During a loop check the current is 8 mA. What temperature should the control system show?",
    "options": {
      "A": "50 degrees C",
      "B": "0 degrees C",
      "C": "25 degrees C",
      "D": "minus 25 degrees C"
    },
    "answer": "B",
    "explanation": "8 mA is (8 - 4) / 16 = 25 percent of span. The span is 200 degrees, so 25 percent is 50 degrees above the minimum of minus 50, giving 0 degrees C.",
    "id": 653
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A 250 ohm precision resistor converts a 4-20 mA signal to a voltage at an input card. What voltage appears at 12 mA?",
    "options": {
      "A": "2.4 V",
      "B": "5.0 V",
      "C": "3.0 V",
      "D": "1.0 V"
    },
    "answer": "C",
    "explanation": "V = I x R = 0.012 A x 250 ohm = 3.0 V. The range is 1 V at 4 mA to 5 V at 20 mA.",
    "id": 654
  },
  {
    "domain": "dep_inspection_sat",
    "question": "What is the main purpose of a loop check during installation inspection?",
    "options": {
      "A": "To prove each signal path has the right tag, direction, and scaling",
      "B": "To tune the controller so that the process variable follows the setpoint",
      "C": "To test the safety integrity level of the final element in the loop",
      "D": "To measure the earth resistance of the instrument ground bar"
    },
    "answer": "A",
    "explanation": "A loop check confirms the end-to-end signal path. Tuning, SIL verification, and earth testing are separate activities.",
    "id": 655
  },
  {
    "domain": "dep_inspection_sat",
    "question": "During calibration of a pressure transmitter, which test points are used so that both accuracy and hysteresis can be seen?",
    "options": {
      "A": "0 and 100 percent of span, taken in the upscale direction",
      "B": "0, 25, 50, 75, and 100 percent of span, upscale and downscale",
      "C": "50 percent of span, repeated three times in the same direction",
      "D": "0, 50, and 100 percent of span, taken in the downscale direction"
    },
    "answer": "B",
    "explanation": "A five-point check run both upscale and downscale shows linearity and hysteresis. Fewer points or one direction hide errors.",
    "id": 656
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A technician records instrument readings before making any adjustment. These readings are called",
    "options": {
      "A": "as-built data",
      "B": "as-left data",
      "C": "as-found data",
      "D": "baseline data"
    },
    "answer": "C",
    "explanation": "As-found data documents how the instrument performed before adjustment. As-left data is recorded after calibration, and as-built refers to drawings.",
    "id": 657
  },
  {
    "domain": "dep_inspection_sat",
    "question": "Which accuracy relationship is generally recommended between the calibration standard and the instrument being calibrated?",
    "options": {
      "A": "The standard should be about equal in accuracy to the instrument",
      "B": "The standard should be about 2 times less accurate than the instrument",
      "C": "The standard should be at least 4 times as accurate as the device",
      "D": "The standard should be chosen by price rather than accuracy"
    },
    "answer": "C",
    "explanation": "A test accuracy ratio of 4:1 or better keeps the standard's uncertainty small compared with the tolerance of the device being checked.",
    "id": 658
  },
  {
    "domain": "dep_inspection_sat",
    "question": "On an analog instrument cable with an overall shield, where is the shield normally grounded to prevent ground loops?",
    "options": {
      "A": "At both ends of the cable run and at each junction box along it",
      "B": "At the field device end, with the cabinet end left open",
      "C": "At a point about midway along the length of the cable run",
      "D": "At one end, usually the control room or marshalling end"
    },
    "answer": "D",
    "explanation": "Grounding a shield at one end avoids a ground loop current path while still giving protection. Multiple grounding points create loops.",
    "id": 659
  },
  {
    "domain": "dep_inspection_sat",
    "question": "Before using a megohmmeter to test cable insulation resistance, what step is required?",
    "options": {
      "A": "Energize the cable to its normal operating voltage",
      "B": "Connect the cable shield to the 24 V instrument supply",
      "C": "Disconnect field instruments and I/O modules",
      "D": "Short the conductors together at the field junction box"
    },
    "answer": "C",
    "explanation": "A high test voltage can damage electronic equipment, so devices are disconnected first, and the cable is isolated and de-energized.",
    "id": 660
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A grounding inspector measures the resistance of an earth electrode with the fall-of-potential method. What is being determined?",
    "options": {
      "A": "The resistance between the electrode and remote earth",
      "B": "The shield continuity between two adjacent junction boxes",
      "C": "The loop resistance of a 4-20 mA signal circuit and its load",
      "D": "The insulation resistance of an installed power cable run"
    },
    "answer": "A",
    "explanation": "The fall-of-potential method uses probes placed in the soil to measure the resistance of the electrode to true earth.",
    "id": 661
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A control valve is stroke tested during installation inspection. What should be verified?",
    "options": {
      "A": "That the valve body material matches the pipe schedule on the drawing",
      "B": "That the positioner tag number matches the line number on the P&ID",
      "C": "That travel follows the command and the valve takes its fail position",
      "D": "That the measured flow rate is within 10 percent of the design value"
    },
    "answer": "C",
    "explanation": "A stroke test confirms positioner calibration and the fail action. Material and tag checks are visual, and flow performance is checked later.",
    "id": 662
  },
  {
    "domain": "dep_inspection_sat",
    "question": "An air-to-open control valve loses its instrument air supply. What does it do?",
    "options": {
      "A": "It stays in its last position until the air supply is restored",
      "B": "It opens fully to protect the process because the spring pushes it open",
      "C": "It moves to the 50 percent open position to balance flow",
      "D": "It goes to the closed position because its spring closes it"
    },
    "answer": "D",
    "explanation": "Air-to-open means air pressure opens the valve and the spring closes it, so loss of air gives a fail-closed action.",
    "id": 663
  },
  {
    "domain": "dep_inspection_sat",
    "question": "What best describes a site acceptance test (SAT)?",
    "options": {
      "A": "A test of the control program at the vendor's facility with simulated I/O",
      "B": "A review of the project cost estimate against actual spending",
      "C": "A test at the installed site using real wiring and utilities",
      "D": "A paper review of design documents before equipment is ordered"
    },
    "answer": "C",
    "explanation": "SAT proves the installed system works in its real environment. Testing at the vendor with simulated I/O is the factory acceptance test.",
    "id": 664
  },
  {
    "domain": "dep_inspection_sat",
    "question": "Which activities should be complete before functional SAT of sequences and interlocks begins?",
    "options": {
      "A": "Operator training sign-off and handover of manuals",
      "B": "Mechanical completion, power-up, and loop checks",
      "C": "Final plant performance guarantee testing at full rate",
      "D": "Closing out the warranty period with the supplier"
    },
    "answer": "B",
    "explanation": "Functional tests rely on installed, powered, and verified field devices. Training, performance guarantees, and warranty closure come later.",
    "id": 665
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A punch list item prevents safe start-up of the unit. Which category should it receive?",
    "options": {
      "A": "A low-priority item deferred to the warranty period",
      "B": "An item moved to the lessons learned register",
      "C": "A high-priority item closed before commissioning",
      "D": "A cosmetic item corrected at the next shutdown"
    },
    "answer": "C",
    "explanation": "Items that affect safety or operation are held until closed. Minor cosmetic items can be deferred.",
    "id": 666
  },
  {
    "domain": "dep_inspection_sat",
    "question": "During construction, the electrician moves a conduit run and a cable tray. How is this change captured for the turnover package?",
    "options": {
      "A": "As a verbal note given to the next shift supervisor",
      "B": "As an update to the vendor's printed catalog sheets",
      "C": "As red-line markups turned into as-built drawings",
      "D": "As a short note written in the operator's shift logbook"
    },
    "answer": "C",
    "explanation": "Field changes are marked on drawings and converted into as-built documents, which are part of turnover.",
    "id": 667
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A two-wire loop-powered transmitter is wired with reversed polarity. What is the most likely reading on a milliammeter in the loop?",
    "options": {
      "A": "Little or no current, so the signal reads below 4 mA",
      "B": "24 mA, because the transmitter is driven to its upper limit",
      "C": "20 mA, because the transmitter goes to full scale",
      "D": "12 mA, because the transmitter holds mid-range output"
    },
    "answer": "A",
    "explanation": "Reversed polarity blocks current through the transmitter's protection diode, so almost no loop current flows, which usually shows as a below-range fault.",
    "id": 668
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A loop is powered by 24 V DC and the transmitter needs a minimum of 10.5 V at its terminals. What is the maximum loop resistance at 20 mA?",
    "options": {
      "A": "1,200 ohms",
      "B": "675 ohms",
      "C": "540 ohms",
      "D": "1,050 ohms"
    },
    "answer": "B",
    "explanation": "Maximum resistance = (24 - 10.5) / 0.020 = 675 ohms. Dividing the whole supply by 20 mA gives 1,200 ohms, which leaves no voltage for the transmitter.",
    "id": 669
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A loop check on a 4-20 mA input shows 0 mA at the control system. What does this most likely indicate?",
    "options": {
      "A": "A process value at the bottom of range, which is normal",
      "B": "An open circuit or loss of loop power",
      "C": "A calibration error of 4 mA in the controller",
      "D": "A shield that is grounded at both ends of the run"
    },
    "answer": "B",
    "explanation": "A live-zero signal reads 4 mA at 0 percent. A reading of 0 mA points to a wire break, blown fuse, or loss of supply rather than a valid process value.",
    "id": 670
  },
  {
    "domain": "dep_inspection_sat",
    "question": "What is the main benefit of a live zero of 4 mA in an analog signal?",
    "options": {
      "A": "It reduces the amount of power used by the transmitter",
      "B": "It increases the usable range of the measured variable",
      "C": "It allows several signals to share a single wire pair",
      "D": "It separates a true zero value from a broken wire"
    },
    "answer": "D",
    "explanation": "With 4 mA as zero percent, a 0 mA reading flags a fault. A true zero signal would be indistinguishable from a break.",
    "id": 671
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A HART field device must communicate over a 4-20 mA loop. What minimum total loop resistance is generally needed?",
    "options": {
      "A": "About 25 ohms",
      "B": "About 2,300 ohms",
      "C": "About 5 ohms",
      "D": "About 230 ohms"
    },
    "answer": "D",
    "explanation": "HART communication needs a minimum loop impedance of around 230 ohms, normally from a 250 ohm resistor, with a total loop resistance up to about 1,100 ohms allowed by the specification.",
    "id": 672
  },
  {
    "domain": "dep_inspection_sat",
    "question": "In the ANSI color code for thermocouple wire, which lead is the negative conductor?",
    "options": {
      "A": "The yellow lead",
      "B": "The blue lead",
      "C": "The white lead",
      "D": "The red lead"
    },
    "answer": "D",
    "explanation": "ANSI thermocouple wire uses red for the negative conductor, so a reversed connection can be spotted from the lead colors.",
    "id": 673
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A 3-wire RTD connection is used in a loop. What is the purpose of the third wire?",
    "options": {
      "A": "To supply operating power to the sensing element",
      "B": "To ground the sensor to the process pipe",
      "C": "To compensate for lead wire resistance",
      "D": "To increase the output signal level"
    },
    "answer": "C",
    "explanation": "The third wire lets the transmitter measure and subtract lead resistance, which would otherwise add to the RTD reading.",
    "id": 674
  },
  {
    "domain": "dep_inspection_sat",
    "question": "What is the maximum length of the permanent link for a copper twisted-pair Ethernet run under standard structured cabling rules?",
    "options": {
      "A": "100 meters",
      "B": "90 meters",
      "C": "55 meters",
      "D": "150 meters"
    },
    "answer": "B",
    "explanation": "The permanent link is limited to 90 m, and patch cords add up to 10 m to make the 100 m channel.",
    "id": 675
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A fiber optic link is tested after installation with a light source and optical power meter. What is measured?",
    "options": {
      "A": "The end-to-end insertion loss of the link",
      "B": "The ground resistance of the fiber armor",
      "C": "The bit error rate of the connected switch",
      "D": "The temperature of the fiber at the splice"
    },
    "answer": "A",
    "explanation": "A source and power meter measure loss from connectors, splices, and fiber length. The result is compared with the link loss budget.",
    "id": 676
  },
  {
    "domain": "dep_inspection_sat",
    "question": "During panel inspection, an inspector checks wire labels and terminal torque. What is each check compared against?",
    "options": {
      "A": "Labels against the operator manual, torque against the PLC program",
      "B": "Labels against the purchase order, torque against the loop sheet",
      "C": "Labels against the drawings, torque against the maker's value",
      "D": "Labels against the P&ID, torque against the alarm list"
    },
    "answer": "C",
    "explanation": "Wiring is verified against current drawings, and loose or over-tightened terminals are corrected to the maker's torque values.",
    "id": 677
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A transmitter in a Class I Division 1 area is being inspected. What should be confirmed about its nameplate?",
    "options": {
      "A": "That the approval marking suits the classified area",
      "B": "That the color of the housing matches the one on the P&ID",
      "C": "That the range matches the pump head curve at rated speed",
      "D": "That the serial number follows on from the neighboring units"
    },
    "answer": "A",
    "explanation": "Equipment in a hazardous area must be approved for that class, division or zone, and gas group. The nameplate marking shows this.",
    "id": 678
  },
  {
    "domain": "dep_inspection_sat",
    "question": "An intrinsically safe barrier requires a clean ground. What should be verified at inspection?",
    "options": {
      "A": "That the ground wire is shared with the neutral of the power supply",
      "B": "That the ground wire is attached to the process pipe",
      "C": "That the ground bar is isolated from the plant ground system",
      "D": "That the ground meets the barrier maker's low-ohm requirement"
    },
    "answer": "D",
    "explanation": "IS barriers need a low-impedance ground connection to work as designed. The ground must not be shared with noisy or unrelated circuits.",
    "id": 679
  },
  {
    "domain": "dep_inspection_sat",
    "question": "Why must test instruments used during SAT carry valid calibration certificates?",
    "options": {
      "A": "So that results trace back to national standards",
      "B": "So that the test can be carried out at a lower voltage",
      "C": "So that the operator can skip the as-found check",
      "D": "So that the test report does not need witness signatures"
    },
    "answer": "A",
    "explanation": "Traceable calibration gives confidence that a pass or fail is meaningful. It does not remove other record requirements.",
    "id": 680
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A SAT is run for an owner. Who normally witnesses the tests and signs for acceptance?",
    "options": {
      "A": "The equipment vendor's regional sales manager and an assistant",
      "B": "The owner's representative and the test lead",
      "C": "A local government inspector from the permit office",
      "D": "The operator who is on the shift that day"
    },
    "answer": "B",
    "explanation": "Acceptance requires the owner or agent to witness and sign, along with the party performing the test, so records are agreed.",
    "id": 681
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A SAT step fails during testing. What is the correct handling of the failure?",
    "options": {
      "A": "Log the deviation, correct the cause, and retest",
      "B": "Mark the step as passed if the next step passes",
      "C": "Remove the step from the procedure to keep the schedule",
      "D": "Repeat the test until it passes and discard the earlier results"
    },
    "answer": "A",
    "explanation": "Failures are documented and corrected, and the retest is recorded. Hiding or deleting failed results undermines acceptance.",
    "id": 682
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A differential pressure flow transmitter with square-root extraction reads 25 percent of DP. What percent of flow does it indicate?",
    "options": {
      "A": "25 percent",
      "B": "50 percent",
      "C": "12.5 percent",
      "D": "6.25 percent"
    },
    "answer": "B",
    "explanation": "Flow is proportional to the square root of differential pressure, and the square root of 0.25 is 0.5, so the flow is 50 percent.",
    "id": 683
  },
  {
    "domain": "dep_inspection_sat",
    "question": "Before trimming the zero of a gauge pressure transmitter, what condition should be set?",
    "options": {
      "A": "The transmitter is vented to atmosphere",
      "B": "The transmitter is at 100 percent of range",
      "C": "The process is running at normal operating pressure",
      "D": "The transmitter is isolated and filled with air at 50 psi"
    },
    "answer": "A",
    "explanation": "A zero trim is done with the sensor at its zero reference, which for a gauge unit is open to atmosphere.",
    "id": 684
  },
  {
    "domain": "dep_inspection_sat",
    "question": "Why are crimped ferrules recommended on stranded conductors going into screw terminals?",
    "options": {
      "A": "They keep strands together for a reliable connection",
      "B": "They increase the current rating of the conductor",
      "C": "They provide extra insulation between adjacent terminals",
      "D": "They make the wire gauge easier to adjust on site"
    },
    "answer": "A",
    "explanation": "A ferrule prevents loose strands and uneven clamping, which cuts down intermittent faults.",
    "id": 685
  },
  {
    "domain": "dep_inspection_sat",
    "question": "What is done before energizing a new control cabinet for the first time?",
    "options": {
      "A": "Check supply voltage and polarity before connecting I/O modules",
      "B": "Download the final program to the processor before checking power",
      "C": "Connect the field cables and test them at full load",
      "D": "Skip the visual inspection if the factory test was passed"
    },
    "answer": "A",
    "explanation": "Verifying supply voltage first avoids damaging modules. Power is brought up in steps, checking each section.",
    "id": 686
  },
  {
    "domain": "dep_inspection_sat",
    "question": "Why are signal cables and power cables kept separated in trays, and crossed at 90 degrees where needed?",
    "options": {
      "A": "To reduce the total weight of cable loaded on the tray",
      "B": "To allow shield grounding at both ends of each run",
      "C": "To reduce the voltage drop along the signal pair",
      "D": "To reduce noise coupling into low-level signals"
    },
    "answer": "D",
    "explanation": "Power wiring creates fields that can induce noise in signal circuits. Separation and 90-degree crossings limit the coupling.",
    "id": 687
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A cabinet is fitted with a clean instrument ground bus. How should it be connected to the plant grounding system?",
    "options": {
      "A": "At several points, to lower the resistance",
      "B": "At a single point, to avoid ground loops",
      "C": "Through the shield of the signal cables",
      "D": "Through the PLC power supply"
    },
    "answer": "B",
    "explanation": "A single connection point to plant ground keeps the clean ground reference and prevents circulating currents.",
    "id": 688
  },
  {
    "domain": "dep_inspection_sat",
    "question": "Why is an initial run with water or an inert medium often used before introducing process product during start-up?",
    "options": {
      "A": "To calibrate the instruments to the final product density",
      "B": "To test equipment and controls before hazardous material is used",
      "C": "To reduce the number of loop checks needed",
      "D": "To replace the requirement for operator training"
    },
    "answer": "B",
    "explanation": "Water runs let operators and technicians find leaks and control problems without risking product or safety.",
    "id": 689
  },
  {
    "domain": "dep_inspection_sat",
    "question": "At SAT, how is the installed controller software compared with the version approved at FAT?",
    "options": {
      "A": "By asking the vendor whether changes were made after the test",
      "B": "By confirming the file size on the engineering laptop",
      "C": "By comparing the program names on the HMI screen",
      "D": "By checking version numbers or checksums against the approved baseline"
    },
    "answer": "D",
    "explanation": "Configuration control compares the running program with the approved baseline, using version identifiers or checksums.",
    "id": 690
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A network SAT is performed on a redundant ring. Which test is most relevant?",
    "options": {
      "A": "Disconnect one link and confirm traffic recovers in time",
      "B": "Measure the paint thickness on the switch cabinet",
      "C": "Confirm the number of spare ports on the switches",
      "D": "Read the switch manual to check the default password"
    },
    "answer": "A",
    "explanation": "Redundancy is proven by creating a fault and measuring recovery. Spare port counts and manuals do not show failover.",
    "id": 691
  },
  {
    "domain": "dep_inspection_sat",
    "question": "What should be checked to ensure time-stamped alarms from different controllers line up during SAT?",
    "options": {
      "A": "That the devices use the same IP subnet mask",
      "B": "That all devices synchronize to the same time source",
      "C": "That the devices have the same firmware date",
      "D": "That the devices are mounted in the same cabinet"
    },
    "answer": "B",
    "explanation": "Event sequencing needs consistent time. Devices are synchronized to a common source such as NTP or a GPS clock.",
    "id": 692
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A completed loop check sheet should show",
    "options": {
      "A": "the original purchase cost of the instrument",
      "B": "the operator's shift handover notes for the day",
      "C": "the vendor's internal warranty terms and conditions",
      "D": "the tag, results, date, and signatures of tester and witness"
    },
    "answer": "D",
    "explanation": "Loop check sheets are records and carry identification, results, date, and signatures for traceability.",
    "id": 693
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A calibration technician finds a transmitter off by 2 percent of span in the as-found test, with a tolerance of plus or minus 0.5 percent. What is the correct action?",
    "options": {
      "A": "Leave it alone, because a 2 percent error is typical",
      "B": "Adjust it, record the as-found and as-left data, and flag the drift",
      "C": "Adjust it and then delete the as-found data from the record",
      "D": "Replace it without recording the error found in the test"
    },
    "answer": "B",
    "explanation": "An out-of-tolerance as-found result is recorded before adjusting, since it may affect earlier readings and review of calibration interval.",
    "id": 694
  },
  {
    "domain": "dep_inspection_sat",
    "question": "What does a continuity check on a signal cable verify?",
    "options": {
      "A": "That the cable can withstand its rated voltage in service",
      "B": "That the signal is free from noise",
      "C": "That the shield is grounded at both ends",
      "D": "That each conductor forms an unbroken path between its two ends"
    },
    "answer": "D",
    "explanation": "Continuity proves a conductor is not open or crossed. Voltage withstand and noise are tested differently.",
    "id": 695
  },
  {
    "domain": "dep_inspection_sat",
    "question": "Which check is part of installing an impulse line for a DP transmitter on a liquid line?",
    "options": {
      "A": "Verify the line slopes so gas cannot be trapped, with vent valves",
      "B": "Make the line as long as possible to cushion pulsation",
      "C": "Fill the line with a random fluid at the site",
      "D": "Use a tee with a tapered thread to reduce fittings"
    },
    "answer": "A",
    "explanation": "Impulse lines are sloped and vented so trapped gas does not give false readings. Long runs add error.",
    "id": 696
  },
  {
    "domain": "dep_inspection_sat",
    "question": "The SAT team finds that the as-built wiring differs from the drawings because of a field change. What is the proper next step?",
    "options": {
      "A": "Ignore the difference since the loop still works",
      "B": "Edit the drawing in pencil and keep no revision record",
      "C": "Update the drawings through document control before accepting results",
      "D": "Change the wiring back to match the drawing without approval"
    },
    "answer": "C",
    "explanation": "Documents must match what is installed, and changes are managed through controlled revision rather than informal markups.",
    "id": 697
  },
  {
    "domain": "dep_inspection_sat",
    "question": "An inspector notes a field junction box with open knockouts and no cover gasket in a washdown area. What should be recorded?",
    "options": {
      "A": "A punch list item to restore the enclosure rating",
      "B": "No finding, since the cable entries are satisfactory",
      "C": "An observation for the next project in the series",
      "D": "A requirement to replace the junction boxes plant wide"
    },
    "answer": "A",
    "explanation": "Open knockouts and missing gaskets compromise the enclosure rating, so they go on the punch list for correction.",
    "id": 698
  },
  {
    "domain": "dep_inspection_sat",
    "question": "A pressure gauge calibration check uses a deadweight tester. What is the main advantage of a deadweight tester as a reference?",
    "options": {
      "A": "Low cost compared with electronic devices",
      "B": "Ability to simulate a temperature input",
      "C": "No need for periodic calibration of its own",
      "D": "High accuracy based on known weights and piston area"
    },
    "answer": "D",
    "explanation": "Deadweight testers generate pressure from known mass and area, which makes them a primary-level pressure reference, although they still need periodic verification.",
    "id": 699
  },
  {
    "domain": "dep_inspection_sat",
    "question": "Which phase normally comes right after the site acceptance test passes?",
    "options": {
      "A": "Factory acceptance testing at the vendor with the owner present",
      "B": "Operational tests and tuning with process conditions, then turnover",
      "C": "Feasibility study and cost justification",
      "D": "Basis of design approval"
    },
    "answer": "B",
    "explanation": "After SAT the plant proceeds to operational tests, adjustment, and turnover. FAT, feasibility, and basis of design are earlier lifecycle phases.",
    "id": 700
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "What is the main purpose of a periodic proof test on a safety instrumented function?",
    "options": {
      "A": "To confirm that the basic process control system can keep the process inside its normal operating range at the planned production rates",
      "B": "To reveal dangerous failures that are not detected by diagnostics, so the function can be restored to its designed condition",
      "C": "To measure the actual production rate of the unit during the first month after the plant start-up",
      "D": "To prove that the process operators have been trained on the shutdown procedure for the whole unit"
    },
    "answer": "B",
    "explanation": "Proof testing finds the hidden dangerous failures that diagnostics miss, such as a stuck valve, and restores the function. Operator training, control performance and production rate are not its purpose.",
    "id": 701
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A safety instrumented function in low demand mode must meet SIL 2. Which average probability of failure on demand (PFDavg) range applies?",
    "options": {
      "A": "From 10^-3 up to but not including 10^-2",
      "B": "From 10^-5 up to but not including 10^-4",
      "C": "From 10^-2 up to but not including 10^-1",
      "D": "From 10^-4 up to but not including 10^-3"
    },
    "answer": "A",
    "explanation": "For low demand mode, SIL 1 is 10^-2 to 10^-1, SIL 2 is 10^-3 to 10^-2, SIL 3 is 10^-4 to 10^-3 and SIL 4 is 10^-5 to 10^-4.",
    "id": 702
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A single-channel (1oo1) function has a dangerous undetected failure rate of 2 x 10^-6 per hour and a proof test interval of one year (8,760 h). Using PFDavg = lambda_DU x TI / 2, what is the result and the SIL band?",
    "options": {
      "A": "About 8.8 x 10^-4, which falls in the SIL 3 band",
      "B": "About 1.8 x 10^-1, which falls at the edge of the SIL 1 band",
      "C": "About 8.8 x 10^-3, which falls in the SIL 2 band",
      "D": "About 1.8 x 10^-2, which falls in the SIL 1 band"
    },
    "answer": "C",
    "explanation": "2 x 10^-6 x 8,760 / 2 = 8.76 x 10^-3. That is between 10^-3 and 10^-2, which is SIL 2. The other values come from errors in the factor of two or the decimal place.",
    "id": 703
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "If the proof test interval of a 1oo1 safety function is cut from 12 months to 6 months with no other change, what happens to its PFDavg?",
    "options": {
      "A": "It falls to about half of its earlier value",
      "B": "It stays the same because failure rates are fixed",
      "C": "It falls to about one quarter of its earlier value",
      "D": "It doubles to about twice its earlier value"
    },
    "answer": "A",
    "explanation": "For a simple 1oo1 function, PFDavg is roughly proportional to the test interval, so halving the interval roughly halves the PFDavg.",
    "id": 704
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "During a SAT, a technician simulates a high-high level at the transmitter. What must be confirmed for a complete loop trip test?",
    "options": {
      "A": "That the logic program compiles without errors and that the program version is stored in the project archive",
      "B": "That the transmitter output reads correctly at the junction box and the loop power supply is stable and clean during the test",
      "C": "That the operator display shows the level value and that the trend recorder prints the new reading of it",
      "D": "That the logic solver acts, the final element moves to the safe state, and the response time is within the requirement"
    },
    "answer": "D",
    "explanation": "A full trip test runs from the sensor through the logic solver to the final element and checks the safe state and time. Display, loop power and compile checks do not prove the function works.",
    "id": 705
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "What is the best description of a partial stroke test on a shutdown valve?",
    "options": {
      "A": "A test that closes the valve fully and then verifies the leakage rate against the seat specification of the maker",
      "B": "A test that moves the valve a small part of its travel to detect some failures without fully stopping the process",
      "C": "A test that compares the valve position signal to the controller output while the process keeps running",
      "D": "A test that replaces the full proof test and removes the need for later visual inspection of the valve"
    },
    "answer": "B",
    "explanation": "Partial stroke testing exercises part of the travel and gives some diagnostic coverage between full tests. It does not replace the full proof test, and it is not a seat leakage test.",
    "id": 706
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A safety function is bypassed during testing. Which practice is expected for managing the bypass?",
    "options": {
      "A": "It is approved by the lead operator by voice and then removed when the tester remembers to do it",
      "B": "It is authorized, alarmed, time-limited and documented, and removed with the function verified as restored afterward",
      "C": "It is made by forcing the signal in the logic and noting the change in the shift log some time later",
      "D": "It is left in place after testing so that the next test can start more quickly for the next crew"
    },
    "answer": "B",
    "explanation": "Bypasses are controlled by approval, indication, a time limit and a check that the function is restored. Leaving them in, informal forcing and verbal approval leave the function at risk.",
    "id": 707
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "Technicians want to test a safety interlock by forcing the sensor input in the logic solver instead of changing the real process signal. What is the best view of this method?",
    "options": {
      "A": "It is a good way to test the final element because the force also moves the valve to its safe position",
      "B": "It is preferred because it avoids the need to test the field device and its wiring in the plant itself",
      "C": "It does not prove the field device and wiring work, so it is acceptable only as a supplement to testing the real input",
      "D": "It is equal to a real input test because the logic solver cannot tell the difference between the forced and the real signals"
    },
    "answer": "C",
    "explanation": "Forcing in software skips the sensor, wiring and calibration. Real signal testing from the field device is needed to prove the whole function.",
    "id": 708
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A shutdown valve must close within 5 seconds. The SAT measures 7 seconds from trip signal to fully closed. What is the correct action?",
    "options": {
      "A": "Record the failure, find the cause such as supply pressure or solenoid issues, correct it, and retest",
      "B": "Accept the result because the valve did close and the difference of two seconds is small for the process",
      "C": "Move the valve to the basic process control system so that the closing time no longer matters to the unit",
      "D": "Change the requirement in the document to 7 seconds so the test result then shows as a pass for the record"
    },
    "answer": "A",
    "explanation": "Acceptance criteria are not changed to fit results. A failed response time needs investigation, correction and retest, and the process safety time may be affected.",
    "id": 709
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "On loss of power to a de-energize-to-trip safety loop, what should the SAT verify?",
    "options": {
      "A": "That the outputs go to their defined safe state and the final elements move to it",
      "B": "That the controller keeps its outputs at the last value until power is restored to the loop",
      "C": "That the historian keeps recording until the batteries of the server are fully discharged",
      "D": "That the operator screen continues to display the values from its own battery backup"
    },
    "answer": "A",
    "explanation": "A de-energize-to-trip design is meant to reach the safe state when power is lost, and the test proves that. Last-value hold, screen backup and historian recording are not the safety behavior.",
    "id": 710
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "When testing an emergency shutdown (ESD) pushbutton in a SAT, what should be confirmed?",
    "options": {
      "A": "That pressing it sends an e-mail to maintenance and shows a color change on the operator screen of the unit",
      "B": "That pressing it drives every final element listed in the cause and effect chart to its safe state",
      "C": "That pressing it lights a lamp on the panel and the sequence log records the date and time",
      "D": "That pressing it resets the alarms and restarts the unit with the last recipe that was loaded"
    },
    "answer": "B",
    "explanation": "An ESD button must trigger the defined shutdown actions. Notifications, resets and lamps do not prove the safety action.",
    "id": 711
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A flammable gas detector is tested during commissioning. Which method is the most appropriate?",
    "options": {
      "A": "Hold a lighter near the detector head and see whether the gas cloud lights in the test area",
      "B": "Open the detector housing and measure the supply voltage at the terminals inside the head",
      "C": "Apply test gas of a known concentration and verify the alarm set points and the executive actions",
      "D": "Compare the detector reading with the reading from the nearest temperature sensor on the unit during the test"
    },
    "answer": "C",
    "explanation": "Detectors are verified with certified test gas at a known concentration, checking alarm levels and the resulting actions. Using flame is dangerous and the other checks do not prove detection.",
    "id": 712
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "Why is a pre-startup safety review (PSSR) performed after construction and before hazardous materials are introduced?",
    "options": {
      "A": "To train the operators on the new operator graphics before the process runs at the full production rate of the unit",
      "B": "To verify the final cost of the project against the original financing approval given by the owner",
      "C": "To confirm the facility is built to the design and that safety, operating and maintenance procedures are in place",
      "D": "To choose the vendor who will supply spare parts for the first two years of operation of the plant"
    },
    "answer": "C",
    "explanation": "A PSSR (as required for covered processes by OSHA 1910.119) confirms construction and equipment match the design and that procedures, training and safety systems are ready. Vendor choice, graphics training and cost checks are different activities.",
    "id": 713
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A tester finds that one of two redundant sensors in a 1oo2 trip function does not respond during a test. Which result is correct?",
    "options": {
      "A": "The test is stopped and the function is declared SIL 3 because it has two channels installed in it",
      "B": "The failure is recorded and fixed, and each channel is still tested separately so the second can not hide it",
      "C": "The test is passed once the faulty channel is disabled in the logic for the rest of the test period",
      "D": "The test is passed because the other sensor still caused the trip and the function worked as it should"
    },
    "answer": "B",
    "explanation": "Redundancy can mask a dangerous failure, so every channel is tested on its own. A masked failure is not a pass, and the SIL is not raised by a defective extra channel.",
    "id": 714
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A 2oo3 voting function has three transmitters. What should the SAT show when one transmitter is simulated at the trip value?",
    "options": {
      "A": "A trip occurs when the three transmitters reach the trip value at the same moment in time",
      "B": "No trip occurs and no alarm is raised since the other two transmitters read normal process values",
      "C": "An immediate trip occurs because a single transmitter at the trip value is enough for a 2oo3 function",
      "D": "No trip occurs, a discrepancy or fault alarm is raised, and a trip occurs when two reach the trip value"
    },
    "answer": "D",
    "explanation": "2oo3 requires two of three channels to agree before it trips, and a deviating channel should be flagged as a discrepancy. The other options misstate the voting logic.",
    "id": 715
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "Before a SAT, which document should the tester use as the acceptance reference for safety interlock tests?",
    "options": {
      "A": "The notes from the operator's shift handover for the previous week",
      "B": "The purchase order for the field instruments and the invoice",
      "C": "The vendor's brochure for the logic solver and its standard options",
      "D": "The approved safety requirement specification and the cause and effect chart"
    },
    "answer": "D",
    "explanation": "Tests are measured against the approved safety requirements and cause and effect logic. Brochures, shift notes and purchasing records do not define correct behavior.",
    "id": 716
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "The SAT records for a safety function should contain which of the following?",
    "options": {
      "A": "Test date, tester, procedure revision, instruments used, results, and any deviation and its resolution",
      "B": "A signature of the project manager and the date written on the cover sheet of the report",
      "C": "A summary of the production volumes achieved during the week of the test",
      "D": "The list of operators who watched the test and the names of the vendors"
    },
    "answer": "A",
    "explanation": "Records must show who tested what, how, with what, and what was found, so the result can be audited. A signature alone or production data would not do.",
    "id": 717
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "Why should the person who verifies a safety function ideally be independent of the person who designed it?",
    "options": {
      "A": "To reduce the cost of the test by using more junior staff to carry out the checks",
      "B": "To reduce the chance that a design error or assumption is repeated unnoticed in the test",
      "C": "To make sure the designer stays away from the site during the commissioning work of the unit",
      "D": "To allow the test to be skipped if the designer has already signed the final drawings"
    },
    "answer": "B",
    "explanation": "Independence helps catch errors that the designer might overlook. It does not exclude the designer from the site or reduce the need for the test.",
    "id": 718
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "An alarm tested during SAT shows the correct text but the wrong priority compared with the alarm philosophy. What should be done?",
    "options": {
      "A": "Change the alarm philosophy so that the priority matches the configuration that was loaded in the system",
      "B": "Raise it as a deviation, correct the configuration, and retest against the alarm philosophy",
      "C": "Delete the alarm from the system to avoid confusion on the operator screens during the start-up",
      "D": "Accept the alarm because the text is correct and the operators can see it clearly on the screen"
    },
    "answer": "B",
    "explanation": "The alarm philosophy defines the required priority, so a mismatch is a deviation to be fixed in the configuration and retested.",
    "id": 719
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A key switch on the safety logic solver selects RUN, PROGRAM and REMOTE. In what position should it be left after commissioning, unless the site procedure says otherwise?",
    "options": {
      "A": "RUN, with the key removed and held under controlled access",
      "B": "PROGRAM, so that engineers can adjust the logic quickly during start-up",
      "C": "REMOTE, so that the logic can be changed from the engineering workstation",
      "D": "PROGRAM, with the key left in the lock to be used by the operators"
    },
    "answer": "A",
    "explanation": "A RUN position with a controlled key prevents unauthorized changes to safety logic. PROGRAM and REMOTE allow changes that need management of change.",
    "id": 720
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A firewall between the control zone and the business zone is tested at SAT. What is a good test approach?",
    "options": {
      "A": "Check that the firewall has a label showing the correct model number and the date of its installation",
      "B": "Disable the firewall temporarily to see whether the plant network keeps working without it in place",
      "C": "Compare the active rule set with the approved conduit definitions and test that unlisted traffic is blocked",
      "D": "Confirm that traffic passes through the firewall without being interrupted or filtered by a firewall rule"
    },
    "answer": "C",
    "explanation": "Firewall tests verify that only the permitted traffic crosses and that everything else is denied. Allowing all traffic or disabling the firewall defeats the purpose.",
    "id": 721
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A security consultant proposes an active vulnerability scan on a live process control network. What is the best response?",
    "options": {
      "A": "Run the scan at full speed because control devices are designed to handle the scan load",
      "B": "Skip the scan because industrial control networks are too old to have a known weakness to exploit",
      "C": "Run it against the business network and then report the same results for the control network too",
      "D": "Use passive methods or a test copy and agree timing, because active scans can disrupt fragile devices"
    },
    "answer": "D",
    "explanation": "Many industrial devices handle unexpected traffic poorly, so active scans are planned, limited or done on test systems. Control networks do have vulnerabilities.",
    "id": 722
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "While testing security, a technician finds that a controller still accepts the manufacturer's default password. What is the correct response?",
    "options": {
      "A": "Leave it in place because the controller is behind a locked panel door",
      "B": "Record it as a deficiency, change the credentials under the security procedure, and retest",
      "C": "Share the default password with the staff so that they can change settings",
      "D": "Note it for the maintenance team to consider when time is available after the start-up of the plant"
    },
    "answer": "B",
    "explanation": "Default credentials are a basic weakness that has to be corrected before turnover. A locked door does not protect network access.",
    "id": 723
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "What is the aim of testing the separation between security zones?",
    "options": {
      "A": "To confirm that each zone uses the same brand of switches and cables for the network links installed",
      "B": "To count the number of users who log on in each zone on a normal working day of the plant",
      "C": "To confirm that traffic between zones is limited to the defined conduits and is blocked elsewhere",
      "D": "To measure how fast files can move between the zones when the backup of the servers is running at night"
    },
    "answer": "C",
    "explanation": "ISA/IEC 62443 uses zones and conduits, and testing shows that only intended paths exist. Speed, equipment brands and user counts do not show separation.",
    "id": 724
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "ISA/IEC 62443 describes target security levels (SL-T) and achieved security levels (SL-A). What does a deployment security test help establish?",
    "options": {
      "A": "Proof that the achieved level of a zone matches the level of every other zone in the plant",
      "B": "Evidence that the achieved level of the installed system meets the target level set for the zone",
      "C": "Proof that the target level can be changed whenever needed without a new risk assessment",
      "D": "A list of the vendor's marketing claims about the security of its products and its services in the market"
    },
    "answer": "B",
    "explanation": "Testing gathers evidence of the achieved level so it can be compared with the target set from risk assessment. Targets are not freely changed, and zones may differ.",
    "id": 725
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A patch baseline has been approved for the control system servers. How should the SAT check this?",
    "options": {
      "A": "Check that the antivirus icon is shown in the task bar of each server",
      "B": "Run every available update without checking the vendor's compatibility statement for the control system",
      "C": "Compare the installed versions with the approved baseline list and record any difference",
      "D": "Ask the server vendor to confirm by e-mail that the servers are up to date"
    },
    "answer": "C",
    "explanation": "The check compares what is installed with what was approved and tested. Blind updates risk the system, and an icon or an e-mail is not proof.",
    "id": 726
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "In a role-based access test, an operator account is able to change a safety set point. What does this show?",
    "options": {
      "A": "A sign that the safety system has a higher integrity level than the one that was originally designed",
      "B": "A normal condition because operators need the ability to adjust the value shown on the screens",
      "C": "An access control deficiency to be corrected so that only authorized roles can change safety parameters",
      "D": "A test error, since accounts cannot be restricted by role in an automation system of this type"
    },
    "answer": "C",
    "explanation": "Roles must limit changes to safety parameters to authorized staff. Allowing an operator to change them is a deficiency.",
    "id": 727
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "Which test best checks that removable media controls on an operator workstation are working?",
    "options": {
      "A": "Confirm that the USB device shows the correct brand name when it appears on the screen",
      "B": "Check that the USB ports are the same color as the other ports on the front of the workstation",
      "C": "Remove the USB cables from the workstation and see whether the operator screen still works",
      "D": "Insert an unapproved USB device and confirm it is blocked or scanned and the event is logged"
    },
    "answer": "D",
    "explanation": "The control should stop or scan unapproved media and leave a record. Port color, brand names and cables prove nothing about the control.",
    "id": 728
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A failed login attempt on a control system server should result in which of the following, according to a good security test?",
    "options": {
      "A": "A logged event with the user, time and source that can be forwarded to a monitoring system",
      "B": "A permanent lock of the entire network until the vendor can visit the site and reset it",
      "C": "No record, so that attackers cannot see how the system reacts to repeated login attempts",
      "D": "An automatic shutdown of the controller that is connected to the server that was attacked"
    },
    "answer": "A",
    "explanation": "Logging failed attempts supports detection and investigation. Silent systems, shutting down controllers and network lock-out are not appropriate responses.",
    "id": 729
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A backup restoration test is performed during commissioning. Why is it part of deployment testing?",
    "options": {
      "A": "It proves that the system will not fail during the first year in service",
      "B": "It shows that the backups can really be restored and the system returned to a working state",
      "C": "It shows that the backup files are the smallest possible size for the storage media in use today",
      "D": "It allows the backup procedure to be removed from the maintenance plan of the control system"
    },
    "answer": "B",
    "explanation": "A backup is useful only if it can be restored, so the restoration is tested. File size and failure frequency are not shown by it.",
    "id": 730
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "Remote vendor access to a controller is tested. Which result indicates that the design is acceptable?",
    "options": {
      "A": "Access is possible from a vendor computer using a shared password known to the vendor staff",
      "B": "Access uses a modem that is kept connected to the control network for the vendor",
      "C": "Access is possible directly to the controller from the public internet through an open service port left on the firewall",
      "D": "Access passes through a controlled gateway with multi-factor authentication, is approved per session, and is logged"
    },
    "answer": "D",
    "explanation": "Remote access should be controlled, authenticated, authorized and recorded. Shared passwords, direct internet exposure and permanent modems are weak designs.",
    "id": 731
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "Why is verifying time synchronization part of the security and safety test?",
    "options": {
      "A": "Consistent time stamps allow events from different devices to be correlated during an investigation",
      "B": "It lowers the electrical power used by the servers in the control room each day",
      "C": "It increases the speed of the network links between the controllers and the switches in the area of the plant",
      "D": "It removes the need to keep logs of events from the field devices connected to the controllers"
    },
    "answer": "A",
    "explanation": "Accurate time across devices lets investigators line up logs, alarms and security events. Time sync does not change power use or link speed, and logs are still needed.",
    "id": 732
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "What should a wireless security test on a plant network include?",
    "options": {
      "A": "Counting how many phones are connected to the wireless network during the lunch break of the staff",
      "B": "Checking that the access points are painted in a visible color and are marked with the asset number",
      "C": "Verifying that the wireless network name is the same as the name of the plant on the site map",
      "D": "Checking for rogue access points and verifying that strong encryption and authentication are in use"
    },
    "answer": "D",
    "explanation": "Rogue devices and weak encryption are the main wireless risks. Color, phone counts and naming do not show security.",
    "id": 733
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "Application whitelisting is installed on an HMI computer. How is it tested?",
    "options": {
      "A": "Check that the computer has a screensaver after a period of inactivity set by the plant policy",
      "B": "Count the number of programs installed on the hard disk of the computer and record the list",
      "C": "Run every approved program once to see how fast it loads on the screen of the workstation",
      "D": "Try to run an unapproved program and confirm it is blocked and the attempt is logged"
    },
    "answer": "D",
    "explanation": "Whitelisting allows approved programs only, so the test attempts a program that is not approved. Load times, screensavers and program counts do not test the control.",
    "id": 734
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "What does a SAT security test add that the factory acceptance test cannot?",
    "options": {
      "A": "Evidence that the vendor's factory has enough space to build the cabinets before they are shipped",
      "B": "Evidence that the software of the controllers compiles on the programmer's computer in the office",
      "C": "Evidence that the spare parts are stored in good order at the warehouse of the vendor",
      "D": "Evidence that the real network, firewalls and accounts installed on site behave as designed"
    },
    "answer": "D",
    "explanation": "FAT happens in the vendor's factory, so only the SAT can confirm the real installed network and settings. The other statements are not security evidence.",
    "id": 735
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A security patch is proposed for the safety logic solver after SAT. What is the proper approach?",
    "options": {
      "A": "Assess it, test it on a non-production system, approve it through management of change, and retest the safety functions",
      "B": "Apply it at once because security patches do not affect safety functions in a plant control system that is running today",
      "C": "Ignore it because safety systems are not allowed to be updated after they are accepted",
      "D": "Apply it on the operator station and leave the logic solver unchanged for the life of the plant"
    },
    "answer": "A",
    "explanation": "A change to a safety system needs impact assessment, testing and approval, then retesting. Blind patching is risky, and safety systems can be updated through controlled change.",
    "id": 736
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "Why should the safety instrumented system network be separated from the business network?",
    "options": {
      "A": "So that business users can view the logic of the safety system more easily from their own computers",
      "B": "So that the safety system can use the same address range as the business network without a conflict between them",
      "C": "So that the process historian can write values directly to the logic solver from the business side",
      "D": "So that a cyber event on the business side has a much lower chance of reaching or defeating the safety functions"
    },
    "answer": "D",
    "explanation": "Separation limits the paths an attacker can use to reach safety functions. Easy viewing, shared addressing and direct writing weaken protection.",
    "id": 737
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "When testing a controller memory protect feature, which result shows it works?",
    "options": {
      "A": "The controller restarts itself every hour to clear the memory and remove old changes from the logic",
      "B": "An online change to the safety program is refused until the protection is released by an authorized person",
      "C": "The controller shows the name of the program in the display on the front panel of the processor",
      "D": "The controller accepts changes from the engineering stations without checks on the identity of the user"
    },
    "answer": "B",
    "explanation": "Memory protection prevents unauthorized changes. Accepting any change, showing a name and hourly restarts do not show protection.",
    "id": 738
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A cause and effect chart lists a high pressure trip closing three valves. During the test only two valves close. What is the finding?",
    "options": {
      "A": "A documentation issue, since the chart can be edited to show two valves",
      "B": "A failed test of the function, to be investigated, corrected and fully retested",
      "C": "A passed test because the third valve is not very important for safety",
      "D": "A pass with a note, since two of the three valves closing gives most of the protection"
    },
    "answer": "B",
    "explanation": "Every action in the cause and effect chart is required. A missing action is a failure that needs correction and a complete retest.",
    "id": 739
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A 1oo2 function has dangerous undetected failure rate 1 x 10^-6 per hour per channel and a test interval of 8,760 h. Using PFDavg = (lambda_DU x TI)^2 / 3, which value is closest?",
    "options": {
      "A": "8.8 x 10^-3",
      "B": "2.6 x 10^-3",
      "C": "5.1 x 10^-5",
      "D": "2.6 x 10^-5"
    },
    "answer": "D",
    "explanation": "lambda x TI = 8.76 x 10^-3. Squared it is 7.67 x 10^-5. Divided by 3 it is 2.56 x 10^-5, about 2.6 x 10^-5. The other values come from skipping the square or the division.",
    "id": 740
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "When must a security or safety test be repeated after the SAT has been completed?",
    "options": {
      "A": "When a change to the hardware, software, configuration or network is made through management of change",
      "B": "Each time a spare part is received at the warehouse of the plant from the vendor",
      "C": "Each time the plant manager changes the working hours of the maintenance team on the site",
      "D": "Each time a new operator joins the plant staff some time after the SAT has been completed and signed"
    },
    "answer": "A",
    "explanation": "Changes to the system can affect safety and security, so they are assessed and retested through management of change. Staff and warehouse events do not alter the system.",
    "id": 741
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "The functional safety assessment (FSA) at the stage after installation, commissioning and validation is carried out for what reason?",
    "options": {
      "A": "To calculate the expected first-year profit of the unit after the plant is running at its full production rate for the whole year",
      "B": "To set the training schedule for the new operators after the start-up of the plant has been completed",
      "C": "To select the vendor who will bid to supply spare parts for the first year of operation of the unit",
      "D": "To judge, before hazards are introduced, that the safety systems meet the requirements and that the work was done as planned"
    },
    "answer": "D",
    "explanation": "The FSA gives an independent judgment of whether the safety systems are fit to operate, based on the evidence of the earlier lifecycle steps. It is not about vendors, profit or training.",
    "id": 742
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A loop check shows that a transmitter displays 50 percent when the input is at 12 mA on a 4-20 mA range. What is the expected percent?",
    "options": {
      "A": "40 percent, because 12 mA is 40 percent of 30 mA",
      "B": "50 percent, because 12 mA is the midpoint of the span",
      "C": "60 percent, because 12 mA is 60 percent of 20 mA",
      "D": "75 percent, because 12 mA is three quarters of 16 mA"
    },
    "answer": "B",
    "explanation": "On a 4-20 mA range the percent is (12 - 4) / 16 = 50 percent. The other values divide by the wrong base.",
    "id": 743
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "An interlock must stop a pump when the discharge pressure rises above 8 bar. During the test the trip occurs at 8.6 bar with the set point correctly entered at 8.0 bar. What should be checked first?",
    "options": {
      "A": "The color of the alarm on the operator screen at the time of the test and the screen layout",
      "B": "The paint of the pump housing and the nameplate data of the motor that drives the pump in the plant on the unit",
      "C": "The calibration and response of the pressure transmitter, together with any filter or delay in the logic",
      "D": "The size of the control room and the number of operator chairs available for the shift staff"
    },
    "answer": "C",
    "explanation": "A trip beyond the set point points to transmitter error, damping or logic delay. Paint, room size and alarm colors are not relevant.",
    "id": 744
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "Which statement about testing safety and security together is the most accurate?",
    "options": {
      "A": "Both can be skipped once the factory acceptance test has been passed in the factory of the vendor",
      "B": "Security tests are enough because safety functions are not affected by a cyber event in the plant",
      "C": "A security control must not prevent a safety function from working, so both are verified in the installed system",
      "D": "Safety tests are enough because security controls do not change the safety actions in the installed system of the plant"
    },
    "answer": "C",
    "explanation": "Security controls such as firewalls and accounts can affect safety communications, and cyber events can affect safety, so both need verification on site. FAT does not replace this.",
    "id": 745
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "Which statement best describes the evidence for closing out a punch list item for a failed safety test?",
    "options": {
      "A": "A record of the correction, a repeat test with passing results, and review by an authorized person",
      "B": "A message that the vendor will review the item during the first warranty visit some months later",
      "C": "A new copy of the test procedure with the failing result erased and replaced by a blank line",
      "D": "A verbal report from the technician that the problem seems to be fixed after he made some adjustments"
    },
    "answer": "A",
    "explanation": "Closure needs documented correction and a passing retest, reviewed by someone with authority. Verbal reports, erased results and deferrals are not closure.",
    "id": 746
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "During testing, an interlock is found to trip correctly but its alarm does not appear on the operator screen. What does this mean for SAT?",
    "options": {
      "A": "The function passes the trip test, but the missing alarm is a deviation that is corrected and retested",
      "B": "The alarm is deleted from the design documents to match what the screen shows during the test",
      "C": "No action is needed since the operators can see the valve move in the field when the trip occurs",
      "D": "The entire safety function fails and needs redesign from the first step of the safety lifecycle"
    },
    "answer": "A",
    "explanation": "The safety action works, but the operator indication is part of the requirements, so the gap is a deviation to correct and retest.",
    "id": 747
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "An engineer wants to confirm that a safety logic solver detects a failed input card. Which test is appropriate?",
    "options": {
      "A": "Disconnect or fail the input in a controlled way and verify the diagnostic alarm and the defined safe reaction",
      "B": "Reboot the operator workstation and check that the screen reappears with every graphic loaded after the restart",
      "C": "Print the I/O list and compare it with the loop diagrams that were issued for the installation",
      "D": "Switch off the lights in the control room and note the time at which the operators react"
    },
    "answer": "A",
    "explanation": "Fault insertion shows that diagnostics detect failures and the system reacts as designed. The other checks do not test diagnostics.",
    "id": 748
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "A zone and conduit test finds a service port open between the control zone and the business zone that is not in the conduit definition. What is the correct action?",
    "options": {
      "A": "Leave it open and ask the business users to avoid using it for anything except their own work",
      "B": "Leave it open since a single port makes little difference to the security of the control network",
      "C": "Treat it as a deviation, close it or approve it through change control, and retest",
      "D": "Add it to the report as a good practice that improves communication between the two zones"
    },
    "answer": "C",
    "explanation": "Unplanned open ports are deviations from the approved design. They are closed or formally approved, then verified.",
    "id": 749
  },
  {
    "domain": "dep_safety_security_tests",
    "question": "Which condition would stop a SAT safety test from being considered valid?",
    "options": {
      "A": "The test was performed in the morning instead of the afternoon on the day planned for the work",
      "B": "The test report was printed in color instead of black and white for the project file",
      "C": "Test equipment without current calibration records was used to check the trip points",
      "D": "The test was witnessed by two people instead of one person from the operations team"
    },
    "answer": "C",
    "explanation": "Results depend on the accuracy of the test instruments, so calibration records are needed. Time of day, witness count and print color do not affect validity.",
    "id": 750
  },
  {
    "domain": "dep_operational_turnover",
    "question": "During an operational test a 4-20 mA pressure transmitter ranged 0 to 200 psi shows a loop current of 14 mA. What pressure does this represent?",
    "options": {
      "A": "125 psi, from (14 - 4) / 16 x 200",
      "B": "140 psi, from 14 / 20 x 200",
      "C": "175 psi, from 14 / 16 x 200",
      "D": "100 psi, from (14 - 4) / 20 x 200"
    },
    "answer": "A",
    "explanation": "A 4-20 mA signal has a live zero, so the span is 16 mA: (14 - 4) / 16 = 62.5 percent of 200 psi, or 125 psi. Dividing by 20 or ignoring the 4 mA offset gives the other values.",
    "id": 751
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A technician injects 4, 8, 12, 16 and 20 mA into a loop during a loop check. What percent of range should the DCS display at 8 mA?",
    "options": {
      "A": "40 percent",
      "B": "25 percent",
      "C": "50 percent",
      "D": "20 percent"
    },
    "answer": "B",
    "explanation": "At 8 mA the signal is (8 - 4) / 16 = 25 percent of range. Using 8 / 20 gives 40 percent, which ignores the live zero.",
    "id": 752
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A differential pressure flow transmitter is ranged 0 to 100 inH2O for 0 to 1000 gpm. The DCS has no square root extraction configured and reads the signal as linear. The actual flow is 500 gpm. What does the DCS display?",
    "options": {
      "A": "500 gpm, since the transmitter output is directly proportional to the actual flow rate",
      "B": "About 250 gpm, since differential pressure is 25 percent of span at 500 gpm",
      "C": "125 gpm, since the display uses one quarter of the actual flow",
      "D": "707 gpm, since the display squares the differential pressure value"
    },
    "answer": "B",
    "explanation": "Differential pressure varies with the square of flow, so 500 gpm (50 percent) gives 25 percent differential pressure. Without extraction the DCS shows 25 percent of 1000 gpm, or 250 gpm.",
    "id": 753
  },
  {
    "domain": "dep_operational_turnover",
    "question": "In a closed loop tuning test using the Ziegler-Nichols method, the loop oscillates steadily at an ultimate gain Ku of 4 and an ultimate period Pu of 60 seconds. What integral time does the classic rule give for a PI controller?",
    "options": {
      "A": "7.5 seconds, from Pu / 8",
      "B": "72 seconds, from Pu x 1.2",
      "C": "30 seconds, from Pu / 2",
      "D": "50 seconds, from Pu / 1.2"
    },
    "answer": "D",
    "explanation": "For a PI controller the classic rules give Kp = 0.45 Ku and Ti = Pu / 1.2 = 50 seconds. Pu / 2 and Pu / 8 are the integral and derivative times for PID.",
    "id": 754
  },
  {
    "domain": "dep_operational_turnover",
    "question": "Using the same Ziegler-Nichols values (Ku = 4, Pu = 60 s), what proportional gain does the classic PID rule give?",
    "options": {
      "A": "1.8, from 0.45 x Ku",
      "B": "1.6, from 0.4 x Ku",
      "C": "2.4, from 0.6 x Ku",
      "D": "3.2, from 0.8 x Ku"
    },
    "answer": "C",
    "explanation": "The classic PID rule uses Kp = 0.6 Ku = 2.4. The value 0.45 Ku is the PI setting.",
    "id": 755
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A temperature loop cycles up and down with constant amplitude after the controller is placed in automatic. Which first adjustment is most likely to reduce the cycling?",
    "options": {
      "A": "Remove the derivative filter to reduce the lag in the loop",
      "B": "Increase the proportional gain to push the process back faster",
      "C": "Raise the controller output limit to give the valve more range",
      "D": "Reduce the proportional gain and recheck the response"
    },
    "answer": "D",
    "explanation": "Sustained oscillation indicates the loop gain is near or above the stability limit, so lowering the gain is the standard first step. Raising gain would worsen cycling.",
    "id": 756
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A level controller returns slowly to setpoint after a disturbance and never overshoots. The integral time is 20 minutes on a process that responds in about 2 minutes. What is the likely issue?",
    "options": {
      "A": "Integral action is too slow, so the integral time should be shortened",
      "B": "Proportional gain is too high, so it should be doubled",
      "C": "The valve is oversized, so it should be replaced soon",
      "D": "Derivative time is too short, so it should be lengthened"
    },
    "answer": "A",
    "explanation": "A very long integral time gives sluggish elimination of offset with no overshoot. Shortening it speeds the return to setpoint. The other choices do not fit a slow, non-oscillating response.",
    "id": 757
  },
  {
    "domain": "dep_operational_turnover",
    "question": "After a long start-up period with a valve fully closed, a PID controller overshoots badly when the process finally responds. What is this behavior called?",
    "options": {
      "A": "Derivative kick",
      "B": "Setpoint ramping",
      "C": "Integral windup",
      "D": "Proportional droop"
    },
    "answer": "C",
    "explanation": "While the output is saturated the integral term keeps accumulating, so the controller overshoots when it comes out of saturation. Anti-windup limits that accumulation.",
    "id": 758
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A flow loop has a noisy signal and the controller output jumps rapidly. The PID uses a large derivative term. What is the best fix?",
    "options": {
      "A": "Increase derivative time so the loop reacts faster to the noise",
      "B": "Reduce derivative action or add a filter on the measurement",
      "C": "Shorten the integral time so that the jumps are removed",
      "D": "Move the transmitter closer to the controller cabinet room"
    },
    "answer": "B",
    "explanation": "Derivative action amplifies high frequency noise. Lowering it or filtering the measurement reduces output jumping.",
    "id": 759
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A 24 V DC loop supply feeds a two-wire transmitter that needs at least 10.5 V at its terminals. The loop includes a 250 ohm resistor and the loop current reaches 20 mA. What is the largest total wiring resistance the loop can tolerate?",
    "options": {
      "A": "500 ohms",
      "B": "425 ohms",
      "C": "225 ohms",
      "D": "675 ohms"
    },
    "answer": "B",
    "explanation": "The 250 ohm resistor drops 5 V at 20 mA. That leaves 24 - 5 - 10.5 = 8.5 V for the wiring, and 8.5 V / 0.02 A = 425 ohms.",
    "id": 760
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A temperature transmitter shows 3.2 mA at the DCS analog input. Under the NAMUR NE43 convention, how should this value be treated?",
    "options": {
      "A": "As a valid process value at the bottom of the measuring range of the transmitter span",
      "B": "As a calibration offset to be removed in the input scaling",
      "C": "As a failure signal below the normal range, so the input should alarm bad quality",
      "D": "As a noise spike that the DCS should filter out of the signal"
    },
    "answer": "C",
    "explanation": "NAMUR NE43 reserves signals below about 3.6 mA and above about 21 mA for failure indication. A 3.2 mA reading points to a broken wire or transmitter fault, not a process value.",
    "id": 761
  },
  {
    "domain": "dep_operational_turnover",
    "question": "During troubleshooting a loop reads 0 mA at the DCS input. Which action is the most efficient next step?",
    "options": {
      "A": "Ask the operator to restart the process before testing further",
      "B": "Measure the loop current and voltage at a midpoint to split the problem in half",
      "C": "Replace the DCS input card and the transmitter at the same time to save troubleshooting time",
      "D": "Reload the control program from the last backup file available"
    },
    "answer": "B",
    "explanation": "Checking at the midpoint divides the circuit into two sections and shows which side holds the fault. Replacing several parts together or reloading software skips basic diagnosis.",
    "id": 762
  },
  {
    "domain": "dep_operational_turnover",
    "question": "An RS-485 Modbus network with 12 devices shows intermittent communication errors. Cable runs are long and only one end has a terminating resistor. What should be checked?",
    "options": {
      "A": "Removal of the terminators at both ends of the bus to cut reflections",
      "B": "Termination at the middle device with a 10 ohm resistor",
      "C": "Termination at both ends of the bus with a 120 ohm resistor",
      "D": "Termination at each drop with a 1000 ohm resistor"
    },
    "answer": "C",
    "explanation": "RS-485 buses need termination at both ends, usually 120 ohms, to limit signal reflections. Mid-bus or drop termination does not do that.",
    "id": 763
  },
  {
    "domain": "dep_operational_turnover",
    "question": "Two PLCs on the same plant network show intermittent loss of communication. Which configuration error commonly causes this type of fault?",
    "options": {
      "A": "A stored backup older than one week",
      "B": "An HMI screen with too many colors",
      "C": "A historian tag with a long description",
      "D": "A duplicate IP address on two devices"
    },
    "answer": "D",
    "explanation": "Duplicate IP addresses cause devices to compete for traffic and drop connections intermittently. The other items do not affect communication.",
    "id": 764
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A PROFINET device shows many CRC errors and slow response after installation. The switch port is set to 100 Mbps full duplex and the device is set to auto-negotiate. What is the probable cause?",
    "options": {
      "A": "A firmware mismatch in the HMI client software package",
      "B": "A tag name error in the historian configuration",
      "C": "A speed or duplex mismatch between the switch port and the device",
      "D": "A ground fault in the 24 V field power supply"
    },
    "answer": "C",
    "explanation": "When one side is forced and the other auto-negotiates, a duplex mismatch can result in collisions and CRC errors. Match both sides.",
    "id": 765
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A signal cable shield is grounded at both ends and the transmitter reading shows 60 Hz noise. What is the best corrective action?",
    "options": {
      "A": "Ground the shield at one end, usually the control end, and check for ground loops",
      "B": "Leave the shield ungrounded at both ends to isolate the cable from the plant ground",
      "C": "Route the cable beside a motor feeder for better protection",
      "D": "Replace the cable with a longer one of the same type"
    },
    "answer": "A",
    "explanation": "Grounding a shield at both ends can create a ground loop current that injects noise. Single-point grounding removes it. Running near power cables increases noise.",
    "id": 766
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A technician finds a control valve that opens when the controller output rises, but the P&ID specifies air-to-close. What is the most likely cause?",
    "options": {
      "A": "The operator password has expired on the workstation",
      "B": "The controller scan time is set too short for the loop",
      "C": "The historian is storing the signal too often",
      "D": "The actuator action or positioner setting does not match the design"
    },
    "answer": "D",
    "explanation": "Valve action is a design requirement. A mismatch between actuator or positioner configuration and the P&ID makes the valve act in the wrong direction.",
    "id": 767
  },
  {
    "domain": "dep_operational_turnover",
    "question": "During a stroke test the valve position feedback reads 48 percent when the command is 50 percent and 52 percent when it returns from above. What does this indicate?",
    "options": {
      "A": "A proportional band that is set too narrow",
      "B": "A transmitter range that is entered incorrectly in the DCS",
      "C": "An integral time that is set too short",
      "D": "Hysteresis or backlash of about 4 percent in the valve assembly"
    },
    "answer": "D",
    "explanation": "A difference in position depending on approach direction is hysteresis or backlash. It can cause limit cycling in a control loop.",
    "id": 768
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A thermocouple reads lower as the process heats up during a test. What is the most likely wiring problem?",
    "options": {
      "A": "A historian compression setting",
      "B": "Reversed polarity at a connection point",
      "C": "Incorrect engineering units configured at the HMI",
      "D": "An alarm deadband set too wide"
    },
    "answer": "B",
    "explanation": "Swapped thermocouple leads reverse the sign of the voltage, so the reading moves the wrong way. The other items would not produce an inverted response.",
    "id": 769
  },
  {
    "domain": "dep_operational_turnover",
    "question": "An RTD circuit shows a reading that jumps to the upper limit when a lead wire breaks. How is this behavior typically configured?",
    "options": {
      "A": "Time stamping of the alarm",
      "B": "Downscale latching on the HMI",
      "C": "Hot backup switching of the redundant controller pair",
      "D": "Upscale burnout drive on the input module or transmitter"
    },
    "answer": "D",
    "explanation": "Burnout detection drives the reading upscale or downscale when the sensor circuit opens, making a broken sensor visible. It is set in the input device.",
    "id": 770
  },
  {
    "domain": "dep_operational_turnover",
    "question": "The operational test for a new line requires the system to run at rated capacity for 72 consecutive hours with no unplanned stops. At hour 60 a stop occurs due to a defective instrument. What is the most appropriate action?",
    "options": {
      "A": "Continue counting from 60 hours and leave the failure out of the written record",
      "B": "Cancel the test and proceed to turnover without a retest",
      "C": "Record the failure, correct the cause and restart the test per the procedure",
      "D": "Declare the test passed since 60 hours is more than half the time"
    },
    "answer": "C",
    "explanation": "Acceptance criteria apply as written. A failure during a continuous run test means the run is restarted per the procedure after the cause is fixed. Waiving or hiding it weakens acceptance.",
    "id": 771
  },
  {
    "domain": "dep_operational_turnover",
    "question": "Which item belongs on a category A punch list (items that must be closed before start-up) in typical practice?",
    "options": {
      "A": "A missing guard on a rotating coupling",
      "B": "A missing label on a spare terminal strip",
      "C": "A typographical error in a manual",
      "D": "A cosmetic scratch on a panel door"
    },
    "answer": "A",
    "explanation": "Safety-critical items such as missing guards are normally closed before start-up. Cosmetic and documentation items are usually category B and closed later.",
    "id": 772
  },
  {
    "domain": "dep_operational_turnover",
    "question": "What is the purpose of as-built drawings in the turnover package?",
    "options": {
      "A": "To show the system as installed, including changes made in the field",
      "B": "To record the shift roster for the operations staff",
      "C": "To show the design as first proposed in the feasibility study to the sponsor",
      "D": "To list the vendor invoices and the payment dates"
    },
    "answer": "A",
    "explanation": "As-built drawings update the design documents with real changes, so maintenance staff work from accurate information.",
    "id": 773
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A contractor delivers red-lined drawings after the site work. What should happen to them before turnover?",
    "options": {
      "A": "They are incorporated into final as-built drawings under document control",
      "B": "They are stored by the contractor for the next two years",
      "C": "They are discarded since the original drawings are enough",
      "D": "They are handed to the operators as working copies without revision control"
    },
    "answer": "A",
    "explanation": "Field red-lines are marked up changes. They are converted into controlled as-built documents so the plant has an accurate record.",
    "id": 774
  },
  {
    "domain": "dep_operational_turnover",
    "question": "Which set of items is most complete for an operations handover package?",
    "options": {
      "A": "The vendor marketing brochure and price list for the hardware used",
      "B": "A one page summary of the project name, the owner and the final cost",
      "C": "Manuals, as-builts, configuration backups, test records, spares list and training records",
      "D": "The integrator's internal timesheets and invoices recorded for the project by the finance group"
    },
    "answer": "C",
    "explanation": "A handover package gives the owner what is needed to operate, maintain and restore the system. The other items do not.",
    "id": 775
  },
  {
    "domain": "dep_operational_turnover",
    "question": "When does operator training normally take place relative to start-up?",
    "options": {
      "A": "At the end of the warranty period for the system",
      "B": "After the first year of operation, to save training cost for the owner",
      "C": "During a plant shutdown that follows an incident",
      "D": "Before start-up, so operators can run the system safely from day one"
    },
    "answer": "D",
    "explanation": "Operators need training before they take over so that they can operate and respond to alarms. Waiting until after start-up exposes the plant to avoidable risk.",
    "id": 776
  },
  {
    "domain": "dep_operational_turnover",
    "question": "Which statement best distinguishes a site acceptance test from an operational test?",
    "options": {
      "A": "SAT checks the installed system against its specification, and the operational test checks performance with the real process",
      "B": "SAT reviews the design drawings for errors, and the operational test reviews the supplier invoices and contracts",
      "C": "SAT happens before the design is approved, and the operational test happens before feasibility",
      "D": "SAT is done at the vendor factory, and the operational test is done by the vendor sales team"
    },
    "answer": "A",
    "explanation": "SAT verifies installed performance against the specification on site, while the operational test confirms the system works with the actual process, materials and operators.",
    "id": 777
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A project contract defines substantial completion and final acceptance. What typically separates the two?",
    "options": {
      "A": "Substantial completion is reached after the warranty has expired and final payment is made in full",
      "B": "Substantial completion allows beneficial use, and final acceptance follows closure of open items",
      "C": "Substantial completion follows final acceptance, and both are signed on the same day",
      "D": "The two terms mean the same thing, and both are signed at the end of the warranty"
    },
    "answer": "B",
    "explanation": "Substantial completion means the system can be used as intended with minor items open, and final acceptance follows when open items and deliverables are done.",
    "id": 778
  },
  {
    "domain": "dep_operational_turnover",
    "question": "When does the warranty period normally start according to most contracts?",
    "options": {
      "A": "At the end of the feasibility study, when the project is approved by the sponsor group",
      "B": "On the day the first hardware item is ordered and paid for by the integrator",
      "C": "On the date the purchase order is issued to the vendor by the owner",
      "D": "On the date defined in the contract, often at acceptance or substantial completion"
    },
    "answer": "D",
    "explanation": "The start of a warranty is set in the contract, commonly at acceptance. Purchase orders and feasibility dates do not trigger it.",
    "id": 779
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A new controller replaces an old one on a continuous process. The plant wants minimum risk during cutover. Which approach supports this?",
    "options": {
      "A": "A planned cutover with a rollback plan, tested checklists and a backup of the old setup",
      "B": "Skipping the backup of the old controller to save time during the shutdown window",
      "C": "Swapping the controller during normal operation without a plan or a rollback path ready for use",
      "D": "Letting the operators learn the changes as they go while the plant keeps running"
    },
    "answer": "A",
    "explanation": "Cutover risk is managed by planning, rehearsing and having a way back if problems occur. Unplanned swaps and skipped backups raise risk.",
    "id": 780
  },
  {
    "domain": "dep_operational_turnover",
    "question": "The system runs normally, then stops with a watchdog fault after a new function block is added. Online monitoring shows the scan time rose from 12 ms to 95 ms. The configured watchdog is 80 ms. What is the best correction?",
    "options": {
      "A": "Optimize or relocate the new logic, then adjust tasks or the watchdog after analysis",
      "B": "Reduce the HMI refresh rate to one second for the screens",
      "C": "Increase the number of operator stations in the control room",
      "D": "Disable the watchdog so the fault stops appearing in the log and the plant keeps running"
    },
    "answer": "A",
    "explanation": "A scan time over the watchdog limit indicates an overload. The fix is to reduce or reorganize the load. Disabling the watchdog removes a protective function.",
    "id": 781
  },
  {
    "domain": "dep_operational_turnover",
    "question": "An interlock test shows a pump trips on high discharge pressure at 9.2 bar, but the approved setting is 8.0 bar. What should the team do?",
    "options": {
      "A": "Record the deviation, correct the setpoint, retest and document the result",
      "B": "Change the approved value in the documents to match what was found in the field test",
      "C": "Ignore the difference since the pump did trip as expected",
      "D": "Leave the setting since it is close to the approved value"
    },
    "answer": "A",
    "explanation": "A setting that differs from the approved value is a deviation. Correcting it, retesting and recording closes the issue. Editing documents to match the field hides the problem.",
    "id": 782
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A loop passes its loop check but oscillates in automatic. Which type of test did the loop check likely miss?",
    "options": {
      "A": "Polarity of the signal at the terminals of the field transmitter",
      "B": "The correct tag label on the transmitter",
      "C": "Dynamic performance under closed loop control, which needs a tuning review",
      "D": "Electrical continuity of the field wiring"
    },
    "answer": "C",
    "explanation": "Loop checks verify wiring and signal ranges. Control performance is evaluated through dynamic response tests and tuning.",
    "id": 783
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A plant turns over a system without a backup of the final controller program. What is the main risk?",
    "options": {
      "A": "Loss of the as-running configuration after a hardware failure or corrupted program",
      "B": "Slower response of the HMI screens for the operators during normal plant operation",
      "C": "A larger size of the cabinet for the system",
      "D": "Higher power usage by the controller in service"
    },
    "answer": "A",
    "explanation": "Without a current backup, restoring a failed controller returns an old or incomplete version. The listed alternatives are unrelated.",
    "id": 784
  },
  {
    "domain": "dep_operational_turnover",
    "question": "An integrator hands over passwords for the engineering workstations. Which turnover practice is appropriate?",
    "options": {
      "A": "Leave the default passwords unchanged so that support staff can log in easily",
      "B": "Transfer credentials under a documented process and change default or project passwords",
      "C": "Send the passwords by unencrypted email to the whole project team at once",
      "D": "Keep the passwords with the integrator for later service work and future support calls from the owner"
    },
    "answer": "B",
    "explanation": "Credentials are handed over in a controlled way and project or default passwords are changed so the owner controls access. Open email or default passwords weaken security.",
    "id": 785
  },
  {
    "domain": "dep_operational_turnover",
    "question": "Which approach is most useful when an intermittent fault appears only during production hours?",
    "options": {
      "A": "Change several components together and observe whether the fault disappears",
      "B": "Reset the controller each time the fault appears and note the time later",
      "C": "Wait for the fault to become permanent, then trace the wiring step by step",
      "D": "Collect trend and event logs during the fault and compare them with conditions at the time"
    },
    "answer": "D",
    "explanation": "Logs and trends capture evidence of the conditions that coincide with the fault. Changing many parts at once hides the true cause.",
    "id": 786
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A radar level transmitter reads incorrectly when the tank agitator runs. What is a sensible troubleshooting step?",
    "options": {
      "A": "Reinstall the historian software on the server and restore the last saved archive copy",
      "B": "Check for agitator blade interference in the beam path and adjust the echo curve",
      "C": "Replace the power supply of the PLC rack",
      "D": "Change the color theme of the HMI screens"
    },
    "answer": "B",
    "explanation": "Moving internal objects can reflect the radar signal. Reviewing the echo curve and mounting addresses the cause. The other actions are unrelated.",
    "id": 787
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A technician proof tests a high-high level switch by raising the level until the trip occurs. The check shows the trip at 92 percent when the setpoint is 90 percent. What is the proper next step?",
    "options": {
      "A": "Raise the setpoint to 92 percent in the documents to match the field result",
      "B": "Compare the result with the allowed tolerance and recalibrate if it is outside the limit",
      "C": "Mark it as passed since the trip occurred at a level close to the setpoint",
      "D": "Remove the switch from the interlock list and rely on the operator alarm"
    },
    "answer": "B",
    "explanation": "A trip must occur within the stated tolerance. If the result is outside it, the device is adjusted and retested.",
    "id": 788
  },
  {
    "domain": "dep_operational_turnover",
    "question": "Which of the following is most important when documenting a troubleshooting finding for turnover?",
    "options": {
      "A": "The hours the technician spent in the cabinet during the repair",
      "B": "The name of the person who found the fault",
      "C": "The symptom, root cause, corrective action and verification result",
      "D": "The color of the cable that was replaced"
    },
    "answer": "C",
    "explanation": "A good record explains what was seen, why it happened, what was done and how it was verified, which helps future maintenance.",
    "id": 789
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A lessons learned session is held at the end of the project. Which output has the greatest value for future projects?",
    "options": {
      "A": "A list of the names of people who made mistakes",
      "B": "Documented findings with owners and actions that update standards and templates",
      "C": "A summary of the final invoice for the project",
      "D": "Informal comments that are discussed in the meeting but not written down or assigned"
    },
    "answer": "B",
    "explanation": "Recorded lessons with owners and actions feed improvements to procedures and templates. Blame lists and unrecorded comments do not.",
    "id": 790
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A critical spare parts list is part of turnover. Which method best selects the items on it?",
    "options": {
      "A": "Choose the cheapest parts to keep the total spares cost low",
      "B": "Rank parts by consequence of failure, lead time and likelihood of failure",
      "C": "Choose parts the vendor wants to clear from its inventory at a discount price",
      "D": "Choose parts in alphabetical order by supplier name and part number"
    },
    "answer": "B",
    "explanation": "Critical spares are chosen using consequence, lead time and failure likelihood so that long outages are avoided.",
    "id": 791
  },
  {
    "domain": "dep_operational_turnover",
    "question": "During commissioning, a 3-wire RTD gives a reading about 2 degrees too high that increases with longer cable length. Which is the most likely explanation?",
    "options": {
      "A": "The HMI refresh rate is set higher than needed",
      "B": "The historian compression setting is too large for the signal, so small changes are lost",
      "C": "Lead wire resistance is not fully compensated, for example from a poor connection",
      "D": "The alarm limits are set too tight for the process"
    },
    "answer": "C",
    "explanation": "A 3-wire RTD compensates equal lead resistance. A poor connection or unbalanced lead adds error that grows with cable length. The other items do not affect the measurement.",
    "id": 792
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A group tests the emergency shutdown sequence of a compressor under real conditions after the SAT. Which term describes this test best?",
    "options": {
      "A": "An operational or functional test with the live process to confirm performance",
      "B": "A feasibility analysis covering the project cost and its benefits",
      "C": "A requirements workshop with the users",
      "D": "A bid evaluation of the suppliers"
    },
    "answer": "A",
    "explanation": "Testing a shutdown with the live process is part of operational testing. The other activities occur in earlier phases.",
    "id": 793
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A newly commissioned system has 15 open punch list items. Safety items are closed. How should the remaining items be managed?",
    "options": {
      "A": "Hand the items to the operators with no documentation",
      "B": "Delete the list so that turnover finishes on time",
      "C": "Wait until the warranty period expires before reviewing the open items with the vendor",
      "D": "Assign owners and due dates, track the items and close them before final acceptance"
    },
    "answer": "D",
    "explanation": "Open items need ownership, dates and tracking so they are resolved before final acceptance. Deleting or deferring them leaves defects.",
    "id": 794
  },
  {
    "domain": "dep_operational_turnover",
    "question": "The operations team reports that new alarms occur constantly after start-up, many for minor events. Which action best addresses this during deployment?",
    "options": {
      "A": "Switch off the alarm horn for the operator stations and review the alarms again next year",
      "B": "Set the same priority on the alarms in the system",
      "C": "Review and adjust alarm limits, priorities and deadbands under the alarm philosophy",
      "D": "Add more alarms to catch the minor events as well"
    },
    "answer": "C",
    "explanation": "Alarm flooding is addressed through rationalization, correct limits and deadbands. Disabling the horn or adding more alarms makes the problem worse.",
    "id": 795
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A Foundation Fieldbus segment has devices that drop off randomly. Measurements show low signal amplitude. Which items should be inspected first?",
    "options": {
      "A": "The operator shift handover forms and the training records for the plant crew",
      "B": "The HMI font sizes and display themes used on the operator stations",
      "C": "Terminators, cable length and the power conditioner, since the segment needs two terminators",
      "D": "The historian disk space and the retention settings for the archived data"
    },
    "answer": "C",
    "explanation": "A Fieldbus segment requires correct termination, limited length and a proper power supply. Low signal amplitude points to these physical layer items.",
    "id": 796
  },
  {
    "domain": "dep_operational_turnover",
    "question": "An alarm test shows an alarm priority set to 'high' in the DCS while the rationalization record lists it as 'low'. What does this reveal?",
    "options": {
      "A": "A calibration error in the field device that needs a new calibration",
      "B": "A hardware failure in the HMI workstation that shows the alarm list",
      "C": "A network latency problem on the plant backbone that delays alarm messages to the operator stations",
      "D": "A configuration deviation from the approved alarm documentation that needs correction"
    },
    "answer": "D",
    "explanation": "A mismatch between the system and its approved alarm record is a configuration deviation. It is fixed or formally reviewed.",
    "id": 797
  },
  {
    "domain": "dep_operational_turnover",
    "question": "What is the key reason to confirm that final configurations are placed under version control at turnover?",
    "options": {
      "A": "So the owner can trace, compare and restore known versions in the future",
      "B": "So the controller runs faster after the handover",
      "C": "So the integrator can claim ownership of the program code after the handover",
      "D": "So the project cost is lowered in the records"
    },
    "answer": "A",
    "explanation": "Version control gives the owner a reliable history and a way to restore or audit changes. It does not influence speed or ownership claims.",
    "id": 798
  },
  {
    "domain": "dep_operational_turnover",
    "question": "Which condition is most likely to cause a pH loop to behave poorly during the operational test even though the electronics pass all checks?",
    "options": {
      "A": "A typing error in the revision number of a document in the turnover package",
      "B": "A nonlinear process gain with a fixed tuning that does not suit the whole range",
      "C": "A cabinet door that does not close fully and lets dust into the electronics",
      "D": "A mislabeled cable tray that makes the cable route hard to follow in the field area"
    },
    "answer": "B",
    "explanation": "The pH titration curve is highly nonlinear, so a single tuning setting can be too aggressive in the steep region and too slow elsewhere.",
    "id": 799
  },
  {
    "domain": "dep_operational_turnover",
    "question": "A new motor starts from the local station but ignores start commands from the DCS. The local/remote selector switch is found in local. What is the best first action?",
    "options": {
      "A": "Raise the motor overload setting to the next higher value on the starter",
      "B": "Rewrite the start logic in the controller program from scratch",
      "C": "Replace the DCS digital output card and retest the same command",
      "D": "Place the selector in remote and repeat the DCS start test before changing any hardware"
    },
    "answer": "D",
    "explanation": "A selector in local blocks remote commands by design. Checking the simplest explanation first avoids needless part swaps and program changes.",
    "id": 800
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A thermographic survey during a periodic inspection of a control panel shows one terminal block running 35 degrees C hotter than its neighbors under the same load. What is the best next step?",
    "options": {
      "A": "Record the reading and compare it with next year's annual survey before acting",
      "B": "Replace the panel power supply as a precaution since heat usually comes from the supply itself",
      "C": "Schedule an outage to inspect the connection and retorque or replace the terminal",
      "D": "Increase the cabinet fan speed and recheck the same terminal again after about one month"
    },
    "answer": "C",
    "explanation": "A localized hot spot under normal load points to a loose or degraded connection, which is fixed by a planned outage, inspection and retorque. Waiting, replacing the supply, or only adding cooling leaves the fault in place.",
    "id": 801
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Which set of factors should mainly drive the interval between periodic inspections of an automation asset?",
    "options": {
      "A": "Warranty length, the integrator's preferred schedule, panel color and the number of I/O points",
      "B": "Original purchase price, installation date, vendor brand and the size of the maintenance team",
      "C": "Operator preference, seasonal staffing levels, the previous audit date and the local climate zone",
      "D": "Asset criticality, failure history, operating environment and the manufacturer's recommendations"
    },
    "answer": "D",
    "explanation": "Inspection intervals are risk based, so criticality, history, environment and vendor guidance set them. Price, warranty or staffing do not describe how likely or how harmful a failure is.",
    "id": 802
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A packaging line controller has an MTBF of 900 hours and an MTTR of 100 hours. What is its inherent availability?",
    "options": {
      "A": "10 percent",
      "B": "99 percent",
      "C": "81 percent",
      "D": "90 percent"
    },
    "answer": "D",
    "explanation": "Inherent availability equals MTBF divided by the sum of MTBF and MTTR, which is 900 divided by 1,000, or 90 percent. Ten percent is the unavailability, and the other values come from misusing the ratio.",
    "id": 803
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Why do technicians record both as-found and as-left values during an instrument calibration check?",
    "options": {
      "A": "As-left data replaces the need for later calibration records because it proves permanent accuracy",
      "B": "As-found data shows drift since the last check, which helps decide whether the interval should change",
      "C": "As-found data is used to size the transmitter range, while as-left data sets the alarm limits",
      "D": "Both values are kept to satisfy the purchase order that closes the vendor's warranty period"
    },
    "answer": "B",
    "explanation": "Comparing as-found readings with the earlier as-left values reveals drift trends, which supports adjusting calibration intervals. They are not used to size ranges or set alarms.",
    "id": 804
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Who normally determines the proof test interval of a safety instrumented function in operation?",
    "options": {
      "A": "The operations shift supervisor picks it each year based on how often the plant has tripped",
      "B": "The DCS vendor sets one standard interval for the safety loops across the site",
      "C": "The SIL verification calculation and safety manual, which operations then follows",
      "D": "The insurance carrier assigns it from the plant's age and the number of prior incidents"
    },
    "answer": "C",
    "explanation": "The interval is a design input from the SIL verification, using the failure data in the safety manual, and operations must keep to it. It is not chosen by trip frequency, the DCS vendor, or an insurer.",
    "id": 805
  },
  {
    "domain": "om_inspection_support_training",
    "question": "During a walkdown, an inspector finds a safety interlock bypass that has been active for three weeks with no authorization record. What should happen first?",
    "options": {
      "A": "Leave it in place because it has run for three weeks without harm to the process",
      "B": "Treat it as a deviation, confirm compensating measures and escalate under the bypass procedure",
      "C": "Remove the bypass immediately while the process runs and note the change afterward in the shift log",
      "D": "Ask the vendor to rewrite the interlock logic so that a bypass will not be needed again"
    },
    "answer": "B",
    "explanation": "An unauthorized bypass is a safety management deviation. Compensating measures and escalation come first, since pulling it online without assessment could itself trip the process.",
    "id": 806
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Before mating two fiber optic connectors during a network inspection, what is the recommended practice?",
    "options": {
      "A": "Apply a thin coat of contact grease to the ferrule so the connection stays sealed",
      "B": "Wipe the ferrule with a dry cotton swab and mate the connectors straight away to save time",
      "C": "Scope the end faces and clean them with approved lint-free wipes or a cleaner",
      "D": "Blow on the end face to remove dust, then mate the connectors with firm pressure"
    },
    "answer": "C",
    "explanation": "Contamination on the end face is a leading cause of fiber loss, so scope inspection and approved cleaning come first. Breath, cotton, or grease add contamination.",
    "id": 807
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A VRLA battery pack in a control room UPS is inspected. About how often do such batteries typically need replacement under normal conditions?",
    "options": {
      "A": "Each ten to twelve years, because sealed batteries lose little capacity in service",
      "B": "Each twelve to eighteen months, since the float charge wears them out in a year",
      "C": "Each seven to nine years, which matches the average life of the UPS electronics",
      "D": "Every three to five years, or sooner if capacity tests fall below limits"
    },
    "answer": "D",
    "explanation": "Valve regulated lead acid batteries commonly last three to five years in a UPS, and capacity tests decide the actual replacement point. Longer or shorter spans are not typical.",
    "id": 808
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A user reports that a recurring PLC fault appears every few days and needs analysis of program logic and trend data. Which support level normally handles it?",
    "options": {
      "A": "The purchasing department, which can order a replacement CPU under the service contract",
      "B": "First level support, since a repeating fault has a documented script on the help desk",
      "C": "The operator on shift, who can clear the fault code and keep the process running",
      "D": "Second or third level support with engineering access to the code and diagnostics"
    },
    "answer": "D",
    "explanation": "Repeating faults that require code and data analysis exceed first line triage and go to deeper tiers. The help desk script covers known simple issues only.",
    "id": 809
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Two tickets arrive at once. One reports a cosmetic misalignment on an HMI faceplate. The other reports a loss of view on the main reactor display. How should they be prioritized?",
    "options": {
      "A": "The faceplate ticket first, because it was reported by a more senior user",
      "B": "The faceplate ticket first, since it is quicker to close and improves the closure metric",
      "C": "The reactor display ticket first, because priority weighs impact and urgency",
      "D": "Both at the same level, since first come first served keeps the queue fair"
    },
    "answer": "C",
    "explanation": "Priority is set by impact and urgency, and a lost view of a critical process has far higher safety and production impact. Seniority or quick wins should not set the order.",
    "id": 810
  },
  {
    "domain": "om_inspection_support_training",
    "question": "An SLA states a 30 minute response time and a 4 hour resolution time for priority one issues. What does the response time measure?",
    "options": {
      "A": "The time until the vendor ships replacement parts to the plant",
      "B": "The time until a qualified person acknowledges and starts work on the ticket",
      "C": "The time until the user confirms in writing that the problem is closed",
      "D": "The time until the root cause is found and a permanent fix is installed"
    },
    "answer": "B",
    "explanation": "Response time covers acknowledgement and start of work. Resolution time is the separate target for restoring service, and root cause or parts are measured elsewhere.",
    "id": 811
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A vendor engineer asks for remote access to a control system for troubleshooting. Which approach best supports security?",
    "options": {
      "A": "Share the administrator password by phone and let the engineer connect from a personal laptop",
      "B": "An approved, authenticated, logged connection through a DMZ jump host",
      "C": "Leave a permanent VPN tunnel open directly to the controller network to speed up future support",
      "D": "Open an inbound firewall port to the PLC and rely on the vendor's own antivirus"
    },
    "answer": "B",
    "explanation": "Remote vendor access should be controlled, time limited, authenticated and recorded, in line with ISA/IEC 62443 guidance. Permanent tunnels and shared passwords weaken that control.",
    "id": 812
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A help desk sees the same communication fault logged eleven times in one month on different shifts. Which process should be started?",
    "options": {
      "A": "Capacity planning, to add more help desk staff for the next quarter",
      "B": "Change freeze, to block further edits to plant documentation this month",
      "C": "Incident closure, to confirm each ticket was solved within the response target",
      "D": "Problem management, to remove the underlying cause of the repeated faults"
    },
    "answer": "D",
    "explanation": "Repeated incidents with one symptom call for problem management and root cause analysis. Restoring service each time treats the effect, not the source.",
    "id": 813
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Which item adds the most value to a technical support knowledge base article about a recurring fault?",
    "options": {
      "A": "The name of the technician who first saw the fault and their shift schedule for the week",
      "B": "A short note saying the problem was fixed with no detail on how it was solved",
      "C": "Symptoms, affected versions, verified resolution steps and the date it was tested",
      "D": "A copy of the vendor sales brochure and the original purchase order for the equipment"
    },
    "answer": "C",
    "explanation": "A usable article lets the next person recognize and fix the issue, so symptoms, versions and tested steps matter. Names and sales material do not help resolution.",
    "id": 814
  },
  {
    "domain": "om_inspection_support_training",
    "question": "In a training needs analysis, what does the task analysis step determine?",
    "options": {
      "A": "How much budget the training department received in the previous year",
      "B": "Which individual employees performed poorly on last year's review",
      "C": "Which training vendor offers the lowest price per seat for the course",
      "D": "The knowledge, skills and steps required to perform each job task correctly"
    },
    "answer": "D",
    "explanation": "Task analysis breaks a job into the steps and competencies needed. Person analysis is the step that identifies who has gaps.",
    "id": 815
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A training needs analysis shows that two of twelve operators already pass the competency test for a new batch sequence. What does this person analysis result support?",
    "options": {
      "A": "Postponing the project until the twelve operators pass the test on their own",
      "B": "Skipping training for the group, because a small share passing proves the system is easy to use",
      "C": "Training the twelve at the same depth so the records look uniform",
      "D": "Training the remaining ten and using the two as coaches or reviewers"
    },
    "answer": "D",
    "explanation": "Person analysis targets training at the people who show a gap, and existing competence can be reused. Uniform training wastes time, and skipping it leaves ten people unprepared.",
    "id": 816
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A post course written test shows that operators can state the steps of an emergency shutdown. Which Kirkpatrick level does this evidence support?",
    "options": {
      "A": "Level 1, reaction",
      "B": "Level 2, learning",
      "C": "Level 4, results",
      "D": "Level 3, behavior"
    },
    "answer": "B",
    "explanation": "A test of knowledge gained measures learning. Reaction is satisfaction with the course, behavior is on the job application, and results are business outcomes.",
    "id": 817
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Three months after training, a supervisor observes whether operators follow the new alarm response steps during real upsets. What is being evaluated?",
    "options": {
      "A": "Learning in the classroom, the second level of the Kirkpatrick model",
      "B": "Behavior on the job, the third level of the Kirkpatrick model",
      "C": "Reaction to the course, the first level of the Kirkpatrick model",
      "D": "Return on investment, a fifth step added by some training teams"
    },
    "answer": "B",
    "explanation": "Observation of real work performance after a delay is the behavior level. Reaction and learning are measured during or right after the course.",
    "id": 818
  },
  {
    "domain": "om_inspection_support_training",
    "question": "What is the main advantage of an operator training simulator for abnormal situation response?",
    "options": {
      "A": "It lets trainers test new control code directly on the live process while it is running",
      "B": "It lowers the number of alarms in the real plant by adjusting their limits during training",
      "C": "It removes the need for written operating procedures once operators finish the course",
      "D": "Operators practice upsets and emergency actions on a process model with no plant risk"
    },
    "answer": "D",
    "explanation": "A simulator gives safe, repeatable practice of rare events. It does not replace procedures or touch the live process.",
    "id": 819
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Which topic belongs in safe operation training for personnel who work on a controlled process?",
    "options": {
      "A": "Network packet capture, switch configuration backup and VLAN design",
      "B": "Tax reporting for capital equipment and depreciation schedule rules",
      "C": "Spreadsheet formatting, vendor price negotiation and company logo standards",
      "D": "Lockout and tagout, permit to work, bypass rules and emergency shutdown"
    },
    "answer": "D",
    "explanation": "Safe operation covers hazards and controls that protect people and the process. The other lists are unrelated administrative or network design topics.",
    "id": 820
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Which topic is most relevant to secure operation training for plant operators?",
    "options": {
      "A": "Spotting phishing, handling USB media and protecting credentials",
      "B": "Compiling PLC firmware from source and signing it with a vendor certificate",
      "C": "Configuring firewall rule sets and writing intrusion detection signatures",
      "D": "Designing the network ring topology and calculating switch bandwidth"
    },
    "answer": "A",
    "explanation": "Operators are the first line of defense, so awareness behavior matters most. Rule sets, firmware signing, and topology design belong to engineers.",
    "id": 821
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Under OSHA process safety management, how often must employees involved in operating a process receive refresher training at minimum?",
    "options": {
      "A": "At least yearly",
      "B": "At least every three years",
      "C": "When the process is changed",
      "D": "At least once per five years"
    },
    "answer": "B",
    "explanation": "29 CFR 1910.119 requires refresher training at least every three years, and more often if the employer decides. A change in the process triggers separate training.",
    "id": 822
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Under OSHA process safety management, how often must operating procedures be reviewed and certified as current and accurate?",
    "options": {
      "A": "Once per year",
      "B": "Once per three years",
      "C": "Once per five years",
      "D": "At each plant turnaround"
    },
    "answer": "A",
    "explanation": "The PSM standard requires an annual certification that operating procedures remain current. The three year interval applies to refresher training, not procedure review.",
    "id": 823
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A controls upgrade adds new operator screens and a new batch sequence. Under a pre-startup safety review, what should be confirmed about personnel?",
    "options": {
      "A": "That training can be scheduled within the first year after the new system runs",
      "B": "That training of each affected employee is done before startup",
      "C": "That operators have received a copy of the screens by email",
      "D": "That the control engineers have read the vendor release notes"
    },
    "answer": "B",
    "explanation": "A pre-startup safety review confirms training has been completed for those involved before the changed process starts. Later or informal training does not meet that check.",
    "id": 824
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Which record best proves that an operator was trained on a procedure?",
    "options": {
      "A": "A note in the trainee's email saying the course was interesting and well run",
      "B": "A shared folder listing the names of the employees currently on site",
      "C": "A dated entry with course content, trainer, trainee and how understanding was verified",
      "D": "A badge swipe log showing the trainee entered the classroom building that day"
    },
    "answer": "C",
    "explanation": "Training records need who, when, what and how competence was verified. Attendance alone, general rosters or feedback comments do not prove competence.",
    "id": 825
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Which training design choice best matches adult learning principles for technicians learning a new HMI?",
    "options": {
      "A": "A recorded video watched once with no follow up exercise or feedback",
      "B": "Hands-on exercises tied to real tasks, with time to practice and ask questions",
      "C": "A long lecture of slides read aloud and a single test at the end of the day",
      "D": "A reading list of vendor manuals handed out the week before the cutover"
    },
    "answer": "B",
    "explanation": "Adults learn best through relevant, practical application. Passive lectures, reading alone, or a single video have weak retention.",
    "id": 826
  },
  {
    "domain": "om_inspection_support_training",
    "question": "What is the best way to confirm a technician can calibrate a smart transmitter after training?",
    "options": {
      "A": "A supervised practical demonstration using the real procedure and a checklist",
      "B": "A self-rating form in which the technician scores confidence from one to five",
      "C": "A multiple choice quiz on the transmitter's model numbers and wetted materials",
      "D": "A signed note from a coworker stating the technician watched the class"
    },
    "answer": "A",
    "explanation": "Competency in a hands-on skill is shown by performing the task to a standard. Quizzes and self-ratings test recall or opinion, not ability.",
    "id": 827
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A site hires contractors to work in a hazardous area for two weeks. What should come before they are given access to the area?",
    "options": {
      "A": "A short safety video emailed to the contractor company after the work begins",
      "B": "A tour of the main office and a copy of the company organization chart and phone list",
      "C": "Site orientation on hazards, permits and emergency response, with attendance recorded",
      "D": "An email with the contractor's supervisor contact and the project invoice schedule"
    },
    "answer": "C",
    "explanation": "Contractors need site specific hazard and emergency information before working, and attendance should be recorded. Later or generic material leaves a gap.",
    "id": 828
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A cabinet inspection finds clogged ventilation filters and a rise in panel temperature. Why does this matter for controllers and drives inside?",
    "options": {
      "A": "Dust on the filter changes the program stored in the controller memory",
      "B": "Clogged filters increase the supply voltage supplied to the power modules",
      "C": "Heat above the rated ambient limit shortens component life and causes faults",
      "D": "High temperature raises the network speed and causes data collisions on the bus"
    },
    "answer": "C",
    "explanation": "Electronics are rated for a maximum ambient temperature, and exceeding it reduces life and reliability. Dust does not alter programs or network speeds.",
    "id": 829
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Why do periodic inspections include a terminal torque check on power and I/O connections?",
    "options": {
      "A": "Retorquing resets the module firmware so that diagnostics clear at the same time",
      "B": "Thermal cycling and vibration loosen connections, raising resistance and heating",
      "C": "Over time the terminal metal grows and forces the wire insulation to split open",
      "D": "Terminals tighten themselves with age, so the check confirms they are not over tight"
    },
    "answer": "B",
    "explanation": "Thermal cycling and vibration loosen screw terminals, creating high resistance joints that heat. Terminals do not tighten on their own.",
    "id": 830
  },
  {
    "domain": "om_inspection_support_training",
    "question": "An inspector checks a differential pressure transmitter with a fluid process and finds the reading is stuck at the same value. Which cause should be checked first?",
    "options": {
      "A": "A software bug in the operator workstation operating system after a patch",
      "B": "A mismatch in the plant's mains frequency supplied by the local utility",
      "C": "An outdated ISA-5.1 symbol on the loop drawing for that instrument",
      "D": "Plugged impulse lines or a blocked isolation valve at the process tap"
    },
    "answer": "D",
    "explanation": "A frozen reading on a differential pressure device in service often means blocked sensing lines or a valve in the wrong position. Drawing symbols and workstation software are unlikely sources.",
    "id": 831
  },
  {
    "domain": "om_inspection_support_training",
    "question": "What does a partial stroke test of a safety shutdown valve provide?",
    "options": {
      "A": "Evidence that the valve moves and the actuator responds, without full closure",
      "B": "A full proof test that removes the need to inspect the valve seat tightness",
      "C": "A change to the valve fail position that is stored in the logic solver",
      "D": "A measurement of pipe vibration along the entire length of the pipeline"
    },
    "answer": "A",
    "explanation": "Partial stroking shows the valve is not stuck and can improve diagnostic coverage, but it does not check full closure or seat leakage.",
    "id": 832
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A fall-of-potential test is performed during a periodic grounding inspection. What does it measure?",
    "options": {
      "A": "The insulation level of a field cable between conductor and shield",
      "B": "The frequency of the AC supply that feeds the cabinet",
      "C": "The resistance of a ground electrode or grounding system to earth",
      "D": "The signal strength of a wireless gateway at the edge of the plant"
    },
    "answer": "C",
    "explanation": "The fall-of-potential method measures earth resistance of a grounding electrode. It is unrelated to cable insulation, wireless signals, or supply frequency.",
    "id": 833
  },
  {
    "domain": "om_inspection_support_training",
    "question": "IEC 60079-17 defines levels of inspection for electrical installations in explosive atmospheres. Which list matches those levels?",
    "options": {
      "A": "Visual, close and detailed",
      "B": "Basic, extended and acceptance",
      "C": "Screening, scoped and certified",
      "D": "Initial, routine and final"
    },
    "answer": "A",
    "explanation": "IEC 60079-17 describes visual, close and detailed inspections, with depth increasing in that order. The other lists are not its inspection grades.",
    "id": 834
  },
  {
    "domain": "om_inspection_support_training",
    "question": "During inspection of a zener barrier installation, which check is most important for the barrier to protect the hazardous area?",
    "options": {
      "A": "The barrier ground connection is intact and has low resistance to earth",
      "B": "The barrier is installed as close as possible to the hazardous area side",
      "C": "The barrier label is facing the front of the rail for easy reading by operators",
      "D": "The barrier is painted the same color as the surrounding panel components"
    },
    "answer": "A",
    "explanation": "A zener barrier diverts fault energy to ground, so a good ground connection is essential. Label orientation or color does not affect protection.",
    "id": 835
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A periodic cybersecurity inspection of the control network is planned. Which activity is most appropriate?",
    "options": {
      "A": "Disable event logging to reduce the load on the historian server",
      "B": "Change the passwords to one shared value to simplify support",
      "C": "Review firewall rules, user accounts, patch status and the asset inventory",
      "D": "Reset the controllers to factory defaults to confirm the baseline"
    },
    "answer": "C",
    "explanation": "Periodic reviews compare current configuration with the baseline to find drift. Disabling logs or shared passwords weakens security.",
    "id": 836
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A network scan during an inspection finds an unknown device with an IP address on the process control network. What is the best response?",
    "options": {
      "A": "Ignore it because process networks do not have unknown devices in normal use",
      "B": "Investigate it under the incident procedure and isolate it if it cannot be approved",
      "C": "Add it to the asset inventory right away so the scan results look clean",
      "D": "Reboot the nearest switch to see whether the device disappears"
    },
    "answer": "B",
    "explanation": "An unidentified device may be a rogue or misconfigured asset, so it should be investigated and isolated under the incident process. Ignoring or listing it without checks hides a possible threat.",
    "id": 837
  },
  {
    "domain": "om_inspection_support_training",
    "question": "An inspection compares the as-built drawings with the field and finds three loops wired differently from the drawings. What is the proper action?",
    "options": {
      "A": "Delete the drawings for those loops to avoid confusing the maintenance team",
      "B": "Mark up the drawings, route changes through document control and reissue them",
      "C": "Rewire the three loops to match the old drawings during the next production run",
      "D": "Leave the drawings as they are, since the field wiring is working normally"
    },
    "answer": "B",
    "explanation": "Drawings must show what is installed, and updates go through document control. Rewiring a working loop to match outdated drawings adds risk.",
    "id": 838
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A periodic check of 240 loops finds that 12 loops fail their calibration tolerance. What percentage of loops failed?",
    "options": {
      "A": "5 percent",
      "B": "12 percent",
      "C": "20 percent",
      "D": "2 percent"
    },
    "answer": "A",
    "explanation": "Twelve divided by 240 equals 0.05, or 5 percent. Twelve percent confuses the count with the rate, and 20 percent inverts the ratio.",
    "id": 839
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Eighteen operators each need 6 hours of training, and a classroom session holds at most 6 operators. How many sessions are needed, and how many total trainee hours does the course deliver?",
    "options": {
      "A": "6 sessions and 108 trainee hours",
      "B": "18 sessions and 6 trainee hours",
      "C": "3 sessions and 108 trainee hours",
      "D": "3 sessions and 36 trainee hours"
    },
    "answer": "C",
    "explanation": "Eighteen operators divided by six seats gives three sessions, and 18 operators times 6 hours gives 108 trainee hours. The other answers miscount sessions or hours.",
    "id": 840
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Four repairs on a pump skid took 2, 4, 6 and 4 hours. What is the mean time to repair?",
    "options": {
      "A": "16 hours",
      "B": "3 hours",
      "C": "5 hours",
      "D": "4 hours"
    },
    "answer": "D",
    "explanation": "The total is 16 hours across four repairs, so the mean is 4 hours. Sixteen is the sum, not the average.",
    "id": 841
  },
  {
    "domain": "om_inspection_support_training",
    "question": "What is the purpose of an escalation matrix in a technical support process?",
    "options": {
      "A": "It lists the operators who are trained for each console in the control room",
      "B": "It lists the spare parts stored in the warehouse and their bin locations",
      "C": "It states who is contacted at each level and when, so issues reach the right expertise",
      "D": "It sets the monthly price of the support contract for each plant area"
    },
    "answer": "C",
    "explanation": "An escalation matrix defines roles, contacts and time limits for moving an issue up. It is not a spares list, a price list or a staffing roster.",
    "id": 842
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Before calling vendor support about a controller fault, what information should the technician collect first?",
    "options": {
      "A": "A summary of the plant's financial results for the past quarter",
      "B": "Versions, fault codes, recent changes and a timeline of events",
      "C": "The vendor's sales representative name and the original quotation number",
      "D": "The number of operators on shift and the time of the last lunch break"
    },
    "answer": "B",
    "explanation": "Support can only diagnose with specifics such as versions, fault codes and what changed. Sales or financial data do not help.",
    "id": 843
  },
  {
    "domain": "om_inspection_support_training",
    "question": "How does a warranty differ from a support agreement for an automation system?",
    "options": {
      "A": "A warranty covers defects for a set period, while support covers defined services",
      "B": "A warranty is paid monthly, while a support agreement is included free with the purchase price",
      "C": "A warranty covers operator training, while a support agreement covers the cost of shipping",
      "D": "They are the same document, but one is used for software and the other for hardware"
    },
    "answer": "A",
    "explanation": "A warranty addresses defects under stated terms, whereas a support agreement defines ongoing services and service levels. They are separate commercial instruments.",
    "id": 844
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A help desk reports that 72 of 90 calls this month were solved by the first person who answered. What is the first contact resolution rate?",
    "options": {
      "A": "72 percent",
      "B": "18 percent",
      "C": "80 percent",
      "D": "90 percent"
    },
    "answer": "C",
    "explanation": "Seventy-two divided by ninety equals 0.8, or 80 percent. Eighteen is the number not solved at first contact, not the rate.",
    "id": 845
  },
  {
    "domain": "om_inspection_support_training",
    "question": "What makes a periodic inspection checklist item well written?",
    "options": {
      "A": "It combines six unrelated checks into one line to keep the checklist short",
      "B": "It states a specific check, how to do it and a measurable pass or fail criterion",
      "C": "It leaves out acceptance limits so that results are not seen as blame",
      "D": "It uses broad wording such as inspect panel so that the technician can use judgment"
    },
    "answer": "B",
    "explanation": "A clear item with a method and criterion gives repeatable results across inspectors. Vague or merged items produce inconsistent findings.",
    "id": 846
  },
  {
    "domain": "om_inspection_support_training",
    "question": "During a periodic alarm system inspection, why test annunciation from the field device to the operator display?",
    "options": {
      "A": "To prove the chain from sensor to display works and the operator can see it",
      "B": "To confirm the alarm color matches the company brand guide and logo",
      "C": "To check that the historian has enough disk space for the next audit",
      "D": "To raise the alarm limits slightly so fewer alarms appear on the console"
    },
    "answer": "A",
    "explanation": "An end to end test checks every link from the field device to the operator. Changing limits, disk space or branding colors are not purposes of the test.",
    "id": 847
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Inspection findings are being classified as critical, major or minor. Why assign target due dates to each class?",
    "options": {
      "A": "So that critical items are delayed until the next planned plant shutdown",
      "B": "So higher risk items are corrected sooner and tracked against agreed times",
      "C": "So that minor items can be closed without evidence of correction",
      "D": "So that the findings share a single due date at the end of the year"
    },
    "answer": "B",
    "explanation": "Risk based due dates drive timely corrective action and tracking. Closing without evidence or delaying critical items defeats the purpose.",
    "id": 848
  },
  {
    "domain": "om_inspection_support_training",
    "question": "An outdoor junction box is rated NEMA 4X. During inspection which condition most directly threatens that rating?",
    "options": {
      "A": "A label on the door that uses a different font from the plant standard",
      "B": "A cable tie color that differs from the color scheme used inside the control room",
      "C": "A cracked or missing gasket, or an open conduit entry letting water in",
      "D": "A junction box mounted at a height of one meter instead of two"
    },
    "answer": "C",
    "explanation": "NEMA 4X relies on intact seals and closed entries to keep water and corrosion out. Label font, tie color or mounting height do not affect the rating.",
    "id": 849
  },
  {
    "domain": "om_inspection_support_training",
    "question": "Operators are to be trained on HMI navigation after a redesign following ISA-101 principles. What should the training stress?",
    "options": {
      "A": "Consistent navigation and quick recognition of abnormal conditions",
      "B": "Memorizing the names of the display developers and the project dates",
      "C": "Changing screen colors individually to match each operator's preference",
      "D": "Ignoring the alarm summary because the new screens hide abnormal values"
    },
    "answer": "A",
    "explanation": "ISA-101 style HMIs rely on consistency and clear abnormal indication, so training should build those skills. Personalizing colors would break the consistency.",
    "id": 850
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A site runs an emergency shutdown drill. What does the drill mainly verify besides the logic?",
    "options": {
      "A": "That the historian can store a longer record of the drill in the archive",
      "B": "That vendors will pay for damage that occurs during testing",
      "C": "That the company can reduce the number of shutdown valves in the plant",
      "D": "People know their roles and actions, and procedures and communication work"
    },
    "answer": "D",
    "explanation": "Drills test people, procedures and communication together with the system response. Historian storage, valve count or vendor payment are not the aims.",
    "id": 851
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A change in alarm priorities was made in the control system. Which training step is appropriate before the change goes live?",
    "options": {
      "A": "Wait until the first plant upset occurs and explain the new priorities at that time",
      "B": "Post the new alarm list in the control room for voluntary reading",
      "C": "Send an email to the control engineers, since operators learn from experience",
      "D": "Brief affected operators on the new priorities and expected responses"
    },
    "answer": "D",
    "explanation": "People who respond to alarms need to know the changes before they go live. Informing only engineers or waiting for an upset creates risk.",
    "id": 852
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A company wants to measure whether an operator training program reduced incidents. Which comparison best shows this result level?",
    "options": {
      "A": "The count of trainees who said the coffee was good in the evaluation forms",
      "B": "The number of hours the training room was booked in the same period",
      "C": "The number of slides used in the training material this year versus last year",
      "D": "Incident and near miss rates before and after the program, adjusted for other changes"
    },
    "answer": "D",
    "explanation": "Business results such as fewer incidents show the impact of training. Slide count, comments on refreshments or room hours are not outcomes.",
    "id": 853
  },
  {
    "domain": "om_inspection_support_training",
    "question": "What is the main use of a competency matrix for a control room team?",
    "options": {
      "A": "Which skills each person holds and the gaps to fill in training plans",
      "B": "It ranks employees by pay grade so that raises can be allocated each year",
      "C": "It lists the alarm setpoints used in each unit of the plant",
      "D": "It records the serial numbers of the operator workstations in the room"
    },
    "answer": "A",
    "explanation": "A competency matrix maps people to required skills, which guides training and staffing. It is not a pay, asset or alarm record.",
    "id": 854
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A maintenance technician will open energized electrical panels as part of periodic inspections. Which training requirement fits NFPA 70E?",
    "options": {
      "A": "Qualified person training on electrical and arc flash hazards",
      "B": "A short orientation on cabinet cleaning and the housekeeping rules of the site",
      "C": "An introduction to the PLC programming languages defined in IEC 61131-3",
      "D": "A basic course on spreadsheet use for recording inspection results"
    },
    "answer": "A",
    "explanation": "NFPA 70E requires that workers exposed to electrical hazards be trained to recognize and avoid them, including arc flash protection. Housekeeping or programming courses do not cover this.",
    "id": 855
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A site sets up cross training so that two technicians can service each critical analyzer system. What is the main benefit?",
    "options": {
      "A": "Coverage during absences and less risk that knowledge sits with one person",
      "B": "Allowing the vendor warranty to extend beyond its stated term",
      "C": "Lowering the number of analyzers needed in the process area",
      "D": "Removing the need for written maintenance procedures for the analyzers"
    },
    "answer": "A",
    "explanation": "Cross training spreads critical knowledge and supports coverage. It does not remove procedures or change equipment needs or warranty terms.",
    "id": 856
  },
  {
    "domain": "om_inspection_support_training",
    "question": "What is the first thing a training needs analysis should clarify before course design starts?",
    "options": {
      "A": "The brand of projector and screen to be used in the classroom",
      "B": "The venue and catering arrangements for the first training day",
      "C": "The final exam questions and the passing score for the course",
      "D": "The performance the business needs, and the gap from current performance"
    },
    "answer": "D",
    "explanation": "A needs analysis starts from required performance and the current gap. Exam questions, catering and equipment follow later from that.",
    "id": 857
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A thermography camera inspection should be done under which condition to give meaningful results for electrical connections?",
    "options": {
      "A": "With the equipment at no load so that temperature rises are not distorted by current",
      "B": "With the equipment shut down and cooled so that readings are the same across components",
      "C": "With equipment energized under a representative load and safe access",
      "D": "With the camera set to an emissivity of zero for the surfaces"
    },
    "answer": "C",
    "explanation": "Heating from resistance appears only when current flows, so a representative load is needed. A cold or unloaded circuit hides faults, and an emissivity of zero is not a valid setting.",
    "id": 858
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A site audit finds that three operators completed a safety course but their records show no assessment of understanding. How should the gap be handled?",
    "options": {
      "A": "Assess their understanding now, record it, and fix the procedure so it is recorded",
      "B": "Change the course date on the records to match the assessment from last year",
      "C": "Accept the records because attendance alone satisfies the training requirement",
      "D": "Remove the operators from the shift roster until the next scheduled course"
    },
    "answer": "A",
    "explanation": "The missing verification should be completed and recorded, and the procedure fixed to prevent repeats. Altering dates or accepting attendance alone is poor practice.",
    "id": 859
  },
  {
    "domain": "om_inspection_support_training",
    "question": "A technician finds a panel door interlock switch on a high-voltage drive cabinet taped down during an inspection. What is the correct response?",
    "options": {
      "A": "Report the deviation, restore the interlock and review why it was defeated",
      "B": "Remove the tape and say nothing so the technician who taped it avoids blame",
      "C": "Replace the cabinet door with one that has no interlock switch fitted",
      "D": "Leave it taped because it saves time during routine service of the drive"
    },
    "answer": "A",
    "explanation": "A defeated interlock removes a safeguard, so it is reported, restored and its cause reviewed. Tolerating or hiding it leaves personnel at risk.",
    "id": 860
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A pump skid logged a mean time between failures of 1,200 hours and a mean time to repair of 8 hours over two years. What is its inherent availability?",
    "options": {
      "A": "99.34 percent",
      "B": "99.67 percent",
      "C": "98.67 percent",
      "D": "99.93 percent"
    },
    "answer": "A",
    "explanation": "Inherent availability is MTBF divided by the sum of MTBF and MTTR, so 1,200 divided by 1,208 gives about 99.34 percent. Halving the repair time or dividing by the wrong total gives the other figures.",
    "id": 861
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A packaging line shows availability of 90 percent, performance of 95 percent and quality of 98 percent. What is its overall equipment effectiveness (OEE)?",
    "options": {
      "A": "94.3 percent",
      "B": "83.8 percent",
      "C": "85.5 percent",
      "D": "88.2 percent"
    },
    "answer": "B",
    "explanation": "OEE is the product of the three factors: 0.90 x 0.95 x 0.98 is about 0.838. Averaging the three numbers overstates the result, and multiplying only two of them leaves out a loss category.",
    "id": 862
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "Three units in a serial process chain have availabilities of 0.99, 0.98 and 0.97, and the line stops if any unit stops. What is the line availability?",
    "options": {
      "A": "98.0 percent",
      "B": "94.1 percent",
      "C": "97.0 percent",
      "D": "96.4 percent"
    },
    "answer": "B",
    "explanation": "For a series arrangement the availabilities multiply: 0.99 x 0.98 x 0.97 is about 0.941. The simple average and the weakest single unit both ignore the combined exposure of the chain.",
    "id": 863
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "Two identical redundant controllers each have an availability of 95 percent and either one can run the process alone. What is the availability of the pair, ignoring switchover effects?",
    "options": {
      "A": "95.00 percent",
      "B": "97.50 percent",
      "C": "90.25 percent",
      "D": "99.75 percent"
    },
    "answer": "D",
    "explanation": "A parallel pair fails only when both are down: 1 minus 0.05 x 0.05 gives 0.9975. The figure 90.25 percent is what two units in series would give, and the average hides the benefit of redundancy.",
    "id": 864
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A transmitter family has an MTBF of 20,000 hours and a constant failure rate. What is the probability that one unit survives 2,000 hours of operation?",
    "options": {
      "A": "About 90.5 percent",
      "B": "About 90.0 percent",
      "C": "About 95.1 percent",
      "D": "About 81.9 percent"
    },
    "answer": "A",
    "explanation": "With a constant failure rate, reliability is e raised to the power of minus time divided by MTBF, so e to the minus 0.1 is about 0.905. Using one minus 0.1 gives a rough 90 percent, which is not the exponential result.",
    "id": 865
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A contract requires 99.5 percent annual availability for a historian server that runs 8,760 hours a year. How much downtime does that allow?",
    "options": {
      "A": "4.4 hours",
      "B": "87.6 hours",
      "C": "438.0 hours",
      "D": "43.8 hours"
    },
    "answer": "D",
    "explanation": "Allowed downtime is 0.5 percent of 8,760 hours, which equals 43.8 hours. The other values come from moving the decimal point or using 99 percent.",
    "id": 866
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "One console operator received 180 annunciated alarms during an 8 hour shift. A common guideline for a manageable steady-state load is roughly 6 alarms per hour. How does the shift compare?",
    "options": {
      "A": "About 11 per hour, nearly double the guideline",
      "B": "About 6 per hour, in line with the guideline",
      "C": "About 45 per hour, nearly eight times the guideline",
      "D": "About 22 per hour, nearly four times the guideline"
    },
    "answer": "D",
    "explanation": "180 alarms divided by 8 hours is 22.5 per hour, close to four times 6 per hour. This is a strong signal that the alarm system needs rationalization and a bad actor review.",
    "id": 867
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "In ISA-18.2 terms, which condition defines an alarm flood for one operator?",
    "options": {
      "A": "More than 10 alarms in a 10 minute period",
      "B": "More than 10 alarms in a 60 minute period",
      "C": "More than 6 alarms in a 10 minute period",
      "D": "More than 30 alarms in a single shift"
    },
    "answer": "A",
    "explanation": "ISA-18.2 describes a flood as more than 10 new alarms in 10 minutes for one operator position. The percentage of time spent in flood is then tracked as a KPI.",
    "id": 868
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "An alarm stays active for 3 days because nobody has cleared the underlying condition. Which alarm KPI category does it fall under?",
    "options": {
      "A": "Stale alarm, active longer than a set period such as 24 hours",
      "B": "Chattering alarm, repeating many times within a single minute of operation",
      "C": "Fleeting alarm, clearing before anyone can read or acknowledge it",
      "D": "Nuisance alarm, annunciating repeatedly during routine startup activity"
    },
    "answer": "A",
    "explanation": "Stale alarms remain in the active list for longer than a defined period, commonly 24 hours. They hide new events and often point to ignored or untreatable conditions.",
    "id": 869
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A level alarm triggers and clears four times in one minute because the signal noise crosses the limit. Which fix is the most appropriate first step?",
    "options": {
      "A": "Raise the alarm priority to high",
      "B": "Add a deadband or an on-delay timer to the alarm",
      "C": "Move the alarm limit to the transmitter span end",
      "D": "Disable the alarm during normal production"
    },
    "answer": "B",
    "explanation": "Chattering from noise is usually fixed with a deadband, an on-delay or filtering. Raising priority adds load, and disabling the alarm removes protection without solving the cause.",
    "id": 870
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A smart transmitter still measures correctly but its diagnostics show growing drift and reports a NAMUR NE107 status. Which status best describes a device that works now but needs attention soon?",
    "options": {
      "A": "Failure",
      "B": "Function check",
      "C": "Maintenance required",
      "D": "Out of specification"
    },
    "answer": "C",
    "explanation": "NE107 defines four signals: Failure, Function check, Out of specification and Maintenance required. Maintenance required means the output is still valid but wear or drift will soon need action.",
    "id": 871
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A historian report shows a temperature controller was in manual mode for 40 percent of last month. What is the best interpretation?",
    "options": {
      "A": "The loop is performing well because manual mode gives steadier output",
      "B": "The historian is logging the wrong mode and should be reconfigured",
      "C": "Operators likely distrust the loop, so cause and tuning should be investigated",
      "D": "The controller is protecting the process and needs no review"
    },
    "answer": "C",
    "explanation": "A low service factor, meaning the time a loop spends in its intended auto mode, is a classic sign of a poorly tuned or troublesome loop. Maintenance and control engineers should find out why operators take it off auto.",
    "id": 872
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A flow loop shows a sawtooth controller output while the measured value forms a flattened, square-like wave. Which problem is the most likely?",
    "options": {
      "A": "Excessive transmitter damping",
      "B": "A faulty setpoint ramp",
      "C": "Valve stiction",
      "D": "Too much derivative gain on a noisy signal"
    },
    "answer": "C",
    "explanation": "Stiction produces a stick-slip limit cycle with a triangular output and a square-like process variable. Retuning does not remove it because the valve itself needs maintenance.",
    "id": 873
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A monthly report ranks 200 alarm tags by how often they fire. The top 10 tags generate over half of all alarms. What action does this support?",
    "options": {
      "A": "Spread the effort evenly over the full list of 200 tags",
      "B": "Wait for a full alarm philosophy rewrite before starting changes",
      "C": "Focus improvement effort on those few bad actors first",
      "D": "Lower the priority of the entire alarm system by one level"
    },
    "answer": "C",
    "explanation": "This is a Pareto pattern in which a small set of items causes most of the effect. Fixing the top bad actors gives the fastest reduction in alarm load.",
    "id": 874
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A maintenance team tracks the percentage of preventive work orders completed on schedule and the hours of unplanned downtime. Which statement classifies these two measures correctly?",
    "options": {
      "A": "On-time PM completion is a lagging indicator, and unplanned downtime is a leading indicator",
      "B": "On-time PM completion is a leading indicator, and unplanned downtime is a lagging indicator",
      "C": "Both are leading indicators, since both are tracked and reported on a monthly basis",
      "D": "Both are lagging indicators, since both are recorded after the maintenance work is done"
    },
    "answer": "B",
    "explanation": "On-time PM completion measures effort that should prevent failures, so it leads results. Unplanned downtime reports outcomes after they have happened, so it lags. Calling both measures the same type ignores that difference.",
    "id": 875
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A team piloted a new filter setting on one loop, measured the results, and found a clear improvement. In the PDCA cycle, which step comes next?",
    "options": {
      "A": "Plan, by writing a new hypothesis for the same loop",
      "B": "Do, by repeating the same pilot unchanged",
      "C": "Act, by standardizing the change or adjusting it",
      "D": "Check, by measuring the same pilot a second time"
    },
    "answer": "C",
    "explanation": "PDCA runs Plan, Do, Check, Act. After the Check step shows results, Act decides whether to roll out the change as a standard or refine it.",
    "id": 876
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "In a DMAIC improvement project, which phase focuses on keeping the gain, with control charts and updated procedures?",
    "options": {
      "A": "Define",
      "B": "Analyze",
      "C": "Measure",
      "D": "Control"
    },
    "answer": "D",
    "explanation": "DMAIC stands for Define, Measure, Analyze, Improve and Control. The Control phase puts monitoring and standards in place so the improvement does not decay.",
    "id": 877
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A historian stores a point only when it changes by more than 2 percent of span. Why can this compression setting hurt loop diagnostics?",
    "options": {
      "A": "It slows the controller scan and causes missed samples in the logic program",
      "B": "It changes the process variable value inside the controller before it is logged",
      "C": "Small oscillations below the limit are discarded and cannot be analyzed later",
      "D": "It forces the historian to store each value twice, which fills the disk quickly"
    },
    "answer": "C",
    "explanation": "Wide deadband compression discards small fluctuations that often reveal limit cycles or tuning problems. Diagnostic tags usually need tighter compression or faster raw logging.",
    "id": 878
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A loop oscillates with a 10 second period. Based on sampling theory, what is the slowest logging interval that can still show this oscillation at all?",
    "options": {
      "A": "5 seconds",
      "B": "10 seconds",
      "C": "20 seconds",
      "D": "30 seconds"
    },
    "answer": "A",
    "explanation": "Sampling must run at least twice as fast as the signal frequency, so a 10 second period needs samples every 5 seconds or faster. In practice a faster rate is used so the shape is visible.",
    "id": 879
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "Vibration analysis on a 1,780 rpm pump motor shows a strong peak near 29.7 Hz. Which fault is the most likely cause?",
    "options": {
      "A": "Bearing outer race defect",
      "B": "Gear mesh wear",
      "C": "Electrical supply phase loss",
      "D": "Rotor imbalance"
    },
    "answer": "D",
    "explanation": "1,780 rpm equals about 29.7 Hz, so a dominant peak at running speed (1x) points to imbalance. Misalignment tends to add a strong peak at 2x.",
    "id": 880
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A plant takes oil samples quarterly and schedules a bearing change only when wear metals trend upward. Which maintenance strategy is this?",
    "options": {
      "A": "Preventive maintenance by calendar",
      "B": "Predictive maintenance",
      "C": "Corrective maintenance after failure",
      "D": "Run-to-failure maintenance"
    },
    "answer": "B",
    "explanation": "Predictive maintenance acts on measured condition and trends, not on a fixed interval or on breakdown. Oil analysis is a common condition monitoring technique.",
    "id": 881
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A team repeatedly asks why a motor tripped, then why the overload relay tripped, then why the pump was overloaded, and so on. What method is this?",
    "options": {
      "A": "Failure mode and effects analysis",
      "B": "The 5 whys root cause technique",
      "C": "A Pareto chart",
      "D": "Statistical process control"
    },
    "answer": "B",
    "explanation": "Repeatedly asking why moves from the symptom toward a cause that can be fixed. It is a simple root cause analysis tool used after events.",
    "id": 882
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A project closed six months ago and its lessons learned file has never been used. Which practice would have made the lessons most useful?",
    "options": {
      "A": "Writing the lessons after the project team has been released from the job",
      "B": "Storing the lessons with the project drawings in a single folder",
      "C": "Assigning owners who feed the lessons into standards and templates",
      "D": "Limiting the review to problems that stopped production for a shift"
    },
    "answer": "C",
    "explanation": "Lessons only help when they change future work, so someone must own turning them into updated standards, checklists and templates. Capturing them at each milestone also keeps them fresh.",
    "id": 883
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A plant tracks the number of active safety system bypasses and how long each stays in place. Why is this a useful monitoring metric?",
    "options": {
      "A": "It proves the safety system is more reliable than its design target requires",
      "B": "It measures the speed and loading of the control network backbone links",
      "C": "It replaces the need for periodic proof testing of the safety functions",
      "D": "Many or long bypasses show degraded protection that needs management review"
    },
    "answer": "D",
    "explanation": "Bypasses reduce the risk reduction the safety function provides, so their count and duration should be reviewed and approved. The metric does not replace proof tests.",
    "id": 884
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "Firewall, switch and server logs from the control network are forwarded to one central log system. What must also be in place so events from different devices can be correlated?",
    "options": {
      "A": "Identical subnet masks across the devices that send logs",
      "B": "Matching administrator passwords on the devices that send logs",
      "C": "The same operating system version on the devices that send logs",
      "D": "Time synchronization of all devices, such as NTP"
    },
    "answer": "D",
    "explanation": "Correlating events across devices depends on accurate common timestamps. Without synchronized clocks the sequence of an incident cannot be reconstructed reliably.",
    "id": 885
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "SNMP polling shows the error counter on one switch port rising steadily while other ports stay clean. Which cause deserves checking first?",
    "options": {
      "A": "A damaged patch cable or poor connector on that link",
      "B": "A fault in the historian database server software",
      "C": "An outdated operator display graphic",
      "D": "A low setpoint in a PID controller"
    },
    "answer": "A",
    "explanation": "Rising CRC or frame errors on a single port usually point to a physical layer problem such as a bad cable, connector or duplex mismatch.",
    "id": 886
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "An improvement team wants to prove that a retuning project reduced variability. What is required first?",
    "options": {
      "A": "A new set of alarm priorities",
      "B": "A signed acceptance of the vendor drawings",
      "C": "An increase in historian storage",
      "D": "A baseline measurement taken before the change"
    },
    "answer": "D",
    "explanation": "Improvement is measured against a starting point. Without baseline data collected before the change, any claimed gain cannot be shown.",
    "id": 887
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A site keeps critical spare transmitters in an on-site store instead of ordering them from a distant supplier after a failure. Which part of the repair time shrinks the most?",
    "options": {
      "A": "Time to detect the fault",
      "B": "Time to retest the loop",
      "C": "Time to complete the paperwork",
      "D": "Logistics and waiting time for parts"
    },
    "answer": "D",
    "explanation": "On-site spares cut the delay in obtaining parts, which is often the largest part of repair time. Detection and testing times stay about the same.",
    "id": 888
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A $60,000 advanced control upgrade saves $2,500 per month in energy and yield. What is the simple payback period?",
    "options": {
      "A": "12 months",
      "B": "20 months",
      "C": "30 months",
      "D": "24 months"
    },
    "answer": "D",
    "explanation": "Simple payback is cost divided by periodic savings: 60,000 divided by 2,500 equals 24 months. It ignores the time value of money.",
    "id": 889
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A plant has 200 configured alarms, and the alarm philosophy suggests about 5 percent high, 15 percent medium and 80 percent low priority. About how many high-priority alarms does that imply?",
    "options": {
      "A": "30",
      "B": "10",
      "C": "40",
      "D": "160"
    },
    "answer": "B",
    "explanation": "Five percent of 200 is 10 alarms. Thirty is the medium share and 160 is the low-priority share under the same distribution.",
    "id": 890
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A control chart for monthly unplanned downtime shows one point above the upper control limit set at three standard deviations. What does this most likely indicate?",
    "options": {
      "A": "Normal random variation that can be ignored",
      "B": "A chart error caused by too few data points",
      "C": "A special cause that should be investigated",
      "D": "Proof that the process is in statistical control"
    },
    "answer": "C",
    "explanation": "A point outside three-sigma limits suggests a cause beyond normal variation. The team should look for an event such as a failure, a change or a data problem.",
    "id": 891
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "An operator suggests moving a high-level alarm limit to reduce nuisance alarms during startup. How should the suggestion be handled?",
    "options": {
      "A": "Through management of change, with a review of the hazards affected",
      "B": "By editing the limit directly after the shift supervisor agrees to it",
      "C": "By waiting until the next scheduled turnaround to raise the topic",
      "D": "By asking the vendor to change it remotely without a formal review"
    },
    "answer": "A",
    "explanation": "Alarm limits tied to protection are part of the approved design basis, so any change needs impact review and approval. Quick edits can remove a layer of protection unnoticed.",
    "id": 892
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "After a retuning project, the team compares the integral of absolute error (IAE) before and after. What result would show improved control?",
    "options": {
      "A": "A lower IAE for the same disturbance",
      "B": "A higher IAE for the same disturbance",
      "C": "An IAE that matches the controller gain",
      "D": "An unchanged IAE with the loop in manual"
    },
    "answer": "A",
    "explanation": "IAE sums the size of deviation from setpoint over time, so a smaller value for comparable disturbances means the loop corrects errors faster and with less offset.",
    "id": 893
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A line runs at 80 percent of its ideal cycle speed while producing no defects and no stops. Which OEE factor shows the loss?",
    "options": {
      "A": "Availability",
      "B": "Quality",
      "C": "Utilization of the calendar",
      "D": "Performance"
    },
    "answer": "D",
    "explanation": "Running below the ideal rate is a performance loss. Breakdowns and changeovers reduce availability, and scrap or rework reduces quality.",
    "id": 894
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "During the stable middle part of a device life, failures occur at random with a roughly constant rate. Which curve region and model describe this?",
    "options": {
      "A": "The wear-out region of the bathtub curve, with a rising hazard rate model",
      "B": "The infant mortality region of the curve, with a falling hazard rate model",
      "C": "The useful life region of the bathtub curve, with an exponential model",
      "D": "The burn-in region of the curve, with a Weibull shape factor below one"
    },
    "answer": "C",
    "explanation": "The flat part of the bathtub curve has a constant failure rate, which the exponential model describes. Early failures and wear-out have falling and rising rates.",
    "id": 895
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A pressure transmitter trend in the historian shows an unchanging value with no noise for several hours while the process is clearly moving. What is the most likely issue?",
    "options": {
      "A": "Excellent control with very small disturbances reaching the transmitter",
      "B": "A historian compression error that corrects itself after a restart",
      "C": "A properly configured filter that smooths the incoming process signal",
      "D": "A frozen or failed signal that should be checked in the field"
    },
    "answer": "D",
    "explanation": "Real process signals show some noise. A perfectly flat line during process movement suggests a stuck transmitter, a communication hold-last-value condition or a dead input.",
    "id": 896
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A monthly report lists alarms that operators shelved and for how long. What is the main reason to review this list?",
    "options": {
      "A": "To measure the processor load of the HMI",
      "B": "To find alarms hidden for too long and fix their root causes",
      "C": "To decide which operators need new passwords this year",
      "D": "To reduce the number of historian tags"
    },
    "answer": "B",
    "explanation": "Shelving is a temporary tool. Long-term shelved alarms indicate defects in the alarm design or the equipment, and they hide information from operators.",
    "id": 897
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "Asset management software can read diagnostics from field devices over the fieldbus from the control room. Which benefit does this give maintenance?",
    "options": {
      "A": "Faults can be found and planned without a field visit",
      "B": "The devices no longer need periodic calibration",
      "C": "The control strategy is rewritten for them",
      "D": "The network needs no segmentation"
    },
    "answer": "A",
    "explanation": "Remote device diagnostics shortens troubleshooting and helps schedule work before a failure. Calibration and segmentation requirements still apply.",
    "id": 898
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "HMI screens on a plant network become slow and several controllers lose communication at the same time, while switch CPU use is very high. Which cause fits best?",
    "options": {
      "A": "A burned-out indicator lamp in a panel",
      "B": "A worn flow meter",
      "C": "A low battery in a handheld calibrator",
      "D": "A network loop causing a broadcast storm"
    },
    "answer": "D",
    "explanation": "Simultaneous slowness across devices with high switch load is typical of a broadcast storm caused by a switching loop or a failed spanning tree protocol.",
    "id": 899
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A continuous improvement list holds 40 ideas. Which tool helps choose the first ones to do?",
    "options": {
      "A": "A loop diagram",
      "B": "A cable schedule for the plant",
      "C": "A benefit versus effort matrix",
      "D": "An instrument index of the field devices"
    },
    "answer": "C",
    "explanation": "Plotting each idea by expected benefit and required effort highlights quick wins and drops items with poor return.",
    "id": 900
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A CMMS failure code field is left on the value Other for 60 percent of work orders. What problem does this create?",
    "options": {
      "A": "The work orders cannot be printed",
      "B": "Failure causes cannot be analyzed to find recurring problems",
      "C": "The spare parts store loses its stock count of fast moving items",
      "D": "The preventive schedule is rebuilt each week"
    },
    "answer": "B",
    "explanation": "Meaningful failure codes allow Pareto and reliability analysis. A dominant catch-all value hides the data that improvement work depends on.",
    "id": 901
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A site scheduled 200 preventive maintenance tasks last quarter, and 188 were completed on time. What is the PM compliance?",
    "options": {
      "A": "88 percent",
      "B": "92 percent",
      "C": "94 percent",
      "D": "98 percent"
    },
    "answer": "C",
    "explanation": "PM compliance is completed on-time tasks divided by scheduled tasks: 188 divided by 200 equals 94 percent.",
    "id": 902
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "Five identical pumps ran a combined 40,000 hours in a year and had 8 failures. What is the MTBF for the pump group?",
    "options": {
      "A": "5,000 hours",
      "B": "4,444 hours",
      "C": "8,000 hours",
      "D": "320,000 hours"
    },
    "answer": "A",
    "explanation": "MTBF is total operating time divided by the number of failures: 40,000 divided by 8 equals 5,000 hours.",
    "id": 903
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A service level agreement requires 99.9 percent availability over a 8,760 hour year. How much downtime does that allow?",
    "options": {
      "A": "About 0.9 hours",
      "B": "About 87.6 hours",
      "C": "About 8.8 hours",
      "D": "About 4.4 hours"
    },
    "answer": "C",
    "explanation": "0.1 percent of 8,760 hours is 8.76 hours. Moving the decimal gives the other values.",
    "id": 904
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A shift team reports a near miss in which an interlock stopped a pump just before a spill. Why should this event be recorded and reviewed?",
    "options": {
      "A": "Near misses show weaknesses before they cause harm and feed improvement",
      "B": "Events that cause no injury fall outside the scope of an incident review",
      "C": "Near misses are logged mainly for payroll and shift attendance records",
      "D": "They replace the need for the annual audit of the safety system"
    },
    "answer": "A",
    "explanation": "Near-miss data is a leading indicator. Reviewing it lets a site fix design, procedure or training gaps before a serious event occurs.",
    "id": 905
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A packaging process has a specification of 49 to 51 units, a mean of 50.2 and a standard deviation of 0.3. What is the Cpk?",
    "options": {
      "A": "0.89",
      "B": "1.11",
      "C": "1.33",
      "D": "2.67"
    },
    "answer": "A",
    "explanation": "Cpk is the smaller of (USL minus mean) divided by 3 sigma and (mean minus LSL) divided by 3 sigma: 0.8 divided by 0.9 equals 0.89, while the lower side gives 1.33. Cp alone would be 1.11 and ignores centering.",
    "id": 906
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "Calibration records show a flow transmitter drifts less than 0.1 percent of span between each yearly check for five years. What decision is supported?",
    "options": {
      "A": "Replace the transmitter now because it has drifted in each year",
      "B": "Consider a longer calibration interval if the procedure and risk allow",
      "C": "Shorten the interval to monthly checks so that the drift is caught sooner",
      "D": "Remove it from the asset register because it is no longer needed"
    },
    "answer": "B",
    "explanation": "As-found data that stays well inside tolerance can justify a longer interval, subject to the quality and risk requirements of the site. Changes follow the approved procedure.",
    "id": 907
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A heat exchanger shows a rising approach temperature while the flow stays constant. A calculated heat transfer coefficient trend falls. What is the likely issue?",
    "options": {
      "A": "A faulty historian clock",
      "B": "A worn controller keypad",
      "C": "Fouling that reduces heat transfer",
      "D": "An incorrect HMI color scheme"
    },
    "answer": "C",
    "explanation": "A falling calculated heat transfer coefficient at constant flow is a standard fouling indicator, and it can schedule cleaning before efficiency drops further.",
    "id": 908
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "The same loop data is shown to operators in real time and to executives in a monthly summary. What is the best design approach?",
    "options": {
      "A": "Show the same raw trend display to both audiences",
      "B": "Keep trends away from operators and show them to managers",
      "C": "Limit executives to the operator alarm list for the unit",
      "D": "Show each audience the KPIs and detail its decisions need"
    },
    "answer": "D",
    "explanation": "Operators need immediate, specific information to act. Executives need summarized KPIs that support decisions on cost, risk and capacity.",
    "id": 909
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "Six months after a control improvement went live, the site holds a review of results. What is the main purpose of this post-implementation review?",
    "options": {
      "A": "To restart the project from the beginning with a revised scope and budget",
      "B": "To replace the factory acceptance test that was skipped for the new function",
      "C": "To justify deleting the baseline data that was collected before the change",
      "D": "To confirm benefits were kept and procedures and training were updated"
    },
    "answer": "D",
    "explanation": "A later review checks that the gain lasted, that documentation matches the system and that people are trained, which is part of sustaining improvement.",
    "id": 910
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A failure mode has severity 8, occurrence 4 and detection 5 on 10 point scales. What is its risk priority number in FMEA?",
    "options": {
      "A": "17",
      "B": "160",
      "C": "40",
      "D": "320"
    },
    "answer": "B",
    "explanation": "RPN is severity x occurrence x detection: 8 x 4 x 5 equals 160. Adding the ratings or dropping a factor gives the other values.",
    "id": 911
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A Weibull analysis of a bearing set returns a shape factor of 3.2. What does this indicate about the failures?",
    "options": {
      "A": "Wear-out, with a failure rate that rises with age",
      "B": "Infant mortality with a falling failure rate over time",
      "C": "Purely random failures at a constant rate through life",
      "D": "Noise from the measurement process and not real failures"
    },
    "answer": "A",
    "explanation": "A Weibull shape above one means an increasing hazard rate, typical of wear-out. A shape near one is random and below one is early failure.",
    "id": 912
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "In reliability-centered maintenance, a protective device fails silently and its failure is only seen when it is needed. Which task type best manages it?",
    "options": {
      "A": "Run to failure and replace the device after it fails to act",
      "B": "A periodic functional test to find the hidden failure",
      "C": "Daily visual inspection of the device from the control room",
      "D": "Replacement during each shutdown whether or not it has worn"
    },
    "answer": "B",
    "explanation": "Hidden failures do not show up in operation, so scheduled functional or proof tests are used to reveal them before a demand occurs.",
    "id": 913
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A PID controller output sits at 100 percent for hours while the process value stays below setpoint. Which cause should the team check first?",
    "options": {
      "A": "Excess derivative action in the controller tuning parameters",
      "B": "Equipment capacity too small for a changed process demand",
      "C": "A log interval in the historian that is set too short",
      "D": "A mislabeled tag description on the operator display"
    },
    "answer": "B",
    "explanation": "A saturated output means the final element cannot deliver enough. Capacity, a plugged line or a process change should be reviewed, and anti-windup behavior also needs checking.",
    "id": 914
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "After a serious event a company runs a review that looks at the system and procedure causes without assigning personal blame. What is a benefit of this approach?",
    "options": {
      "A": "It removes the need for corrective actions to be tracked to closure",
      "B": "People report problems openly, so more causes and lessons are found",
      "C": "It restricts the data to what the supervisors choose to share",
      "D": "It shortens investigations by skipping interviews with the staff involved"
    },
    "answer": "B",
    "explanation": "A blame-free review encourages honest reporting, which gives better root cause data. Corrective actions are still tracked and verified.",
    "id": 915
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "An infrared survey shows one terminal in a motor control center hotter than the others by a large margin under similar load. What action fits predictive maintenance?",
    "options": {
      "A": "Wait for the motor to trip on overload before taking action",
      "B": "Plan an outage to inspect and retighten or replace the connection",
      "C": "Raise the overload relay setting so the hot terminal stops tripping",
      "D": "Repeat the survey next year to see whether the hot spot grows"
    },
    "answer": "B",
    "explanation": "A hot connection indicates high resistance that may fail or start a fire. Predictive findings are used to plan a repair before an unplanned failure.",
    "id": 916
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A plant records that after a retuning project the overall alarm count fell 45 percent while all safety-related alarms were kept. Why is the second fact important when judging success?",
    "options": {
      "A": "Safety-related alarms count as nuisance alarms and should be cut",
      "B": "The alarm count has little relation to the operator workload",
      "C": "A lower count is a gain if essential protection is kept",
      "D": "Safety-related alarms are excluded from the alarm review process"
    },
    "answer": "C",
    "explanation": "An alarm reduction that removes needed warnings would shift risk instead of improving the system. Success means lower load with retained protection.",
    "id": 917
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A site needs 99 percent availability and the typical repair of a unit takes 4 hours. What MTBF must the unit reach?",
    "options": {
      "A": "99 hours",
      "B": "396 hours",
      "C": "400 hours",
      "D": "792 hours"
    },
    "answer": "B",
    "explanation": "From availability equals MTBF over MTBF plus MTTR, MTBF equals 0.99 x 4 divided by 0.01, which is 396 hours.",
    "id": 918
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "Three identical units ran 8,000 hours each in a year and had 12 failures in total. What is the MTBF of one unit?",
    "options": {
      "A": "667 hours",
      "B": "2,000 hours",
      "C": "8,000 hours",
      "D": "24,000 hours"
    },
    "answer": "B",
    "explanation": "Total operating time is 24,000 hours, divided by 12 failures gives 2,000 hours. Using the per-unit run time ignores the failure count.",
    "id": 919
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "An annual unplanned downtime of 30 hours costs $8,000 per hour. A $90,000 reliability upgrade cuts it by 25 percent. What is the simple payback period?",
    "options": {
      "A": "1.5 years",
      "B": "0.4 years",
      "C": "1.0 years",
      "D": "3.0 years"
    },
    "answer": "A",
    "explanation": "The saving is 30 x 8,000 x 0.25, which is $60,000 per year. Dividing 90,000 by 60,000 gives 1.5 years.",
    "id": 920
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A redundant controller pair reports a lost redundancy alarm, although the process runs normally. Why should it get a prompt response?",
    "options": {
      "A": "The process has already stopped",
      "B": "The alarm has no effect on availability",
      "C": "A second failure would now cause a full outage",
      "D": "The standby unit now controls two processes"
    },
    "answer": "C",
    "explanation": "The system still works, but the safety net is gone. Repairing the failed half quickly restores the protection that redundancy was bought to provide.",
    "id": 921
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A review of controller diagnostics shows task overruns increasing after several new functions were added. What risk does this show?",
    "options": {
      "A": "The operator display colors are too bright for the room lighting",
      "B": "The network cables are too long",
      "C": "The historian license has expired",
      "D": "The controller may be heading toward overload and unstable scan timing"
    },
    "answer": "D",
    "explanation": "Overruns show the CPU cannot finish tasks inside the set scan time. Capacity should be reviewed before control performance and safety timing suffer.",
    "id": 922
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "After a team has fixed a recurring nuisance alarm, what step keeps the fix from being undone later?",
    "options": {
      "A": "Updating the alarm database and procedures, then rechecking it later",
      "B": "Telling the operators about the change verbally in the shift meeting",
      "C": "Leaving the old setting in the master configuration file for reference",
      "D": "Closing the review process once the alarm count has dropped"
    },
    "answer": "A",
    "explanation": "Improvements last when the documents, configurations and training reflect them. A follow-up check confirms the gain has held.",
    "id": 923
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A corrective and preventive action (CAPA) is closed after the repair is done. What additional step shows it worked?",
    "options": {
      "A": "A request to lower the priority of the issue and close it",
      "B": "A rewrite of the original problem statement",
      "C": "A verification of effectiveness after a period of operation",
      "D": "A transfer of the record to another team"
    },
    "answer": "C",
    "explanation": "Closing the task is not proof of success. Effectiveness checks confirm the problem does not return.",
    "id": 924
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "Monthly review of vendor remote access logs shows a session at 3 a.m. with no matching work request. What is the proper response?",
    "options": {
      "A": "Treat it as normal vendor activity since the account is valid",
      "B": "Investigate it as a security event and confirm it with the vendor",
      "C": "Delete the old logs to keep the central system from filling",
      "D": "Raise the vendor access limit so the session is not blocked again"
    },
    "answer": "B",
    "explanation": "Unplanned remote access can signal misuse or a compromised account. Monitoring only helps if unexpected events are followed up.",
    "id": 925
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A team compares planned and actual maintenance hours and finds corrective work above 60 percent of the total. What does this suggest?",
    "options": {
      "A": "A reactive culture that needs more planned preventive work",
      "B": "A well-balanced maintenance program with a healthy planning share",
      "C": "A lack of production demand that left time for repairs",
      "D": "A need to remove the CMMS because it adds extra work"
    },
    "answer": "A",
    "explanation": "High corrective share means the plant spends most time fixing failures. Shifting effort toward planned work usually lowers cost and downtime.",
    "id": 926
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A dashboard shows OEE of 70 percent with availability of 92 percent and quality of 99 percent. What is the performance factor?",
    "options": {
      "A": "About 76.9 percent",
      "B": "About 64.4 percent",
      "C": "About 81.6 percent",
      "D": "About 85.0 percent"
    },
    "answer": "A",
    "explanation": "Performance equals OEE divided by availability and quality: 0.70 divided by 0.9108 is about 0.769.",
    "id": 927
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A control room reviews MTTR and finds most of the time is spent diagnosing which device failed. Which investment is likely to cut MTTR most?",
    "options": {
      "A": "Longer shift hours",
      "B": "More paper manuals",
      "C": "A larger conference room for the weekly reliability meetings",
      "D": "Better diagnostics and device-level alarm messages"
    },
    "answer": "D",
    "explanation": "If diagnosis dominates the repair time, clearer diagnostic data and alarm text point staff to the fault faster.",
    "id": 928
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "Lessons learned meetings are held after each phase of a project instead of only at final closeout. What is the advantage?",
    "options": {
      "A": "Teams can apply what they learn in later phases while memories are fresh",
      "B": "The overall project cost is cut by about half as a result",
      "C": "Handover documents are no longer needed at the end of the job",
      "D": "The final phase is the one that decides the quality of the work"
    },
    "answer": "A",
    "explanation": "Early capture lets the same project benefit and prevents loss of detail over time.",
    "id": 929
  },
  {
    "domain": "om_monitoring_improvement",
    "question": "A unit was available for 8,000 of the 8,760 hours in a year and was in production for 6,000 hours. What are its availability and its utilization of calendar time?",
    "options": {
      "A": "Availability 68.5 percent, utilization 91.3 percent",
      "B": "Availability 75.0 percent, utilization 91.3 percent",
      "C": "Availability 91.3 percent, utilization 68.5 percent",
      "D": "Availability 75.0 percent, utilization 75.0 percent"
    },
    "answer": "C",
    "explanation": "Availability is 8,000 divided by 8,760, or 91.3 percent, and utilization of calendar time is 6,000 divided by 8,760, or 68.5 percent. Swapping the two ratios is a common slip.",
    "id": 930
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A centrifugal pump has an MTBF of 1,900 hours and an MTTR of 100 hours. What is its inherent availability?",
    "options": {
      "A": "90 percent",
      "B": "98 percent",
      "C": "99 percent",
      "D": "95 percent"
    },
    "answer": "D",
    "explanation": "Inherent availability is MTBF divided by the sum of MTBF and MTTR, so 1,900 divided by 2,000 gives 0.95. Subtracting the repair hours from the failure interval or dividing MTTR by MTBF gives other values that do not follow the formula.",
    "id": 931
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A packaging line runs at 90 percent availability, 95 percent performance and 98 percent quality. What is the OEE?",
    "options": {
      "A": "83.8 percent",
      "B": "94.3 percent",
      "C": "87.4 percent",
      "D": "78.2 percent"
    },
    "answer": "A",
    "explanation": "OEE is the product of the three factors: 0.90 x 0.95 x 0.98 = 0.838. Averaging the three factors gives 94.3 percent, which is a common mistake because the losses compound rather than average out.",
    "id": 932
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A maintenance system schedules a bearing replacement when a vibration trend crosses a defined alert level, even though the bearing is only 4 months old. Which strategy is this?",
    "options": {
      "A": "Preventive maintenance on a fixed calendar interval",
      "B": "Corrective maintenance after a functional failure",
      "C": "Predictive maintenance based on measured condition",
      "D": "Run-to-failure with no monitoring in place"
    },
    "answer": "C",
    "explanation": "Acting on a measured condition trend is predictive (condition-based) maintenance. Preventive work follows a fixed time or usage interval, and corrective work happens after something has already failed.",
    "id": 933
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Which asset is the best candidate for a deliberate run-to-failure strategy?",
    "options": {
      "A": "A single compressor that feeds the entire plant air header and has no spare",
      "B": "A low-cost, non-critical indicator lamp with a spare in the cabinet",
      "C": "A fired heater burner management logic solver with a hardwired trip",
      "D": "A pump with no installed spare and a long lead time"
    },
    "answer": "B",
    "explanation": "Run-to-failure suits items whose failure has little safety, quality or production consequence and which are cheap and easy to replace. The other assets carry high consequence or long recovery times.",
    "id": 934
  },
  {
    "domain": "om_maintenance_moc",
    "question": "In reliability terms, what does MTTR represent?",
    "options": {
      "A": "The average time between two consecutive failures of an item",
      "B": "The time from installation to the first recorded failure",
      "C": "The planned time between scheduled preventive tasks",
      "D": "The average time to diagnose, repair and return an item to service"
    },
    "answer": "D",
    "explanation": "MTTR covers the full restoration time, including diagnosis, parts retrieval, repair and return to service. The time between failures is MTBF, and planned intervals belong to the preventive maintenance schedule.",
    "id": 935
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A historian server is backed up nightly at 02:00. The disk fails at 17:00 the same day and the business requires an RPO of 4 hours. What is the result?",
    "options": {
      "A": "The RPO is met because a full backup exists from earlier that same day",
      "B": "The RPO is not met because up to 15 hours of data can be lost",
      "C": "The RPO is met because the RTO covers the data loss window",
      "D": "The RPO is not met because 4 hours of data would be lost"
    },
    "answer": "B",
    "explanation": "RPO is the maximum tolerable data loss measured in time. Data written between 02:00 and 17:00 is gone, which is 15 hours, far more than the 4 hours allowed. RTO measures restoration time, not data loss.",
    "id": 936
  },
  {
    "domain": "om_maintenance_moc",
    "question": "After a controller server crash, management says the system must be running again within 6 hours. Which metric does this statement define?",
    "options": {
      "A": "Recovery time objective",
      "B": "Recovery point objective",
      "C": "Mean time between failures",
      "D": "Maximum tolerable data age"
    },
    "answer": "A",
    "explanation": "The recovery time objective states how quickly service must be restored. The recovery point objective states how much data loss is acceptable, and MTBF describes failure frequency.",
    "id": 937
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Which choice best describes the 3-2-1 backup guideline for control system configurations?",
    "options": {
      "A": "Three copies on one media type with two stored onsite",
      "B": "Three full backups taken per week with two kept for a month onsite",
      "C": "Three copies on two kinds of media with one copy held offsite",
      "D": "Three engineers approve two restores each year"
    },
    "answer": "C",
    "explanation": "The 3-2-1 guideline keeps three copies of the data, on two different media types, with one copy offsite so a single site event cannot destroy every copy.",
    "id": 938
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A vendor releases a security patch for the operating system of a DCS operator station. Which sequence is the most appropriate?",
    "options": {
      "A": "Confirm vendor qualification, test on a nonproduction system, back up, then deploy in a planned window",
      "B": "Deploy to the live station first, then test the patch if an alarm appears during the following shift",
      "C": "Deploy during production and back up after the patch finishes",
      "D": "Wait for the vendor to enforce the patch through a remote update"
    },
    "answer": "A",
    "explanation": "Control system patches are checked against vendor compatibility lists, tested on a representative system, protected by a fresh backup, and then installed in a planned window with a rollback path.",
    "id": 939
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A team wants to patch a PLC engineering workstation and also refresh its backup image. Which order is correct?",
    "options": {
      "A": "Apply the patch first, then take a backup of the newly patched state",
      "B": "Apply the patch and skip the backup if testing passes",
      "C": "Back up the current image first, then apply the patch",
      "D": "Take the backup after the system has run stably for a week"
    },
    "answer": "C",
    "explanation": "A backup taken before the change gives a known good state to return to if the patch causes trouble. Backing up afterward removes the rollback point.",
    "id": 940
  },
  {
    "domain": "om_maintenance_moc",
    "question": "An engineer restores a controller program from the backup server only to find the file is corrupt. Which practice would have found this earlier?",
    "options": {
      "A": "Increasing the number of backup copies kept at the offsite location",
      "B": "Scheduled test restores of backups to a spare or simulated target",
      "C": "Shortening the backup interval to every hour",
      "D": "Compressing backup files to reduce storage use"
    },
    "answer": "B",
    "explanation": "Only a restore proves a backup is usable. More copies or shorter intervals can simply produce more corrupt files if the process is faulty.",
    "id": 941
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A technician replaces a failed pressure transmitter with a different model that has a wider range and a new output scaling. How should this be handled?",
    "options": {
      "A": "As a like-for-like replacement needing no review",
      "B": "As routine corrective maintenance with a work order note",
      "C": "As an emergency exemption approved after the fact",
      "D": "As a change that goes through management of change"
    },
    "answer": "D",
    "explanation": "A different model with changed range and scaling alters the design basis, so it is not a replacement in kind and needs a formal management of change review, including updates to alarms, scaling and drawings.",
    "id": 942
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Which sequence best reflects the steps of a management of change process?",
    "options": {
      "A": "Implementation, request, approval, technical and hazard review, close-out, then training",
      "B": "Approval, implementation, request, hazard review, documentation update, training, close-out",
      "C": "Request, technical and hazard review, approval, implementation, documentation update and training, close-out",
      "D": "Request, implementation, review, documentation update and training, approval, close-out"
    },
    "answer": "C",
    "explanation": "Changes are requested, reviewed for technical and safety impact, approved, then implemented. Documents and training are updated before the change is released for use, and the record is closed afterward.",
    "id": 943
  },
  {
    "domain": "om_maintenance_moc",
    "question": "An operator requests that a high-level trip be bypassed for 30 days while a sensor is repaired. Which handling is appropriate?",
    "options": {
      "A": "Allow it under normal operating authority with a verbal note",
      "B": "Record it as a permanent change and update the drawings",
      "C": "Reject it on principle since no bypass is permitted by a recognized safety standard in use",
      "D": "Treat it as a temporary change with an end date, risk assessment and compensating measures"
    },
    "answer": "D",
    "explanation": "Temporary bypasses are changes that need approval, a defined expiry, an assessment of the risk and compensating measures such as extra operator checks. Safety standards permit managed bypasses, not uncontrolled ones.",
    "id": 944
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A plant makes an urgent fix at 3 a.m. to prevent a shutdown. What should happen with the change record?",
    "options": {
      "A": "It is documented and reviewed promptly after the emergency is stable",
      "B": "It is skipped because urgent emergency work falls outside the scope of MOC",
      "C": "It is reviewed at the next annual audit of the plant",
      "D": "It is documented if the fix fails to hold"
    },
    "answer": "A",
    "explanation": "Emergency changes can be implemented under an expedited authority, but they still need a retroactive review, documentation and approval soon afterward.",
    "id": 945
  },
  {
    "domain": "om_maintenance_moc",
    "question": "What is the main purpose of a pre-startup review within management of change?",
    "options": {
      "A": "To compare the vendor prices quoted for the new equipment before ordering",
      "B": "To confirm the change is built as designed and records and training are complete before use",
      "C": "To assign blame for a fault found in the earlier design of the system",
      "D": "To decide whether the change needs a hazard analysis before it is approved"
    },
    "answer": "B",
    "explanation": "The pre-startup review is the last check that equipment, procedures, drawings and training match the approved change. The decision on hazard analysis happens earlier in the review step.",
    "id": 946
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A vendor announces end of life for the controller family used in a 15-year-old plant. What is the best first step?",
    "options": {
      "A": "Ignore the notice until the first controller fails",
      "B": "Replace every controller in the plant at once during the next planned run",
      "C": "Cancel the support agreement to cut costs",
      "D": "Run a lifecycle assessment and plan a last-time buy and migration path"
    },
    "answer": "D",
    "explanation": "A lifecycle assessment weighs remaining support life, spares need and migration cost. A last-time buy bridges the gap while a staged migration is planned.",
    "id": 947
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A servo drive has a 20-week lead time and its failure would stop a bottleneck line. Where should the spare be held?",
    "options": {
      "A": "At the vendor with a verbal promise of delivery",
      "B": "At the corporate warehouse in another country",
      "C": "On site in a controlled storage area",
      "D": "Not stocked, since it can be ordered when needed"
    },
    "answer": "C",
    "explanation": "A long lead time combined with high downtime cost justifies on-site stock. Long supply chains would make a repair take months.",
    "id": 948
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A site uses 2 identical I/O cards per month. The supplier lead time is 3 months and the site wants a safety stock of 2 cards. What is the reorder point?",
    "options": {
      "A": "6 cards",
      "B": "8 cards",
      "C": "4 cards",
      "D": "10 cards"
    },
    "answer": "B",
    "explanation": "Reorder point is usage during lead time plus safety stock: 2 x 3 + 2 = 8. Leaving out the safety stock gives 6.",
    "id": 949
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Compared with a perpetual software license, a subscription license for HMI software typically carries which added risk?",
    "options": {
      "A": "Loss of use or support if the renewal is missed",
      "B": "Higher chance of hardware incompatibility on upgrade",
      "C": "Reduced ability to receive vendor patches",
      "D": "A requirement to rewrite the application each year"
    },
    "answer": "A",
    "explanation": "Subscriptions grant rights for a period, so a missed renewal can end legal use or support. A perpetual license continues to run, though updates and support may need a separate maintenance fee.",
    "id": 950
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A service contract promises a 4-hour response time. What does this commit the vendor to?",
    "options": {
      "A": "Complete repair of the fault within 4 hours of the service call",
      "B": "Delivery of spare parts within 4 hours worldwide",
      "C": "Remote monitoring of the plant for 4 hours each day",
      "D": "Contact or arrival within 4 hours of the call, not a completed repair"
    },
    "answer": "D",
    "explanation": "Response time measures how quickly the vendor engages. Resolution time is a separate commitment, and a contract that lists only response time does not promise a fix.",
    "id": 951
  },
  {
    "domain": "om_maintenance_moc",
    "question": "What risk does a source code escrow agreement reduce for a custom batch application?",
    "options": {
      "A": "Hardware failure of the server that is running the application code",
      "B": "The vendor going out of business and leaving the site unable to maintain the code",
      "C": "Operators entering invalid recipe values into the batch system",
      "D": "Cybersecurity attacks from outside the plant on the code server"
    },
    "answer": "B",
    "explanation": "Escrow gives the customer access to the source code if the vendor can no longer support it, which protects long-term maintainability.",
    "id": 952
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Which practice best keeps software licenses and support contracts from lapsing?",
    "options": {
      "A": "Relying on vendor reminder emails sent to a shared team inbox each month",
      "B": "Renewing the contracts every five years on the same day",
      "C": "A register listing each item, its expiry date and renewal lead time",
      "D": "Leaving renewal to whoever notices a warning message"
    },
    "answer": "C",
    "explanation": "A maintained register with owners and lead times turns renewal into a scheduled task. Unowned inboxes and warning messages are easy to miss.",
    "id": 953
  },
  {
    "domain": "om_maintenance_moc",
    "question": "As-found data for a flow transmitter show it was within tolerance at the last six calibrations. What is a reasonable action?",
    "options": {
      "A": "Consider lengthening the calibration interval, with approval and documentation",
      "B": "Shorten the interval to three months as a precaution and review results each year",
      "C": "Remove the transmitter from the calibration schedule for the next cycle",
      "D": "Recalibrate the unit to a new tolerance each year"
    },
    "answer": "A",
    "explanation": "Stable as-found history supports a risk-based extension of the interval, as long as the change is approved and documented. Dropping calibration altogether removes the evidence that justified the extension.",
    "id": 954
  },
  {
    "domain": "om_maintenance_moc",
    "question": "During calibration, a technician records readings before adjusting the instrument and again after. What are these records called?",
    "options": {
      "A": "Baseline and long-term trend data",
      "B": "As-found and as-left data",
      "C": "Setpoint and output data",
      "D": "Raw and filtered data"
    },
    "answer": "B",
    "explanation": "As-found shows how the instrument performed before adjustment and as-left shows its state afterward. Together they show drift and verify the adjustment.",
    "id": 955
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A SIS final element is overdue for its proof test. What is the effect on the safety function?",
    "options": {
      "A": "Its average probability of failure on demand rises above the design value",
      "B": "Its safe failure fraction drops to zero until the next proof test is done",
      "C": "Its architecture changes to a lower redundancy level",
      "D": "Its demand rate falls because the process is unchanged"
    },
    "answer": "A",
    "explanation": "Proof tests reveal dangerous undetected failures. When the test interval is exceeded, undetected failures accumulate, so PFDavg is higher than the design assumed.",
    "id": 956
  },
  {
    "domain": "om_maintenance_moc",
    "question": "What is the primary role of a computerized maintenance management system (CMMS)?",
    "options": {
      "A": "To execute control logic and sequences for the connected process units",
      "B": "To block unauthorized network connections",
      "C": "To store real-time process values every second",
      "D": "To plan, schedule and record maintenance work and asset history"
    },
    "answer": "D",
    "explanation": "A CMMS handles work orders, schedules, spare inventory and history. Control logic, network protection and real-time data belong to other systems.",
    "id": 957
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Which component is best managed by time-based replacement rather than condition monitoring?",
    "options": {
      "A": "A gearbox with oil analysis in place",
      "B": "A motor fitted with vibration sensors",
      "C": "The battery in an uninterruptible power supply",
      "D": "A heat exchanger with fouling data"
    },
    "answer": "C",
    "explanation": "UPS batteries age predictably and fail with little warning, so replacement at a set age is common. The other items offer measurable trends.",
    "id": 958
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A device has a constant failure rate of 0.0004 failures per hour. What is its MTBF?",
    "options": {
      "A": "250 hours",
      "B": "4,000 hours",
      "C": "2,500 hours",
      "D": "25,000 hours"
    },
    "answer": "C",
    "explanation": "For a constant failure rate, MTBF equals the reciprocal of the rate: 1 divided by 0.0004 is 2,500 hours.",
    "id": 959
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Which action most directly reduces MTTR for a failed analyzer sample pump?",
    "options": {
      "A": "Raising the alarm priority of the analyzer and its sample system alarms",
      "B": "Increasing the number of operators on shift",
      "C": "Adding a second preventive task each month",
      "D": "Keeping a pre-tested spare and a written swap procedure at the unit"
    },
    "answer": "D",
    "explanation": "MTTR is reduced by shortening diagnosis, parts access and repair steps. A spare plus a written procedure addresses all three, while alarm priority and staffing do not.",
    "id": 960
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A warm standby disaster recovery site for a SCADA system is best described as which?",
    "options": {
      "A": "An empty room with power and no equipment",
      "B": "A site with installed hardware and software that needs recent data restored before use",
      "C": "A duplicate site running live in parallel with real-time data replication",
      "D": "A storage vault holding offline paper records of the system settings"
    },
    "answer": "B",
    "explanation": "A warm site has equipment ready and configured but needs current data loaded. A cold site is only space and a hot site mirrors operation continuously.",
    "id": 961
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Which item is most often missing from a plant backup plan and causes delays during recovery?",
    "options": {
      "A": "Network switch and firewall configurations and license files",
      "B": "The text of the operator shift log",
      "C": "Printed copies of the process flow diagram kept in the control room",
      "D": "Names of the operators on each crew"
    },
    "answer": "A",
    "explanation": "Recovery needs more than controller programs: network device configurations and license keys are needed for a functioning system and are often left out.",
    "id": 962
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Why is a disk image of an HMI workstation useful in addition to file-level backups?",
    "options": {
      "A": "It cuts the storage space required for backups to a bare minimum",
      "B": "It allows a fast rebuild of the whole machine on new hardware",
      "C": "It prevents the operating system from being patched",
      "D": "It removes the need for license files"
    },
    "answer": "B",
    "explanation": "An image captures the operating system, drivers, software and settings, so a failed workstation can be restored in minutes. Images are usually large, not small.",
    "id": 963
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Which backup design best protects against ransomware that encrypts files on the network?",
    "options": {
      "A": "A second copy placed on a shared drive that is mapped to every server",
      "B": "A daily copy kept on the same server as the data",
      "C": "An immutable or offline copy that the infected systems cannot reach",
      "D": "A longer retention period on the same storage array"
    },
    "answer": "C",
    "explanation": "Ransomware encrypts anything it can write to. Offline or immutable copies stay out of reach, while mapped drives and same-server copies are encrypted too.",
    "id": 964
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A plant cannot patch a legacy operator station because the vendor has not qualified the update. Which compensating control is most appropriate?",
    "options": {
      "A": "Disabling the operator station login screen",
      "B": "Connecting the station to the business network for easier updates",
      "C": "Removing the station from the asset register",
      "D": "Network segmentation with strict firewall rules and application allow-listing"
    },
    "answer": "D",
    "explanation": "When a patch cannot be applied, risk is reduced by isolating the asset, limiting traffic and restricting what software can run. Removing it from records only hides the risk.",
    "id": 965
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A firewall rule on the control network is being opened to allow a new historian connection. How should this change be treated?",
    "options": {
      "A": "As a change under MOC with security review and updated network documentation",
      "B": "As a routine task for the network technician",
      "C": "As a temporary fix with no record",
      "D": "As a change to be approved by the historian vendor on the project"
    },
    "answer": "A",
    "explanation": "Firewall rules change the security posture of the control system, so they fall under management of change, with review, approval and updated diagrams.",
    "id": 966
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A plant has 200 spare part types. Which method best decides which ones to stock on site?",
    "options": {
      "A": "Stock every part that the vendor lists in its catalog, in equal quantity",
      "B": "Rank parts by failure consequence, lead time and failure likelihood",
      "C": "Stock the cheapest parts first to limit capital spending",
      "D": "Stock parts in alphabetical order of part number"
    },
    "answer": "B",
    "explanation": "A criticality analysis weighs consequence, lead time and likelihood, so inventory money goes to parts that protect production and safety.",
    "id": 967
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A vendor discontinues a transmitter, and a different model is offered as a drop-in. The new model has the same range, output and process connection but a different firmware. How should the plant proceed?",
    "options": {
      "A": "Verify the equivalence in a documented review and update records as needed",
      "B": "Install it with no documentation update since it is a drop-in part",
      "C": "Treat it as a major redesign and halt the project",
      "D": "Ask the operators to approve it at shift change"
    },
    "answer": "A",
    "explanation": "Equivalence claims are checked and recorded. A documented review confirms there is no impact on the design basis and updates spare lists and data sheets.",
    "id": 968
  },
  {
    "domain": "om_maintenance_moc",
    "question": "When does a typical warranty period for new control system equipment begin?",
    "options": {
      "A": "On the day the purchase order is signed, as set by the standard terms",
      "B": "On the day the first operator logs in",
      "C": "As defined in the contract, often from acceptance or start-up",
      "D": "On the date the vendor ships the first drawing"
    },
    "answer": "C",
    "explanation": "Warranty terms are contractual and commonly tied to acceptance or start-up, so the project team must read and record the actual start date.",
    "id": 969
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A support agreement lists remote support and on-site support as separate tiers. Which statement describes why a plant may choose remote-only support?",
    "options": {
      "A": "Remote support covers the repair of failed hardware modules as well",
      "B": "Remote support has no security considerations for the control network",
      "C": "Remote support cannot be used with a firewall in place",
      "D": "Remote support lowers cost but limits what can be done for hardware faults"
    },
    "answer": "D",
    "explanation": "Remote support is cheaper and quicker for software questions but cannot replace a failed module. Remote access also needs security controls.",
    "id": 970
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Which activity is required before a technician opens a live instrument enclosure to replace a power supply?",
    "options": {
      "A": "Notifying the vendor and the purchasing office that work will begin",
      "B": "Lockout and tagout of the energy source with verification of zero energy",
      "C": "Updating the calibration sticker on the cabinet door and the log",
      "D": "Reviewing the plant manufacturing schedule for the coming week"
    },
    "answer": "B",
    "explanation": "Hazardous energy must be isolated and verified before work. The other steps are administrative and do not protect the technician.",
    "id": 971
  },
  {
    "domain": "om_maintenance_moc",
    "question": "After a change to a control loop, which documents most directly need updating?",
    "options": {
      "A": "P&IDs, loop diagrams, control narratives and operating procedures",
      "B": "The maintenance budget forecast for the coming year and its approvals",
      "C": "The plant telephone directory and the contact list",
      "D": "The visitors safety induction slides for the site"
    },
    "answer": "A",
    "explanation": "The records that describe how the system is built and operated must match the changed system, or the next person will work from wrong information.",
    "id": 972
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Operators will use a modified batch sequence next week. When should they be trained?",
    "options": {
      "A": "After the first batch has run with the change",
      "B": "At the next annual refresher session",
      "C": "Before the changed sequence is released into service",
      "D": "If a deviation is recorded during the first month of use"
    },
    "answer": "C",
    "explanation": "MOC requires affected personnel to be informed and trained before the change goes live, so they can operate it safely.",
    "id": 973
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A team compares the controller program running online with the master copy in version control and finds a mismatch. What does this most likely indicate?",
    "options": {
      "A": "A normal result of the controller scan cycle",
      "B": "A fault in the hardware of the version control server",
      "C": "A planned update already approved in MOC",
      "D": "An undocumented change that needs investigation"
    },
    "answer": "D",
    "explanation": "Online and master copies should be identical. A difference suggests an unrecorded change, which should be investigated and either approved or reversed.",
    "id": 974
  },
  {
    "domain": "om_maintenance_moc",
    "question": "How often should configuration backups of controllers be taken?",
    "options": {
      "A": "After each approved change and on a regular schedule",
      "B": "Once at commissioning, with the final as-built program",
      "C": "When the vendor asks for a copy of the program",
      "D": "Whenever disk space allows"
    },
    "answer": "A",
    "explanation": "Backup frequency follows the rate of change. Taking one after each approved change plus a periodic backup keeps the copy current.",
    "id": 975
  },
  {
    "domain": "om_maintenance_moc",
    "question": "What activity most directly sets the recovery time objective for a control system?",
    "options": {
      "A": "A review of the cabling color code",
      "B": "A survey of operator job satisfaction across the plant shifts",
      "C": "A business impact analysis of production loss over time",
      "D": "A comparison of vendor brand names"
    },
    "answer": "C",
    "explanation": "The RTO is set by how quickly the business needs the function back, which comes from the cost of lost production and risk during downtime.",
    "id": 976
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Two identical, independent pumps each have an availability of 95 percent. One must run to keep the process going, and the second serves as a parallel standby. What is the system availability?",
    "options": {
      "A": "90.25 percent",
      "B": "97.5 percent",
      "C": "95 percent",
      "D": "99.75 percent"
    },
    "answer": "D",
    "explanation": "With two independent units in parallel, the system is down only when both are down: 1 minus 0.05 x 0.05 equals 0.9975. The product of 0.95 x 0.95 is the series result.",
    "id": 977
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Three components in series have availabilities of 0.99, 0.98 and 0.97. What is the series availability to one decimal place?",
    "options": {
      "A": "97.7 percent",
      "B": "94.1 percent",
      "C": "98.0 percent",
      "D": "90.4 percent"
    },
    "answer": "B",
    "explanation": "Series availability is the product: 0.99 x 0.98 x 0.97 is about 0.941. Averaging the three gives 98 percent, which overstates it.",
    "id": 978
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A unit operated for 8,760 hours in a year. It failed 4 times and had 40 hours of total repair downtime. What is the MTBF?",
    "options": {
      "A": "2,190 hours",
      "B": "2,200 hours",
      "C": "2,180 hours",
      "D": "1,744 hours"
    },
    "answer": "C",
    "explanation": "Uptime is 8,760 minus 40, or 8,720 hours, divided by 4 failures to give 2,180 hours. Using 8,760 directly ignores the time lost to repairs.",
    "id": 979
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Which part of the bathtub curve is reduced by burn-in testing of new modules before shipment?",
    "options": {
      "A": "Early-life failures",
      "B": "Random failures in useful life",
      "C": "Wear-out failures",
      "D": "Failures due to operator error"
    },
    "answer": "A",
    "explanation": "Burn-in exposes weak units early so that they fail at the factory instead of in service. It has little effect on random or wear-out failures.",
    "id": 980
  },
  {
    "domain": "om_maintenance_moc",
    "question": "What does reliability-centered maintenance primarily ask for each asset?",
    "options": {
      "A": "Its purchase price and the depreciation schedule used for accounting",
      "B": "Its position on the plant floor plan",
      "C": "Its vendor name and country of origin",
      "D": "Its functions, how it can fail and what the consequences are"
    },
    "answer": "D",
    "explanation": "RCM selects maintenance tasks based on functions, failure modes and consequences, so effort goes to preventing the failures that matter.",
    "id": 981
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Stored spare batteries for a safety controller sit on a shelf for 4 years. What is the risk?",
    "options": {
      "A": "The batteries become stronger with age",
      "B": "Capacity may have degraded beyond the shelf-life limit",
      "C": "The batteries keep full capacity because they are not in service",
      "D": "The batteries lose their label"
    },
    "answer": "B",
    "explanation": "Batteries have a shelf life, so spares need date control and periodic checking. Old stock may not hold the program memory when installed.",
    "id": 982
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A spare controller module is installed after a failure, and the process does not restart. The firmware is two versions older than the rest of the system. What practice would have avoided this?",
    "options": {
      "A": "Keeping spares at the same firmware level as the installed base",
      "B": "Storing spares in a separate building",
      "C": "Buying spares from a different vendor",
      "D": "Labeling spares with the date of purchase and the supplier contact"
    },
    "answer": "A",
    "explanation": "Firmware mismatches can block communication or operation, so spares are kept compatible and their versions tracked.",
    "id": 983
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Which item should a service contract for a DCS usually define?",
    "options": {
      "A": "The color of the cabinets",
      "B": "The number of operators on each shift and their break schedule",
      "C": "Coverage hours, response times, escalation steps and parts availability",
      "D": "The weather conditions on site"
    },
    "answer": "C",
    "explanation": "Service contracts set what is covered, when, how fast and how issues escalate. The other items are not part of the commercial terms.",
    "id": 984
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A vendor engineer needs remote access to a controller network for troubleshooting. Which arrangement is appropriate?",
    "options": {
      "A": "A permanent open port with a shared password",
      "B": "A direct VPN into the controller VLAN with no logging of the session",
      "C": "A USB drive left plugged into the engineering station",
      "D": "Time-limited access through a monitored jump host with multifactor authentication"
    },
    "answer": "D",
    "explanation": "Remote access is granted for a defined time through a controlled entry point, with strong authentication and logging, so activity can be reviewed.",
    "id": 985
  },
  {
    "domain": "om_maintenance_moc",
    "question": "What should happen before a retired control system server is removed from site?",
    "options": {
      "A": "The server is sold to a reseller with its stored data left intact",
      "B": "Sensitive data is wiped, records are updated and licenses are released",
      "C": "The server is left powered on in a spare room",
      "D": "The server is added to the spare parts list"
    },
    "answer": "B",
    "explanation": "Decommissioning includes data sanitization, updating the asset register and releasing or transferring licenses.",
    "id": 986
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A change is classified as temporary. What additional element does it need that a permanent change may not?",
    "options": {
      "A": "A new set of vendor warranties covering the temporary item",
      "B": "A reduction in the operating pressure of the unit",
      "C": "A defined end date and an owner who ensures it is removed",
      "D": "A second signature from a manager on every work order issued"
    },
    "answer": "C",
    "explanation": "Temporary changes must expire or be converted. An end date and owner prevent them from drifting into permanent, undocumented conditions.",
    "id": 987
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Who should take part in the approval of an MOC that changes a safety interlock setpoint?",
    "options": {
      "A": "The purchasing department and the equipment vendor sales representative",
      "B": "The vendor sales representative",
      "C": "Whichever operator is available on shift",
      "D": "Process, operations, safety and control engineering representatives"
    },
    "answer": "D",
    "explanation": "The approval group needs the competence to judge the technical, safety and operating impact, so several disciplines are involved.",
    "id": 988
  },
  {
    "domain": "om_maintenance_moc",
    "question": "What best defines a replacement in kind?",
    "options": {
      "A": "A replacement with a newer model that offers extra features and a wider operating range",
      "B": "A replacement with the same design, function and specifications as the original",
      "C": "A replacement made at a higher price than the original",
      "D": "A replacement that uses a different vendor and range"
    },
    "answer": "B",
    "explanation": "Replacement in kind matches the original design, so the design basis is unchanged and a full MOC is generally not triggered.",
    "id": 989
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A logic solver in a safety instrumented system is to receive a firmware upgrade. Which handling is appropriate?",
    "options": {
      "A": "An MOC with safety review, then validation and functional testing as required by the safety manual",
      "B": "A routine maintenance task carried out by the on-shift technician after hours on the same day",
      "C": "An upgrade performed without testing if the vendor says it is minor",
      "D": "A change signed off by the operator at the console during the shift"
    },
    "answer": "A",
    "explanation": "Changes to SIS components affect the safety integrity of a function, so they need review, validation and functional testing before return to service.",
    "id": 990
  },
  {
    "domain": "om_maintenance_moc",
    "question": "What is the final step in closing out a management of change request?",
    "options": {
      "A": "Confirm all actions, documentation and communication are complete and close the record",
      "B": "Delete the original request from the system once the work is tested",
      "C": "Begin the next change on the same equipment at the plant without review",
      "D": "Archive the record before training is finished for the operators"
    },
    "answer": "A",
    "explanation": "Close-out verifies that actions are done and records are updated, so the file reflects the actual state of the plant.",
    "id": 991
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A maintenance team finds that 70 percent of its work hours go to unplanned breakdown jobs. What does this suggest?",
    "options": {
      "A": "An efficient team with a healthy backlog of planned work orders in the queue",
      "B": "A control system that needs more alarms",
      "C": "A shortage of parking spaces for contractors",
      "D": "Insufficient preventive and predictive work, so reactive work crowds out planned work"
    },
    "answer": "D",
    "explanation": "A high share of reactive work indicates equipment is failing before it is serviced. Mature programs target a much higher proportion of planned work.",
    "id": 992
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A critical spare costs 6,000 dollars. Its absence could cause 8 hours of downtime at 2,500 dollars an hour. Is stocking it justified?",
    "options": {
      "A": "No, because the spare costs more than one hour of downtime on the line",
      "B": "No, because downtime losses cannot be compared with part costs",
      "C": "Yes, because the avoided loss of 20,000 dollars exceeds the cost",
      "D": "Yes, because spares carry no holding cost once they are purchased"
    },
    "answer": "C",
    "explanation": "Avoided loss is 8 x 2,500 = 20,000 dollars versus a 6,000 dollar cost, so stocking is justified when a failure is reasonably likely. Holding costs are small by comparison.",
    "id": 993
  },
  {
    "domain": "om_maintenance_moc",
    "question": "What drives how long backups of process data must be retained?",
    "options": {
      "A": "The brand and version of the backup software used at the site",
      "B": "Regulatory requirements, contractual terms and recovery needs",
      "C": "The color of the storage media",
      "D": "The number of operators on shift"
    },
    "answer": "B",
    "explanation": "Retention is set by what law, contracts and the business need to recover or prove, rather than by the tool used.",
    "id": 994
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Which maintenance metric compares actual planned maintenance completed with what was scheduled?",
    "options": {
      "A": "Mean time to repair",
      "B": "Overall equipment effectiveness",
      "C": "Inventory turnover",
      "D": "Schedule compliance"
    },
    "answer": "D",
    "explanation": "Schedule compliance measures how much of the planned work was done in the planned period. MTTR and OEE address different questions.",
    "id": 995
  },
  {
    "domain": "om_maintenance_moc",
    "question": "An alarm rationalization project is done every five years. Which practice supports continued alarm performance between reviews?",
    "options": {
      "A": "Disabling alarms that annoy the operators",
      "B": "Monitoring alarm KPIs and managing alarm changes through MOC",
      "C": "Raising the alarm limits by 10 percent each year to cut counts",
      "D": "Removing the alarm summary display from the console screens"
    },
    "answer": "B",
    "explanation": "Ongoing KPI monitoring plus controlled changes keeps the alarm system within its design, while ad hoc disabling erodes safety.",
    "id": 996
  },
  {
    "domain": "om_maintenance_moc",
    "question": "Which condition monitoring technique is best suited to detect early bearing wear on a rotating pump?",
    "options": {
      "A": "Insulation resistance test",
      "B": "Cable continuity check",
      "C": "Vibration analysis",
      "D": "Panel temperature logging"
    },
    "answer": "C",
    "explanation": "Vibration signatures change as bearings wear, which provides weeks of warning. The other tests address electrical or enclosure conditions.",
    "id": 997
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A plant stores the only backup of a PLC program in the same cabinet as the PLC. What is the main weakness?",
    "options": {
      "A": "A fire or flood in the cabinet could destroy both copies",
      "B": "The backup program would run slower than the original program",
      "C": "The backup would be too large to restore",
      "D": "The backup would require a vendor license"
    },
    "answer": "A",
    "explanation": "Copies in the same location share the same risks. At least one copy should be offsite or in a separate protected location.",
    "id": 998
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A maintenance planner schedules a pump replacement and a nearby valve inspection in the same shutdown window. What is the benefit?",
    "options": {
      "A": "Greater wear on the pump",
      "B": "Shared downtime and fewer separate outages",
      "C": "Elimination of the need for a work permit during the outage",
      "D": "A lower mean time between failures"
    },
    "answer": "B",
    "explanation": "Combining jobs inside one planned outage reduces lost production and coordination effort. Permits and safety steps still apply.",
    "id": 999
  },
  {
    "domain": "om_maintenance_moc",
    "question": "A plant keeps a hot spare of a critical controller and a team wants to confirm it will take over. Which test best proves this?",
    "options": {
      "A": "A scheduled controlled failover test with the process in a safe state",
      "B": "A visual check of the spare status lamp each week",
      "C": "A review of the vendor brochure for its redundancy claims and ratings list",
      "D": "A comparison of serial numbers on the two modules"
    },
    "answer": "A",
    "explanation": "Only an actual switchover shows that the standby has current data and takes control without upsetting the process. Lamps and brochures do not prove it.",
    "id": 1000
  }
];
