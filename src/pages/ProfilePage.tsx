import { useResearchGroup } from "../context/ResearchGroupContext";

export function ProfilePage() {
  const { currentUser } = useResearchGroup();

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar--large">{currentUser.initials}</div>
        <div>
          <h1>{currentUser.name}</h1>
          <p className="muted">{currentUser.role} — {currentUser.title}</p>
        </div>
      </div>

      <section className="profile-card">
        <h2>Details</h2>
        <dl>
          <dt>Email</dt>
          <dd>{currentUser.email}</dd>
          <dt>Team</dt>
          <dd>{currentUser.team}</dd>
          <dt>Status</dt>
          <dd>{currentUser.status}</dd>
          <dt>Joined</dt>
          <dd>{currentUser.joinedAt}</dd>
        </dl>
      </section>

      <section className="profile-card">
        <h2>Specialties</h2>
        <ul>
          {currentUser.specialties.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <section className="profile-card">
        <h2>Mock actions</h2>
        <button className="btn">Edit profile (mock)</button>
        <button className="btn btn--ghost">Sign out (mock)</button>
      </section>
    </div>
  );
}
