'use client';

/**
 * TopBar component - Simple header with title
 */
export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="page-header">
        <h1 className="page-title">Daily Tasks</h1>
        <p className="page-subtitle">Manage your caseworker tasks</p>
      </div>
    </div>
  );
}
