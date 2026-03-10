import React from "react";
import { Link } from "react-router-dom";

/*
  Dashboard.jsx
  - Replaced modal-trigger buttons with <Link> navigation to routes:
    /add-batch, /add-admission, /view-batches, /view-admissions
  - Sidebar navigation also uses Link to route to pages
  - Removed modal markup entirely
  - Requires react-router-dom (BrowserRouter + Routes) in your app
  - Layout and styling remain Bootstrap-only
*/

function Dashboard() {
  return (
    <div className="container-fluid p-0">
      <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom fixed-top py-2 shadow-sm">
        <div className="container-fluid">
          <button
            className="btn btn-outline-primary d-md-none me-2"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasSidebar"
            aria-controls="offcanvasSidebar"
            title="Open menu"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <Link to="/" className="navbar-brand text-primary fw-bold me-3">
            ClassTrack
          </Link>

          <div className="d-none d-md-flex input-group w-50">
            <input
              className="form-control"
              type="search"
              placeholder="Search students, batches..."
              aria-label="Search"
            />
            <button className="btn btn-primary" type="button">
              Search
            </button>
          </div>

          <div className="d-flex align-items-center ms-auto gap-2">
            <Link
              to="/add-batch"
              className="btn btn-outline-primary btn-sm d-none d-sm-inline"
            >
              + Create Batch
            </Link>

            <Link to="/add-admission" className="btn btn-success btn-sm">
              + Add Admission
            </Link>

            <div className="dropdown">
              <button
                className="btn btn-outline-secondary btn-sm dropdown-toggle"
                type="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Admin
              </button>
              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <a className="dropdown-item" href="#">
                    Profile
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="#">
                    Settings
                  </a>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <a className="dropdown-item text-danger" href="#">
                    Sign out
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Navbar collapse for very small screens: search under menu */}
          <button
            className="navbar-toggler d-md-none ms-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mobileSearch"
            aria-controls="mobileSearch"
            aria-expanded="false"
            aria-label="Toggle search"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse" id="mobileSearch">
            <div className="input-group mt-2 d-md-none">
              <input
                className="form-control"
                type="search"
                placeholder="Search students, batches..."
                aria-label="Search"
              />
              <button className="btn btn-primary" type="button">
                Search
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Offcanvas Sidebar for small screens */}
      <div
        className="offcanvas offcanvas-start"
        tabIndex={-1}
        id="offcanvasSidebar"
        aria-labelledby="offcanvasSidebarLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="offcanvasSidebarLabel">
            Menu
          </h5>
          <button
            type="button"
            className="btn-close text-reset"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
        <div className="offcanvas-body p-0">
          <div className="list-group list-group-flush">
            <Link to="/" className="list-group-item list-group-item-action active">
              Dashboard
            </Link>
            <Link to="/view-batches" className="list-group-item list-group-item-action">
              Batch List
            </Link>
            <Link to="/admissions-this-year" className="list-group-item list-group-item-action">
              Admissions This Year
            </Link>
            <Link to="/view-admissions" className="list-group-item list-group-item-action">
              All Admissions
            </Link>
          </div>

          <div className="p-3 border-top">
            <div className="small text-muted mb-2">Quick Actions</div>
            <div className="d-grid gap-2">
              <Link to="/add-batch" className="btn btn-primary btn-sm">
                Create Batch
              </Link>
              <Link to="/add-admission" className="btn btn-success btn-sm">
                Add Admission
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="row g-0">
        {/* Sidebar for md+ */}
        <aside
          className="col-md-3 col-lg-2 d-none d-md-block bg-light vh-100 border-end position-sticky top-0"
          style={{ paddingTop: "74px" }}
        >
          <div className="px-3">
            <div className="small text-muted mb-2">Navigation</div>
            <div className="list-group list-group-flush mb-3">
              <Link to="/" className="list-group-item list-group-item-action active py-2">
                Dashboard
              </Link>
              <Link to="/view-batches" className="list-group-item list-group-item-action py-2">
                Batch List
              </Link>
              <Link to="/admissions-this-year" className="list-group-item list-group-item-action py-2">
                Admissions This Year
              </Link>
              <Link to="/view-admissions" className="list-group-item list-group-item-action py-2">
                All Admissions
              </Link>
            </div>

            <div className="small text-muted">Quick Actions</div>
            <div className="d-grid gap-2 mt-2">
              <Link to="/add-batch" className="btn btn-primary btn-sm">
                Create Batch
              </Link>
              <Link to="/add-admission" className="btn btn-success btn-sm">
                Add Admission
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="col-12 col-md-9 col-lg-10 px-4" style={{ paddingTop: "74px" }}>
          <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-start mb-4">
              <div>
                <h1 className="h4 mb-1">Admin Dashboard</h1>
                <div className="text-muted small">Overview of recent activity & statistics</div>
              </div>

              <div className="d-flex gap-2">
                <Link
                  to="/add-batch"
                  className="btn btn-outline-primary btn-sm d-none d-md-inline"
                >
                  Create
                </Link>
                <Link
                  to="/add-admission"
                  className="btn btn-outline-success btn-sm d-none d-md-inline"
                >
                  Add
                </Link>
              </div>
            </div>

            {/* Recent Actions */}
            <div className="card mb-4 shadow-sm rounded">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h5 className="card-title mb-0">Recent Actions</h5>
                </div>

                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex justify-content-between align-items-center">
                    <div>Batch 2022-23 created</div>
                    <span className="badge bg-primary rounded-pill">new</span>
                  </li>
                  <li className="list-group-item d-flex justify-content-between align-items-center">
                    <div>Student John Doe admitted to 2021-22</div>
                    <span className="text-muted small">1 day ago</span>
                  </li>
                  <li className="list-group-item d-flex justify-content-between align-items-center">
                    <div>Batch 2021-22 edited</div>
                    <span className="text-muted small">2 days ago</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Statistics */}
            <div className="row gy-3 mb-4">
              <div className="col-sm-6 col-md-4">
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="text-muted mb-1">Total Batches</h6>
                        <h3 className="mb-0">07</h3>
                      </div>
                      <span className="badge bg-primary align-self-start">Stable</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-sm-6 col-md-4">
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="text-muted mb-1">Admissions This Year</h6>
                        <h3 className="mb-0">32</h3>
                      </div>
                      <span className="badge bg-success align-self-start">+8%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-sm-12 col-md-4">
                <div className="card shadow-sm h-100">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="text-muted mb-1">Recent Admissions</h6>
                        <h3 className="mb-0">5</h3>
                      </div>
                      <span className="badge bg-info text-dark align-self-start">Trending</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* All Batches */}
            <div className="card mb-4 shadow-sm rounded">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="mb-0">All Batches</h5>
                  <small className="text-muted">Manage your batches</small>
                </div>

                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Batch Name</th>
                        <th>Academic Year</th>
                        <th>Total Admissions</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Batch A</td>
                        <td>2021-22</td>
                        <td>
                          <span className="badge bg-secondary">12</span>
                        </td>
                        <td className="text-end">
                          <div className="btn-group" role="group">
                            <Link to="/view-batches" className="btn btn-sm btn-outline-info">View</Link>
                            <Link to="/add-batch" className="btn btn-sm btn-outline-secondary">Edit</Link>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>Batch B</td>
                        <td>2022-23</td>
                        <td>
                          <span className="badge bg-secondary">20</span>
                        </td>
                        <td className="text-end">
                          <div className="btn-group" role="group">
                            <Link to="/view-batches" className="btn btn-sm btn-outline-info">View</Link>
                            <Link to="/add-batch" className="btn btn-sm btn-outline-secondary">Edit</Link>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Recent Admissions */}
            <div className="card mb-5 shadow-sm rounded">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="mb-0">Recent Admissions</h5>
                  <small className="text-muted">Latest entries</small>
                </div>

                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>Student Name</th>
                        <th>Batch</th>
                        <th>Admission Date</th>
                        <th className="text-end">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>John Doe</td>
                        <td>2021-22</td>
                        <td>02-03-2026</td>
                        <td className="text-end">
                          <Link to="/view-admissions" className="btn btn-sm btn-primary">View</Link>
                        </td>
                      </tr>
                      <tr>
                        <td>Jane Smith</td>
                        <td>2022-23</td>
                        <td>01-03-2026</td>
                        <td className="text-end">
                          <Link to="/view-admissions" className="btn btn-sm btn-primary">View</Link>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;