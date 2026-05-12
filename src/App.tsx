import { useMemo, useState } from "react";
import {
  FaChartLine,
  FaClipboardCheck,
  FaFolderOpen,
  FaGraduationCap,
} from "react-icons/fa";

type ContentStatus = "Approved" | "In Review" | "Needs Update" | "Draft" | "Archived";

type ContentAsset = {
  id: number;
  title: string;
  type: string;
  owner: string;
  audience: string;
  status: ContentStatus;
  lastUpdated: string;
  usageCount: number;
};

type TrainingItem = {
  id: number;
  repName: string;
  course: string;
  status: "Completed" | "In Progress" | "Not Started" | "Overdue";
  dueDate: string;
  progress: number;
};

type Opportunity = {
  id: number;
  client: string;
  industry: string;
  stage: string;
  recommendedContent: string[];
};

const contentAssets: ContentAsset[] = [
  {
    id: 1,
    title: "Healthcare Buyer Guide",
    type: "Buyer Guide",
    owner: "Marketing",
    audience: "Healthcare Prospects",
    status: "Approved",
    lastUpdated: "May 2, 2026",
    usageCount: 148,
  },
  {
    id: 2,
    title: "ROI One-Pager",
    type: "Sales Sheet",
    owner: "Enablement",
    audience: "Decision Makers",
    status: "Approved",
    lastUpdated: "April 25, 2026",
    usageCount: 231,
  },
  {
    id: 3,
    title: "Implementation Timeline Deck",
    type: "Presentation",
    owner: "Operations",
    audience: "New Clients",
    status: "In Review",
    lastUpdated: "May 7, 2026",
    usageCount: 74,
  },
  {
    id: 4,
    title: "Legacy Product FAQ",
    type: "FAQ",
    owner: "Product Marketing",
    audience: "Sales Team",
    status: "Needs Update",
    lastUpdated: "February 14, 2026",
    usageCount: 36,
  },
  {
    id: 5,
    title: "Competitive Battlecard",
    type: "Battlecard",
    owner: "Sales Enablement",
    audience: "Account Executives",
    status: "Draft",
    lastUpdated: "May 9, 2026",
    usageCount: 18,
  },
  {
    id: 6,
    title: "Old Pricing Overview",
    type: "Pricing Resource",
    owner: "Revenue Operations",
    audience: "Internal Sales",
    status: "Archived",
    lastUpdated: "January 19, 2026",
    usageCount: 11,
  },
];

const trainingItems: TrainingItem[] = [
  {
    id: 1,
    repName: "Alex Morgan",
    course: "New Product Messaging",
    status: "Completed",
    dueDate: "May 5, 2026",
    progress: 100,
  },
  {
    id: 2,
    repName: "Jamie Lee",
    course: "Healthcare Buyer Journey",
    status: "In Progress",
    dueDate: "May 14, 2026",
    progress: 65,
  },
  {
    id: 3,
    repName: "Taylor Smith",
    course: "Compliance Content Review",
    status: "Overdue",
    dueDate: "May 8, 2026",
    progress: 40,
  },
  {
    id: 4,
    repName: "Morgan Blake",
    course: "Digital Sales Room Basics",
    status: "Not Started",
    dueDate: "May 20, 2026",
    progress: 0,
  },
];

const opportunities: Opportunity[] = [
  {
    id: 1,
    client: "Acme Health",
    industry: "Healthcare",
    stage: "Proposal",
    recommendedContent: [
      "Healthcare Buyer Guide",
      "ROI One-Pager",
      "Implementation Timeline Deck",
    ],
  },
  {
    id: 2,
    client: "Northstar Financial",
    industry: "Financial Services",
    stage: "Discovery",
    recommendedContent: [
      "ROI One-Pager",
      "Competitive Battlecard",
      "Compliance Content Review",
    ],
  },
];

const workflowSteps = [
  {
    title: "Content Submitted",
    description: "Marketing or operations submits a new resource for review.",
    status: "Complete",
  },
  {
    title: "Enablement Review",
    description: "Enablement checks messaging, audience fit, and seller usability.",
    status: "In Progress",
  },
  {
    title: "Compliance Approval",
    description: "Required reviewers confirm the asset is accurate and approved.",
    status: "Pending",
  },
  {
    title: "Published to Sales",
    description: "Approved content becomes available for customer-facing teams.",
    status: "Pending",
  },
];

