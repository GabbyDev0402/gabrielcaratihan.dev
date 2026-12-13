const workflowExamples: Record<string, { title: string; steps: string[] }> = {
  attendance: {
    title: "Attendance and lesson log",
    steps: ["Choose a class session", "Mark present, late, excused or absent", "Save the register and lesson notes"],
  },
  monthly: {
    title: "Monthly attendance report",
    steps: ["Select the month and classes", "Review late arrivals and absences", "Print a report or export to CSV"],
  },
  "ai-final": {
    title: "AI Clean in the Exam Converter",
    steps: ["Import a Word draft", "Run AI Clean", "Review 24 questions, 40 points and 6 sections"],
  },
  planner: {
    title: "Weekly lesson planning",
    steps: ["Paste the weekly plan", "Adjust sessions and mark days without class", "Export to Excel or submit for review"],
  },
  isbn: {
    title: "ISBN cataloging",
    steps: ["Scan an ISBN", "Review the book metadata", "Print a barcode for each physical copy"],
  },
  circulation: {
    title: "Loans and returns",
    steps: ["Scan the library card and book", "Set the due date using the borrower type", "Return the book and restore availability"],
  },
  research: {
    title: "Research discovery",
    steps: ["Filter by IB subject or core area", "Search the catalog and open collections", "Open the source"],
  },
  citation: {
    title: "Citation export",
    steps: ["Open a book record", "Select APA, MLA or Chicago", "Copy the reference or export to Zotero"],
  },
  "cas-propose": {
    title: "Experience proposal",
    steps: ["Describe the activity", "Select the CAS strands", "Send the proposal for review"],
  },
  "cas-queue": {
    title: "Coordinator review",
    steps: ["Open a pending proposal", "Review the activity and supervisor details", "Approve or request changes"],
  },
  "cas-review": {
    title: "Portfolio progress",
    steps: ["Collect reflections and evidence", "Get supervisor verification", "Review progress across CAS strands"],
  },
};

export default function WorkflowPreview({ id }: { id: string }) {
  const example = workflowExamples[id];

  return (
    <div className="workflow-preview">
      <p className="workflow-label">Workflow illustration</p>
      <p className="workflow-title">{example.title}</p>
      <ol>
        {example.steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
    </div>
  );
}
