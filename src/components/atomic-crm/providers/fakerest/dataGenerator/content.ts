import { random } from "faker/locale/en_US";

// Realistic English B2B sales text used by the demo data generator.

const pick = (items: string[]) => random.arrayElement(items);

const noteTexts = [
  "Call with procurement, they want pricing for 50 seats by Friday.",
  "Intro call went well. Their team is replacing a spreadsheet-based process and wants a demo next week.",
  "Sent the revised proposal with the annual discount. Waiting on legal to review the contract terms.",
  "Champion confirmed budget is approved for this quarter, but the CFO still needs to sign off.",
  "They are comparing us with two other vendors. Main concerns are onboarding time and reporting.",
  "Demo with the operations team. Strong interest in the pipeline view and the task reminders.",
  "Contact asked for a security questionnaire and our SOC 2 report before moving forward.",
  "Follow-up: they need SSO and a sandbox environment for the pilot. Checking with product.",
  "Met at the industry conference. Interested in a pilot for their EMEA team in Q3.",
  "Left a voicemail and sent a short recap email. Will try again on Thursday morning.",
  "Renewal is due in 60 days. Usage is up 30% since January, good moment to discuss an upgrade.",
  "Decision maker is on leave until the 15th. Pushed the closing date by two weeks.",
  "They asked for a reference customer in the logistics sector. I will connect them with our account in Chicago.",
  "Pricing objection on the enterprise tier. Offered a 12-month commitment for 10% off.",
  "Kickoff scheduled for Monday. Sending the implementation plan and the onboarding checklist today.",
];

const dealNoteTexts = [
  "Proposal sent for 50 seats with annual billing. Awaiting feedback from procurement.",
  "Legal asked for changes to the data processing clause. Forwarded to our contracts team.",
  "Stakeholder alignment call done. The VP of Sales is on board, IT still has questions on integrations.",
  "Competitor offered a lower price. Emphasized our support SLA and faster onboarding.",
  "Verbal commitment received. Contract goes out for signature this week.",
  "Budget freeze announced on their side. Deal moved back to next quarter.",
  "Pilot results look good: the team logged 120 accounts in the first two weeks.",
  "Requested a custom report for the pipeline review. Shared a mock-up for their approval.",
];

const taskTexts = [
  "Send pricing for 50 seats",
  "Follow up on the proposal",
  "Schedule a product demo",
  "Share the security questionnaire",
  "Prepare the contract for signature",
  "Check in after onboarding kickoff",
  "Send meeting recap and next steps",
  "Confirm the decision date with procurement",
  "Introduce the customer success manager",
  "Send case study for the logistics industry",
  "Call to discuss renewal terms",
  "Update the deal amount after the revised quote",
  "Book a trial walkthrough for their team",
  "Send thank-you note after the demo",
  "Request a reference call with a current customer",
];

const dealNames = [
  "Annual subscription renewal",
  "50-seat team license",
  "Enterprise platform rollout",
  "Pilot program for EMEA team",
  "Sales analytics add-on",
  "Multi-year support agreement",
  "Onboarding and training package",
  "Department-wide expansion",
  "Reporting module upgrade",
  "Partner channel starter pack",
  "Customer portal integration",
  "Premium support upgrade",
];

const dealDescriptions = [
  "Replacing a spreadsheet-based process with a shared pipeline. Decision expected after the pilot review.",
  "Expansion of an existing contract to two additional departments, including training sessions.",
  "New customer evaluating us against two competitors. Key criteria are onboarding time and reporting.",
  "Renewal with an upsell to the enterprise tier. Usage has grown steadily over the past year.",
  "Pilot for one regional team with the option to roll out company-wide if success metrics are met.",
];

const companyDescriptions = [
  "Regional logistics provider with 12 warehouses and a growing e-commerce client base.",
  "Mid-sized software consultancy helping retailers modernize their online stores.",
  "Family-owned manufacturer of industrial components, expanding into international markets.",
  "Healthcare services group managing outpatient clinics across three states.",
  "Fast-growing fintech offering payment tools for small businesses.",
  "Marketing agency serving consumer brands, with a strong focus on performance campaigns.",
  "Renewable energy installer working with commercial and municipal customers.",
  "Online education company providing certification courses for finance professionals.",
];

const contactBackgrounds = [
  "Prefers email over phone. Usually replies within a day.",
  "Key decision maker for software purchases. Reports to the COO.",
  "Met at a trade show. Interested in reporting and forecasting features.",
  "Technical evaluator. Needs details on integrations and security.",
  "Long-time customer champion. Happy to act as a reference.",
  "Recently promoted, now owns the vendor selection process.",
];

export const randomNote = () => pick(noteTexts);
export const randomDealNote = () => pick(dealNoteTexts);
export const randomTaskText = () => pick(taskTexts);
export const randomDealName = () => pick(dealNames);
export const randomDealDescription = () => pick(dealDescriptions);
export const randomCompanyDescription = () => pick(companyDescriptions);
export const randomContactBackground = () => pick(contactBackgrounds);