function getStatusClass(status: string) {
  switch (status) {
    case "Approved":
    case "Completed":
    case "Complete":
      return "approved";
    case "In Review":
    case "In Progress":
    case "Pending":
      return "review";
    case "Needs Update":
    case "Overdue":
      return "update";
    case "Draft":
    case "Not Started":
      return "draft";
    case "Archived":
      return "archived";
    default:
      return "draft";
  }
}

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredAssets = useMemo(() => {
    return contentAssets.filter((asset) => {
      const matchesSearch =
        asset.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.owner.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || asset.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchTerm, statusFilter]);

  const approvedAssets = contentAssets.filter(
    (asset) => asset.status === "Approved"
  ).length;

  const assetsNeedingUpdate = contentAssets.filter(
    (asset) => asset.status === "Needs Update"
  ).length;

  const pendingReviews = contentAssets.filter(
    (asset) => asset.status === "In Review" || asset.status === "Draft"
  ).length;

  const completedTraining = trainingItems.filter(
    (item) => item.status === "Completed"
  ).length;

  const trainingCompletionRate = Math.round(
    (completedTraining / trainingItems.length) * 100
  );

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="eyebrow">Sales Enablement Operations</div>
          <h1>EnablementOps Content Dashboard</h1>
          <p>
            A Seismic-inspired operations dashboard for managing approved sales
            content, review workflows, training readiness, and content
            performance visibility across go-to-market teams.
          </p>
        </div>
      </header>

      <main className="main">
        <section className="stats-grid">
          <div className="stat-card">
            <FaFolderOpen className="stat-icon" />
            <h3>{approvedAssets}</h3>
            <p>Approved Assets</p>
          </div>

          <div className="stat-card">
            <FaClipboardCheck className="stat-icon" />
            <h3>{pendingReviews}</h3>
            <p>Pending Reviews</p>
          </div>

          <div className="stat-card">
            <FaChartLine className="stat-icon" />
            <h3>{assetsNeedingUpdate}</h3>
            <p>Assets Need Update</p>
          </div>

          <div className="stat-card">
            <FaGraduationCap className="stat-icon" />
            <h3>{trainingCompletionRate}%</h3>
            <p>Training Completion</p>
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2>Content Library</h2>
              <p>
                Track approved resources, content owners, target audiences,
                usage, and outdated materials.
              </p>
            </div>

            <div className="controls">
              <input
                className="search"
                type="text"
                placeholder="Search content..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />

              <select
                className="filter"
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Approved">Approved</option>
                <option value="In Review">In Review</option>
                <option value="Needs Update">Needs Update</option>
                <option value="Draft">Draft</option>
                <option value="Archived">Archived</option>
              </select>
            </div>
          </div>

          <div className="content-grid">
            {filteredAssets.map((asset) => (
              <article className="content-card" key={asset.id}>
                <h3>{asset.title}</h3>
                <p className="meta">Type: {asset.type}</p>
                <p className="meta">Owner: {asset.owner}</p>
                <p className="meta">Audience: {asset.audience}</p>
                <p className="meta">Last Updated: {asset.lastUpdated}</p>
                <p className="meta">Usage Count: {asset.usageCount}</p>

                <div className="badges">
                  <span className={`badge ${getStatusClass(asset.status)}`}>
                    {asset.status}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2>Approval Workflow</h2>
              <p>
                Simulates how content moves from submission to enablement
                review, compliance approval, and sales publication.
              </p>
            </div>
          </div>

          <div className="workflow-list">
            {workflowSteps.map((step, index) => (
              <div className="workflow-item" key={step.title}>
                <div className="workflow-number">{index + 1}</div>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <span className={`badge ${getStatusClass(step.status)}`}>
                  {step.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2>Seller Training Readiness</h2>
              <p>
                Track enablement course completion, due dates, and readiness
                progress for customer-facing teams.
              </p>
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Sales Rep</th>
                  <th>Assigned Training</th>
                  <th>Status</th>
                  <th>Due Date</th>
                  <th>Progress</th>
                </tr>
              </thead>
              <tbody>
                {trainingItems.map((item) => (
                  <tr key={item.id}>
                    <td>{item.repName}</td>
                    <td>{item.course}</td>
                    <td>
                      <span className={`badge ${getStatusClass(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td>{item.dueDate}</td>
                    <td>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="section">
          <div className="section-header">
            <div>
              <h2>CRM-Style Content Recommendations</h2>
              <p>
                Simulates how an enablement platform could recommend relevant
                content based on buyer industry and opportunity stage.
              </p>
            </div>
          </div>

          <div className="recommendation-grid">
            {opportunities.map((opportunity) => (
              <article className="recommendation-card" key={opportunity.id}>
                <h3>{opportunity.client}</h3>
                <p className="meta">Industry: {opportunity.industry}</p>
                <p className="meta">Opportunity Stage: {opportunity.stage}</p>

                <ul>
                  {opportunity.recommendedContent.map((content) => (
                    <li key={content}>{content}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        Built to demonstrate sales enablement operations, content governance,
        training readiness, workflow tracking, and dashboard reporting.
      </footer>
    </div>
  );
}

export default App;