export type Step = {
  title: string;
  body: string;
  image: string;
  caption: string;
};

export type CaseStudy = {
  id: string;
  title: string;
  category: string;
  description: string;
  problem: string;
  result: string;
  cover: string;
  steps: Step[];
  stack: string[];
  live: string;
  source: string;
  video?: string;
};

export const studies: CaseStudy[] = [
  {
    id: "wsi-portal",
    title: "WSI Online Portal",
    category: "School operations",
    description: "Teachers take attendance, log lessons and prepare exams in one place. Administrators can review monthly attendance without collecting a PDF from every class.",
    problem: "Teachers kept separate attendance logs, grade sheets and lesson notes. At month-end they had to export reports and upload each PDF to Google Drive.",
    result: "I built a portal for teachers, students and administrators. A single roll call now feeds both student attendance histories and school reports.",
    cover: "attendance",
    steps: [
      {
        title: "Take attendance and log the lesson",
        body: "A teacher picks the session date and marks each student present, late, excused or absent. On a full day, one click marks everyone present. Teachers can then adjust exceptions, record late minutes and save the lesson topic, pages and vocabulary with the register.",
        image: "attendance",
        caption: "The roster is filtered for privacy. The session summary stays visible while the teacher records the lesson.",
      },
      {
        title: "Turn daily entries into monthly reports",
        body: "Teachers can compare classes, check attendance exceptions and print or export a combined report. Administrators get a central monthly view. Students can see their own attendance rate, sessions and late minutes.",
        image: "monthly",
        caption: "One class selector covers an individual classroom or all assigned classes. CSV and print options use the selected month.",
      },
      {
        title: "Clean a Word exam with AI",
        body: "I built a parser that turns a Word draft into editable question cards. Teachers can run AI Clean to tidy the draft, review the sections and decide whether to use Auto-Key. They can prepare a Google Form or turn an existing form into a printable document.",
        image: "ai-final",
        caption: "In this Grade 8 math example, AI Clean preserved 24 questions, 40 points and six sections. The editor flagged 20 items without keys for a separate review.",
      },
      {
        title: "Plan lessons and review student work",
        body: "Teachers paste a weekly plan from a spreadsheet, mark days without class and export multiple weeks to Excel. For written work, a split view places the submission next to a rubric and comments. Assessment scores feed the weighted trimester gradebook.",
        image: "planner",
        caption: "The IB weekly planner accepts tables from Sheets, Excel and Docs. A blank plan is shown here.",
      },
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Firebase Auth", "Firestore", "Cloudflare Workers", "R2", "ExcelJS", "Gemini"],
    source: "https://github.com/GabbyDev0402/wcs-attendancetracker",
    live: "https://wcsattendancetracker.netlify.app/",
  },
  {
    id: "wsi-library",
    title: "WSI Learning Resource Center",
    category: "Library management",
    description: "Librarians catalog books by ISBN and scan barcodes for loans and returns. Students can find books, explore research collections and save citations to Zotero.",
    problem: "Staff typed book details by hand and tracked loans on paper. A title could appear in the catalog even when the last copy was out on loan.",
    result: "I connected cataloging, circulation and the public catalog. Each physical copy has its own barcode and availability status, so a return puts that copy back into circulation.",
    cover: "isbn",
    steps: [
      {
        title: "Catalog a title once",
        body: "A librarian scans an ISBN and checks the title, author, publisher and cover before saving. The system assigns each physical copy an accession number and generates printable barcode labels. Bulk import flags duplicate entries for review.",
        image: "isbn",
        caption: "Looking up the example ISBN filled in the details for Clean Code. The librarian can correct the metadata before adding copies.",
      },
      {
        title: "Check out and return books",
        body: "Staff scan the borrower’s card and the book barcode. The system sets a seven-day loan for students or 14 days for faculty. A return clears the loan and restores availability. Overdue and lost copies remain visible to staff.",
        image: "circulation",
        caption: "Checkout and return share a single desk. Staff can also enter IDs manually if a scanner is unavailable.",
      },
      {
        title: "Find a book or research source",
        body: "Students filter the catalog by IB core area or subject group, browse school e-books or search Open Library, DOAJ and Project Gutenberg. Librarians can import batches of Google Drive links for the digital collection.",
        image: "research",
        caption: "The research hub groups 16 gateways by purpose so students can choose between e-books, journals and citation tools.",
      },
      {
        title: "Save a citation without retyping it",
        body: "Students can copy an APA, MLA or Chicago reference from the book record, download an RIS file or use the Zotero browser connector. The citation tool works with both physical titles and digital books.",
        image: "citation",
        caption: "The book record and formatted citation appear together so students can check the source before copying.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Server Actions", "Tailwind CSS", "Supabase PostgreSQL", "Google Books", "Google Drive", "Zotero"],
    source: "https://github.com/supportwashingtonschool/wsi-library-management-system",
    live: "https://wsi-library.netlify.app/",
    video: "https://www.loom.com/share/8d5efef0219943cc87b21d5aa036bae8",
  },
  {
    id: "wsi-ib-cas",
    title: "IB CAS Digital Portfolio",
    category: "Student portfolios",
    description: "Students propose activities and document their progress. Coordinators review submissions and collect supervisor sign-offs without tracking down paper forms.",
    problem: "Evidence for Creativity, Activity and Service was spread across binders, spreadsheets and email threads. Coordinators had to check each source to see what was missing.",
    result: "I built a shared record for each experience, from the student’s proposal through supervisor verification and a read-only portfolio review.",
    cover: "cas-review",
    steps: [
      {title:"Propose an experience", body:"Students describe an activity, select one or more CAS strands and add supervisor details before sending the proposal for review.", image:"cas-propose",caption:"A single proposal captures the activity and the strands it supports."},
      {title:"Review proposals and reflections", body:"Coordinators see pending proposals in one queue. Once approved, students add reflections and evidence to the same experience record.", image:"cas-queue", caption:"The approval queue separates new proposals from those already reviewed."},
      {title:"Collect verification and review progress",body:"External supervisors can verify participation through a dedicated link without creating an account. Coordinators can track progress across strands and open a read-only portfolio for review.", image:"cas-review", caption:"The coordinator dashboard summarizes participation and outstanding approvals."},
    ],
    stack:["Next.js","React","TypeScript","Tailwind CSS","Supabase PostgreSQL","Server Actions"],
    live:"https://wsi-cas-portal.vercel.app/",
    source:"https://github.com/GabbyDev0402/washington-school-ib-cas-portal",
  },
];
