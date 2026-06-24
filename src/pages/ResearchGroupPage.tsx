import {
  Activity,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronRight,
  ClipboardList,
  FlaskConical,
  FolderKanban,
  Mail,
  Search,
  ShieldCheck,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { MetadataBadge } from "../components/MetadataBadge";
import { useToast } from "../components/Toast";
import { TrustBadge } from "../components/TrustBadge";
import { useResearchData } from "../context/ResearchDataContext";
import { useResearchGroup } from "../context/ResearchGroupContext";
import { experiments } from "../data/experiments";
import type { ResearchGroupRole } from "../types";

const emptyEnrollment = {
  name: "",
  email: "",
  title: "",
  team: "Formulation R&D",
  role: "Researcher" as ResearchGroupRole,
  specialties: "",
  projectIds: [] as string[],
};

export function ResearchGroupPage() {
  const { group, currentUser, members, projects, enrollMember } = useResearchGroup();
  const { researchFiles } = useResearchData();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"members" | "projects">("members");
  const [query, setQuery] = useState("");
  const [selectedMemberId, setSelectedMemberId] = useState(currentUser.id);
  const [showEnrollment, setShowEnrollment] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [enrollment, setEnrollment] = useState(emptyEnrollment);

  const selectedMember =
    members.find((member) => member.id === selectedMemberId) ?? currentUser;

  const filteredMembers = useMemo(
    () =>
      members.filter((member) =>
        [
          member.name,
          member.email,
          member.role,
          member.team,
          member.title,
          ...member.specialties,
        ]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [members, query],
  );

  const filteredProjects = useMemo(
    () =>
      projects.filter((project) =>
        [project.code, project.name, project.description, project.status]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [projects, query],
  );

  const toggleProject = (projectId: string) => {
    setEnrollment((current) => ({
      ...current,
      projectIds: current.projectIds.includes(projectId)
        ? current.projectIds.filter((id) => id !== projectId)
        : [...current.projectIds, projectId],
    }));
  };

  const submitEnrollment = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    if (
      !enrollment.name.trim() ||
      !enrollment.email.trim() ||
      !enrollment.title.trim() ||
      !enrollment.projectIds.length
    ) {
      return;
    }

    const member = enrollMember({
      name: enrollment.name.trim(),
      email: enrollment.email.trim(),
      title: enrollment.title.trim(),
      team: enrollment.team,
      role: enrollment.role,
      specialties: enrollment.specialties
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      projectIds: enrollment.projectIds,
    });
    setSelectedMemberId(member.id);
    setEnrollment(emptyEnrollment);
    setSubmitted(false);
    setShowEnrollment(false);
    setActiveTab("members");
    showToast(`${member.name} enrolled in ${group.name}.`);
  };

  const groupExperimentIds = new Set(projects.flatMap((project) => project.experimentIds));
  const groupFileCount = researchFiles.filter((file) =>
    groupExperimentIds.has(file.linkedExperimentId),
  ).length;

  return (
    <div className="group-page">
      <section className="group-hero">
        <div className="group-hero__mark">
          <Users size={28} />
        </div>
        <div className="group-hero__content">
          <span className="eyebrow eyebrow--light">Your research group</span>
          <h1>{group.name}</h1>
          <p>{group.description}</p>
          <div className="chip-row">
            {group.focus.map((focus) => (
              <MetadataBadge key={focus}>{focus}</MetadataBadge>
            ))}
          </div>
        </div>
        <div className="group-hero__actions">
          <span className="group-membership-badge">
            <ShieldCheck size={16} />
            Enrolled as {currentUser.role}
          </span>
          <button className="btn btn-primary" onClick={() => setShowEnrollment(true)}>
            <UserPlus size={16} /> Enroll team member
          </button>
        </div>
      </section>

      <section className="group-metrics">
        <div>
          <span><Users size={18} /></span>
          <strong>{members.length}</strong>
          <small>Enrolled members</small>
        </div>
        <div>
          <span><FolderKanban size={18} /></span>
          <strong>{projects.length}</strong>
          <small>Shared projects</small>
        </div>
        <div>
          <span><FlaskConical size={18} /></span>
          <strong>{groupExperimentIds.size}</strong>
          <small>Linked experiments</small>
        </div>
        <div>
          <span><ClipboardList size={18} /></span>
          <strong>{groupFileCount}</strong>
          <small>Research files</small>
        </div>
      </section>

      <div className="group-toolbar">
        <div className="group-tabs">
          <button
            className={activeTab === "members" ? "active" : ""}
            onClick={() => setActiveTab("members")}
          >
            <Users size={16} /> Team members <span>{members.length}</span>
          </button>
          <button
            className={activeTab === "projects" ? "active" : ""}
            onClick={() => setActiveTab("projects")}
          >
            <FolderKanban size={16} /> Shared projects <span>{projects.length}</span>
          </button>
        </div>
        <label className="group-search">
          <Search size={16} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${activeTab}…`}
          />
        </label>
      </div>

      {activeTab === "members" ? (
        <div className="member-layout">
          <section className="member-grid">
            {filteredMembers.map((member) => (
              <button
                className={`member-card ${member.id === selectedMember.id ? "member-card--selected" : ""}`}
                key={member.id}
                onClick={() => setSelectedMemberId(member.id)}
              >
                <div className="member-card__top">
                  <span className={`member-avatar member-avatar--${member.status.toLowerCase()}`}>
                    {member.initials}
                    <i />
                  </span>
                  <div>
                    <h3>
                      {member.name}
                      {member.isCurrentUser && <small>You</small>}
                    </h3>
                    <p>{member.title}</p>
                  </div>
                  <ChevronRight size={16} />
                </div>
                <div className="member-card__meta">
                  <span>{member.team}</span>
                  <span>{member.role}</span>
                </div>
                <div className="member-card__projects">
                  {member.projectIds.slice(0, 2).map((projectId) => {
                    const project = projects.find((item) => item.id === projectId);
                    return project ? <span key={projectId}>{project.code} {project.name}</span> : null;
                  })}
                  {member.projectIds.length > 2 && <span>+{member.projectIds.length - 2}</span>}
                </div>
              </button>
            ))}
          </section>

          <aside className="member-inspector">
            <div className="member-inspector__header">
              <span className={`member-avatar member-avatar--large member-avatar--${selectedMember.status.toLowerCase()}`}>
                {selectedMember.initials}
                <i />
              </span>
              <div>
                <span className="eyebrow">Member profile</span>
                <h2>{selectedMember.name}</h2>
                <p>{selectedMember.title}</p>
              </div>
            </div>
            <div className="member-inspector__details">
              <div><Mail size={15} /><span>{selectedMember.email}</span></div>
              <div><Users size={15} /><span>{selectedMember.team}</span></div>
              <div><ShieldCheck size={15} /><span>{selectedMember.role}</span></div>
              <div><CalendarDays size={15} /><span>Joined {selectedMember.joinedAt}</span></div>
            </div>
            <div className="member-inspector__section">
              <span>Specialties</span>
              <div className="chip-row">
                {selectedMember.specialties.length ? (
                  selectedMember.specialties.map((specialty) => (
                    <MetadataBadge key={specialty} tone="blue">{specialty}</MetadataBadge>
                  ))
                ) : (
                  <small>No specialties added yet.</small>
                )}
              </div>
            </div>
            <div className="member-inspector__section">
              <span>Shared projects</span>
              {projects
                .filter((project) => selectedMember.projectIds.includes(project.id))
                .map((project) => (
                  <button
                    className="member-project-link"
                    key={project.id}
                    onClick={() => {
                      setQuery(project.name);
                      setActiveTab("projects");
                    }}
                  >
                    <FolderKanban size={15} />
                    <div>
                      <strong>{project.code} · {project.name}</strong>
                      <small>{project.experimentIds.length} experiments</small>
                    </div>
                    <ArrowRight size={14} />
                  </button>
                ))}
            </div>
          </aside>
        </div>
      ) : (
        <section className="shared-project-grid">
          {filteredProjects.map((project) => {
            const projectMembers = members.filter((member) => project.memberIds.includes(member.id));
            const projectExperiments = experiments.filter((experiment) =>
              project.experimentIds.includes(experiment.id),
            );
            const projectFiles = researchFiles.filter((file) =>
              project.experimentIds.includes(file.linkedExperimentId),
            );
            const lead = members.find((member) => member.id === project.leadMemberId);
            return (
              <article className="shared-project-card" key={project.id}>
                <div className="shared-project-card__header">
                  <div>
                    <span className="project-code">{project.code}</span>
                    <TrustBadge status={project.status === "Active" ? "In progress" : project.status} />
                  </div>
                  <span className="project-updated">
                    <Activity size={13} /> Updated {project.updatedAt}
                  </span>
                </div>
                <h2>{project.name}</h2>
                <p>{project.description}</p>
                <div className="project-owner">
                  <span className="member-avatar member-avatar--small">{lead?.initials ?? "—"}</span>
                  <div>
                    <small>Project lead</small>
                    <strong>{lead?.name ?? "Unassigned"}</strong>
                  </div>
                </div>
                <div className="project-stat-row">
                  <div><strong>{projectMembers.length}</strong><span>Members</span></div>
                  <div><strong>{projectExperiments.length}</strong><span>Experiments</span></div>
                  <div><strong>{projectFiles.length}</strong><span>Files</span></div>
                </div>
                <div className="project-team-row">
                  <div className="avatar-stack">
                    {projectMembers.slice(0, 5).map((member) => (
                      <span key={member.id} title={member.name}>{member.initials}</span>
                    ))}
                  </div>
                  <span>{projectMembers.map((member) => member.team).filter((value, index, array) => array.indexOf(value) === index).length} teams</span>
                </div>
                <div className="project-milestone">
                  <CalendarDays size={15} />
                  <div>
                    <small>Next milestone</small>
                    <strong>{project.nextMilestone}</strong>
                  </div>
                </div>
                <div className="project-experiments">
                  <span>Shared experiments</span>
                  {projectExperiments.slice(0, 3).map((experiment) => (
                    <button key={experiment.id} onClick={() => navigate(`/experiment/${experiment.id}`)}>
                      <FlaskConical size={14} />
                      <div>
                        <strong>{experiment.title}</strong>
                        <small>{experiment.id} · {experiment.status}</small>
                      </div>
                      <ChevronRight size={14} />
                    </button>
                  ))}
                </div>
              </article>
            );
          })}
        </section>
      )}

      {showEnrollment && (
        <div className="modal-backdrop" role="presentation">
          <form className="enrollment-modal" onSubmit={submitEnrollment}>
            <div className="enrollment-modal__header">
              <div>
                <span className="eyebrow">Research group access</span>
                <h2>Enroll a team member</h2>
                <p>Enrolled members can inspect the group’s shared projects and experiments.</p>
              </div>
              <button type="button" className="icon-button" onClick={() => setShowEnrollment(false)}>
                <X size={19} />
              </button>
            </div>
            <div className="enrollment-form">
              <label>
                <span>Full name *</span>
                <input
                  value={enrollment.name}
                  onChange={(event) => setEnrollment({ ...enrollment, name: event.target.value })}
                  placeholder="e.g. Clara Jensen"
                />
                {submitted && !enrollment.name.trim() && <small>Name is required.</small>}
              </label>
              <label>
                <span>Email *</span>
                <input
                  type="email"
                  value={enrollment.email}
                  onChange={(event) => setEnrollment({ ...enrollment, email: event.target.value })}
                  placeholder="name@research.example"
                />
                {submitted && !enrollment.email.trim() && <small>Email is required.</small>}
              </label>
              <label>
                <span>Job title *</span>
                <input
                  value={enrollment.title}
                  onChange={(event) => setEnrollment({ ...enrollment, title: event.target.value })}
                  placeholder="Research Scientist"
                />
                {submitted && !enrollment.title.trim() && <small>Job title is required.</small>}
              </label>
              <label>
                <span>Team</span>
                <select
                  value={enrollment.team}
                  onChange={(event) => setEnrollment({ ...enrollment, team: event.target.value })}
                >
                  {["Formulation R&D", "Analytical R&D", "Process Development", "Quality Analytics"].map(
                    (team) => <option key={team}>{team}</option>,
                  )}
                </select>
              </label>
              <label>
                <span>Group role</span>
                <select
                  value={enrollment.role}
                  onChange={(event) =>
                    setEnrollment({ ...enrollment, role: event.target.value as ResearchGroupRole })
                  }
                >
                  {["Researcher", "Analyst", "Project coordinator", "Group lead"].map((role) => (
                    <option key={role}>{role}</option>
                  ))}
                </select>
              </label>
              <label>
                <span>Specialties</span>
                <input
                  value={enrollment.specialties}
                  onChange={(event) =>
                    setEnrollment({ ...enrollment, specialties: event.target.value })
                  }
                  placeholder="ELISA, microscopy, data review"
                />
              </label>
            </div>
            <fieldset className="project-enrollment-options">
              <legend>Shared project access *</legend>
              <p>Select the projects this member will collaborate on.</p>
              <div>
                {projects.map((project) => {
                  const checked = enrollment.projectIds.includes(project.id);
                  return (
                    <button
                      type="button"
                      className={checked ? "selected" : ""}
                      key={project.id}
                      onClick={() => toggleProject(project.id)}
                    >
                      <span className="project-checkbox">{checked && <Check size={13} />}</span>
                      <div>
                        <strong>{project.code} · {project.name}</strong>
                        <small>{project.experimentIds.length} shared experiments</small>
                      </div>
                    </button>
                  );
                })}
              </div>
              {submitted && !enrollment.projectIds.length && (
                <small className="enrollment-error">Select at least one project.</small>
              )}
            </fieldset>
            <div className="enrollment-modal__footer">
              <button type="button" className="btn btn-secondary" onClick={() => setShowEnrollment(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" type="submit">
                <UserPlus size={16} /> Enroll member
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
