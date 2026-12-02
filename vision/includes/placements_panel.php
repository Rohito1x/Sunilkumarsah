<?php
/**
 * Student Placement & Progress Dashboard Panel (PHP + Bootstrap 5 + Chart.js)
 * Expected variables from vision/dashboard.php:
 *   $dbPlacements (array), $_SESSION['csrf_token']
 */
$placementUniversities = getPlacementUniversities();
$placementCounselors = getPlacementCounselors();
$placementIntakes = getPlacementIntakes();
$placementCountries = getPlacementCountries();
$placementStatuses = getPlacementStatuses();
?>
<style>
    /* Scoped SaaS Placement Dashboard Styles */
    #placements-panel {
        --vp-bg: #f8fafc;
        --vp-surface: #ffffff;
        --vp-surface-alt: #f1f5f9;
        --vp-border: #e2e8f0;
        --vp-text: #0f172a;
        --vp-muted: #64748b;
        --vp-indigo: #4f46e5;
        --vp-emerald: #10b981;
        --vp-amber: #f59e0b;
        --vp-rose: #ef4444;
        background: var(--vp-bg);
        color: var(--vp-text);
        border-radius: 16px;
        padding: 20px;
        transition: background-color 0.25s ease, color 0.25s ease;
    }

    #placements-panel.vp-dark {
        --vp-bg: #0b1120;
        --vp-surface: #0f172a;
        --vp-surface-alt: #1e293b;
        --vp-border: #1e293b;
        --vp-text: #f8fafc;
        --vp-muted: #94a3b8;
    }

    #placements-panel .vp-card {
        background-color: var(--vp-surface);
        border: 1px solid var(--vp-border);
        border-radius: 16px;
        box-shadow: 0 1px 3px rgba(15, 23, 42, 0.04);
        transition: transform 0.18s ease, box-shadow 0.18s ease, border-color 0.18s ease;
    }

    #placements-panel .vp-kpi-card {
        cursor: pointer;
    }

    #placements-panel .vp-kpi-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(15, 23, 42, 0.08);
        border-color: var(--vp-indigo);
    }

    #placements-panel .vp-muted {
        color: var(--vp-muted) !important;
    }

    #placements-panel .vp-title {
        color: var(--vp-text) !important;
    }

    #placements-panel .vp-input,
    #placements-panel .vp-select {
        background-color: var(--vp-surface);
        border: 1px solid var(--vp-border);
        color: var(--vp-text);
        border-radius: 10px;
        font-size: 0.82rem;
    }

    #placements-panel .vp-input:focus,
    #placements-panel .vp-select:focus {
        border-color: var(--vp-indigo);
        box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.15);
    }

    #placements-panel .vp-table th {
        background-color: var(--vp-surface-alt);
        color: var(--vp-muted);
        border-bottom: 1px solid var(--vp-border);
        font-size: 0.7rem;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        font-weight: 700;
        padding: 11px 14px;
        white-space: nowrap;
    }

    #placements-panel .vp-table td {
        background-color: var(--vp-surface);
        color: var(--vp-text);
        border-bottom: 1px solid var(--vp-border);
        padding: 12px 14px;
        vertical-align: middle;
        font-size: 0.82rem;
    }

    #placements-panel .vp-table tbody tr {
        cursor: pointer;
        transition: background-color 0.15s ease;
    }

    #placements-panel .vp-table tbody tr:hover td {
        background-color: var(--vp-surface-alt);
    }

    .vp-tabular {
        font-variant-numeric: tabular-nums;
    }

    .vp-avatar {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        font-size: 0.75rem;
        color: #fff;
        flex-shrink: 0;
    }

    .vp-status-pill {
        border-radius: 9999px;
        padding: 4px 10px;
        font-size: 0.72rem;
        font-weight: 700;
        border: 1px solid transparent;
        cursor: pointer;
    }

    .vp-status-Applied { background: #f1f5f9; color: #334155; border-color: #cbd5e1; }
    .vp-status-Offer-Received { background: #eef2ff; color: #4338ca; border-color: #c7d2fe; }
    .vp-status-Fee-Paid { background: #e0f2fe; color: #0369a1; border-color: #bae6fd; }
    .vp-status-Visa-Applied { background: #fef3c7; color: #b45309; border-color: #fde68a; }
    .vp-status-Visa-Approved { background: #ccfbf1; color: #0f766e; border-color: #99f6e4; }
    .vp-status-Enrolled { background: #d1fae5; color: #047857; border-color: #a7f3d0; }
    .vp-status-Rejected { background: #fee2e2; color: #b91c1c; border-color: #fecaca; }

    .vp-stepper-bar {
        height: 7px;
        border-radius: 9999px;
        transition: all 0.2s ease;
    }

    .vp-timeline {
        position: relative;
        padding-left: 20px;
    }

    .vp-timeline::before {
        content: '';
        position: absolute;
        left: 6px;
        top: 6px;
        bottom: 6px;
        width: 2px;
        background: #e2e8f0;
    }

    .vp-timeline-item {
        position: relative;
        margin-bottom: 14px;
    }

    .vp-timeline-dot {
        position: absolute;
        left: -18px;
        top: 4px;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: #4f46e5;
        border: 2px solid #fff;
        box-shadow: 0 0 0 2px rgba(79, 70, 229, 0.25);
    }

    .vp-donut-center {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        pointer-events: none;
    }

    #placements-panel .vp-legend-item {
        background: var(--vp-surface-alt);
        border: 1px solid var(--vp-border);
        border-radius: 10px;
        padding: 7px 11px;
        cursor: pointer;
        transition: border-color 0.15s ease;
    }

    #placements-panel .vp-legend-item:hover {
        border-color: var(--vp-indigo);
    }
</style>

<div class="tab-pane fade" id="placements-panel" role="tabpanel">
    <!-- Top Workspace Toolbar -->
    <div class="d-flex flex-column flex-xl-row align-items-xl-center justify-content-between gap-3 mb-4">
        <div>
            <div class="d-flex align-items-center gap-2 flex-wrap">
                <h4 class="fw-bold vp-title mb-0">
                    <i class="fa-solid fa-user-graduate me-2" style="color: #4f46e5;"></i>Student Placement &amp; Progress
                </h4>
                <span class="badge rounded-pill" style="background: rgba(79, 70, 229, 0.12); color: #4f46e5; font-size: 0.72rem;" id="vpActiveIntakeBadge">All Intakes</span>
            </div>
            <p class="vp-muted small mb-0 mt-1">End-to-end tracking of university applications, offer conversion, visa approvals, and partner commissions.</p>
        </div>

        <div class="d-flex flex-wrap align-items-center gap-2">
            <!-- Global Search -->
            <div class="position-relative" style="min-width: 220px;">
                <i class="fa-solid fa-magnifying-glass position-absolute top-50 start-0 translate-middle-y ms-3 vp-muted" style="font-size: 0.78rem;"></i>
                <input type="text" id="vpGlobalSearch" class="form-control form-control-sm vp-input ps-5" placeholder="Search student, ID, uni, course..." oninput="vpOnFilterChange()">
            </div>

            <!-- Intake Semester Filter -->
            <select id="vpIntakeFilter" class="form-select form-select-sm vp-select" style="width: auto;" onchange="vpOnFilterChange()">
                <option value="All">All Intakes (2026–27)</option>
                <?php foreach ($placementIntakes as $intakeKey => $intakeMonth): ?>
                    <option value="<?= htmlspecialchars($intakeKey) ?>"><?= htmlspecialchars($intakeKey) ?> (<?= htmlspecialchars($intakeMonth) ?>)</option>
                <?php endforeach; ?>
            </select>

            <!-- Light / Dark Theme Toggle -->
            <button type="button" id="vpThemeToggle" class="btn btn-sm vp-input px-2.5" onclick="vpToggleTheme()" title="Toggle Light / Dark Mode">
                <i class="fa-solid fa-moon" id="vpThemeIcon"></i>
            </button>

            <!-- Export CSV -->
            <button type="button" class="btn btn-sm vp-input fw-semibold px-3" onclick="vpExportCsv()">
                <i class="fa-solid fa-file-csv text-success me-1"></i> Export CSV
            </button>

            <!-- Add New Student CTA -->
            <button type="button" class="btn btn-sm fw-semibold text-white px-3 rounded-3 shadow-sm" style="background-color: #4f46e5; border-color: #4f46e5;" data-bs-toggle="modal" data-bs-target="#vpAddStudentModal">
                <i class="fa-solid fa-plus me-1"></i> Add New Student
            </button>
        </div>
    </div>

    <!-- Active Filter Chips -->
    <div id="vpActiveChips" class="d-none flex-wrap align-items-center gap-2 mb-3"></div>

    <!-- A. 4-Column KPI Summary Cards -->
    <div class="row g-3 mb-4">
        <div class="col-12 col-sm-6 col-xl-3">
            <div class="vp-card vp-kpi-card p-3 h-100" onclick="vpQuickStatusFilter('All')">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <div class="vp-muted fw-bold text-uppercase" style="font-size: 0.7rem; letter-spacing: 0.05em;">Total Students Sent</div>
                        <div class="d-flex align-items-baseline gap-2 mt-2">
                            <span class="fs-2 fw-bolder vp-title vp-tabular" id="kpiTotalSent">0</span>
                            <span class="badge rounded-pill bg-success-subtle text-success" style="font-size: 0.68rem;">+14.8%</span>
                        </div>
                    </div>
                    <div class="rounded-3 d-flex align-items-center justify-content-center" style="width: 42px; height: 42px; background: rgba(79,70,229,0.12); color: #4f46e5;">
                        <i class="fa-solid fa-paper-plane"></i>
                    </div>
                </div>
                <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top" style="border-color: var(--vp-border) !important; font-size: 0.75rem;">
                    <span class="vp-muted">Submitted applications</span>
                    <span class="fw-bold text-danger" id="kpiRejectedNote">0 rejected</span>
                </div>
            </div>
        </div>

        <div class="col-12 col-sm-6 col-xl-3">
            <div class="vp-card vp-kpi-card p-3 h-100" onclick="vpQuickStatusFilter('Offer Received')">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <div class="vp-muted fw-bold text-uppercase" style="font-size: 0.7rem; letter-spacing: 0.05em;">Offer Letters Received</div>
                        <div class="d-flex align-items-baseline gap-2 mt-2">
                            <span class="fs-2 fw-bolder vp-title vp-tabular" id="kpiOffersCount">0</span>
                            <span class="badge rounded-pill bg-success-subtle text-success" style="font-size: 0.68rem;">+9.4%</span>
                        </div>
                    </div>
                    <div class="rounded-3 d-flex align-items-center justify-content-center" style="width: 42px; height: 42px; background: rgba(14,165,233,0.12); color: #0ea5e9;">
                        <i class="fa-solid fa-file-circle-check"></i>
                    </div>
                </div>
                <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top" style="border-color: var(--vp-border) !important; font-size: 0.75rem;">
                    <span class="vp-muted" id="kpiOfferSplit">0 uncond. &bull; 0 cond.</span>
                    <span class="fw-bold" style="color: #4f46e5;" id="kpiOfferRate">0% conv.</span>
                </div>
            </div>
        </div>

        <div class="col-12 col-sm-6 col-xl-3">
            <div class="vp-card vp-kpi-card p-3 h-100" onclick="vpQuickStatusFilter('Enrolled')">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <div class="vp-muted fw-bold text-uppercase" style="font-size: 0.7rem; letter-spacing: 0.05em;">Visas Approved / Enrolled</div>
                        <div class="d-flex align-items-baseline gap-2 mt-2">
                            <span class="fs-2 fw-bolder vp-title vp-tabular" id="kpiEnrolledCount">0</span>
                            <span class="badge rounded-pill bg-success-subtle text-success" style="font-size: 0.68rem;">+18.2%</span>
                        </div>
                    </div>
                    <div class="rounded-3 d-flex align-items-center justify-content-center" style="width: 42px; height: 42px; background: rgba(16,185,129,0.12); color: #10b981;">
                        <i class="fa-solid fa-graduation-cap"></i>
                    </div>
                </div>
                <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top" style="border-color: var(--vp-border) !important; font-size: 0.75rem;">
                    <span class="vp-muted" id="kpiEnrolledSplit">0 enrolled &bull; 0 visa</span>
                    <span class="fw-bold text-success" id="kpiPlacementRate">0% yield</span>
                </div>
            </div>
        </div>

        <div class="col-12 col-sm-6 col-xl-3">
            <div class="vp-card vp-kpi-card p-3 h-100" onclick="vpQuickStatusFilter('Visa Applied')">
                <div class="d-flex justify-content-between align-items-start">
                    <div>
                        <div class="vp-muted fw-bold text-uppercase" style="font-size: 0.7rem; letter-spacing: 0.05em;">Pending / In-Review</div>
                        <div class="d-flex align-items-baseline gap-2 mt-2">
                            <span class="fs-2 fw-bolder vp-title vp-tabular" id="kpiPendingCount">0</span>
                            <span class="badge rounded-pill bg-warning-subtle text-warning-emphasis" style="font-size: 0.68rem;">In pipeline</span>
                        </div>
                    </div>
                    <div class="rounded-3 d-flex align-items-center justify-content-center" style="width: 42px; height: 42px; background: rgba(245,158,11,0.14); color: #f59e0b;">
                        <i class="fa-solid fa-clock"></i>
                    </div>
                </div>
                <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top" style="border-color: var(--vp-border) !important; font-size: 0.75rem;">
                    <span class="vp-muted">Awaiting uni / visa decision</span>
                    <span class="fw-bold text-warning">Active</span>
                </div>
            </div>
        </div>
    </div>

    <!-- B. Visual Analytics & Charts (2-Column Grid) -->
    <div class="row g-4 mb-4">
        <div class="col-12 col-lg-7">
            <div class="vp-card p-4 h-100">
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                    <div>
                        <h6 class="fw-bold vp-title mb-0">Student Placement Funnel (12 Months)</h6>
                        <p class="vp-muted small mb-0">Applications Sent vs. Offers Received vs. Approved / Enrolled</p>
                    </div>
                    <div class="btn-group btn-group-sm" role="group">
                        <button type="button" class="btn btn-outline-primary active fw-semibold" id="vpBtnBarChart" onclick="vpSwitchFunnelType('bar')">Bar</button>
                        <button type="button" class="btn btn-outline-primary fw-semibold" id="vpBtnLineChart" onclick="vpSwitchFunnelType('line')">Trend</button>
                    </div>
                </div>
                <div style="height: 280px; position: relative;">
                    <canvas id="vpFunnelChart"></canvas>
                </div>
            </div>
        </div>

        <div class="col-12 col-lg-5">
            <div class="vp-card p-4 h-100">
                <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                    <div>
                        <h6 class="fw-bold vp-title mb-0">Placement Distribution</h6>
                        <p class="vp-muted small mb-0">Click a country or university to filter</p>
                    </div>
                    <div class="btn-group btn-group-sm" role="group">
                        <button type="button" class="btn btn-outline-primary active fw-semibold" id="vpBtnDistCountry" onclick="vpSwitchDistMode('country')">Country</button>
                        <button type="button" class="btn btn-outline-primary fw-semibold" id="vpBtnDistUni" onclick="vpSwitchDistMode('university')">University</button>
                    </div>
                </div>
                <div class="row align-items-center g-3">
                    <div class="col-12 col-sm-6">
                        <div class="position-relative mx-auto" style="height: 220px; max-width: 220px;">
                            <canvas id="vpDistChart"></canvas>
                            <div class="vp-donut-center">
                                <span class="fs-3 fw-bolder vp-title vp-tabular" id="vpDonutTotal">0</span>
                                <span class="vp-muted text-uppercase fw-bold" style="font-size: 0.65rem;">Students</span>
                            </div>
                        </div>
                    </div>
                    <div class="col-12 col-sm-6">
                        <div id="vpDistLegend" class="d-flex flex-column gap-2" style="max-height: 230px; overflow-y: auto;"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- C. University Performance Breakdown -->
    <div class="vp-card mb-4 overflow-hidden">
        <div class="d-flex flex-wrap justify-content-between align-items-center gap-3 p-4 border-bottom" style="border-color: var(--vp-border) !important;">
            <div class="d-flex align-items-center gap-3">
                <div class="rounded-3 d-flex align-items-center justify-content-center" style="width: 38px; height: 38px; background: rgba(79,70,229,0.12); color: #4f46e5;">
                    <i class="fa-solid fa-building-columns"></i>
                </div>
                <div>
                    <h6 class="fw-bold vp-title mb-0">University Performance Breakdown</h6>
                    <p class="vp-muted small mb-0">Total students sent, offer rate %, enrolled count, and realized commission revenue</p>
                </div>
            </div>
            <div class="d-flex align-items-center gap-2 px-3 py-2 rounded-3" style="background: rgba(16,185,129,0.12); border: 1px solid rgba(16,185,129,0.25);">
                <i class="fa-solid fa-sack-dollar text-success"></i>
                <div>
                    <div class="text-success fw-bold text-uppercase" style="font-size: 0.62rem;">Realized Commission</div>
                    <div class="fw-bolder text-success vp-tabular" id="vpTotalCommission">$0</div>
                </div>
            </div>
        </div>
        <div class="table-responsive">
            <table class="table vp-table mb-0" id="vpUniversityTable">
                <thead>
                    <tr>
                        <th>University Name</th>
                        <th>Country</th>
                        <th class="text-end">Students Sent</th>
                        <th>Offer Rate %</th>
                        <th class="text-end">Enrolled / Visa</th>
                        <th class="text-end">Commission Generated</th>
                    </tr>
                </thead>
                <tbody id="vpUniversityTbody"></tbody>
            </table>
        </div>
    </div>

    <!-- D. Detailed Student Tracking Table -->
    <div class="vp-card overflow-hidden">
        <div class="p-4 border-bottom" style="border-color: var(--vp-border) !important;">
            <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
                <div>
                    <div class="d-flex align-items-center gap-2">
                        <h6 class="fw-bold vp-title mb-0">Detailed Student Tracking</h6>
                        <span class="badge rounded-pill" style="background: rgba(79,70,229,0.12); color: #4f46e5;" id="vpTableCountBadge">0 records</span>
                    </div>
                    <p class="vp-muted small mb-0">Click any student row to open profile, document checklist, timeline, and counselor notes</p>
                </div>
                <button type="button" class="btn btn-sm vp-input fw-semibold d-none" id="vpResetFiltersBtn" onclick="vpResetFilters()">
                    <i class="fa-solid fa-rotate-left me-1"></i> Reset Filters
                </button>
            </div>

            <div class="row g-2">
                <div class="col-12 col-md-4">
                    <select id="vpUniFilter" class="form-select form-select-sm vp-select" onchange="vpOnFilterChange()">
                        <option value="All">All Universities</option>
                        <?php foreach ($placementUniversities as $u): ?>
                            <option value="<?= htmlspecialchars($u['name']) ?>"><?= htmlspecialchars($u['name']) ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div class="col-6 col-md-4">
                    <select id="vpCountryFilter" class="form-select form-select-sm vp-select" onchange="vpOnFilterChange()">
                        <option value="All">All Countries</option>
                        <?php foreach ($placementCountries as $c): ?>
                            <option value="<?= htmlspecialchars($c) ?>"><?= htmlspecialchars($c) ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div class="col-6 col-md-4">
                    <select id="vpStatusFilter" class="form-select form-select-sm vp-select" onchange="vpOnFilterChange()">
                        <option value="All">All Statuses</option>
                        <?php foreach ($placementStatuses as $st): ?>
                            <option value="<?= htmlspecialchars($st) ?>"><?= htmlspecialchars($st) ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
            </div>
        </div>

        <div class="table-responsive">
            <table class="table vp-table mb-0" id="vpStudentsTable">
                <thead>
                    <tr>
                        <th onclick="vpSortBy('full_name')" style="cursor:pointer;">Student <i class="fa-solid fa-sort ms-1 opacity-50"></i></th>
                        <th onclick="vpSortBy('target_university')" style="cursor:pointer;">University &amp; Country <i class="fa-solid fa-sort ms-1 opacity-50"></i></th>
                        <th>Course / Degree</th>
                        <th onclick="vpSortBy('intake')" style="cursor:pointer;">Intake <i class="fa-solid fa-sort ms-1 opacity-50"></i></th>
                        <th>Counselor</th>
                        <th onclick="vpSortBy('status')" style="cursor:pointer;">Status <i class="fa-solid fa-sort ms-1 opacity-50"></i></th>
                        <th onclick="vpSortBy('last_updated')" style="cursor:pointer;">Updated <i class="fa-solid fa-sort ms-1 opacity-50"></i></th>
                        <th class="text-end">Actions</th>
                    </tr>
                </thead>
                <tbody id="vpStudentsTbody"></tbody>
            </table>
        </div>

        <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 px-4 py-3 border-top" style="border-color: var(--vp-border) !important;">
            <div class="vp-muted small" id="vpPaginationInfo">Showing 0 of 0 students</div>
            <div class="btn-group btn-group-sm" id="vpPaginationControls"></div>
        </div>
    </div>
</div>

<!-- E1. ADD NEW STUDENT MODAL (Outside tables) -->
<div class="modal fade" id="vpAddStudentModal" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-lg">
        <div class="modal-content border-0 rounded-4 shadow-lg">
            <form id="vpAddStudentForm" onsubmit="vpSubmitAddStudent(event)">
                <div class="modal-header text-white py-3" style="background: #0f172a;">
                    <h5 class="modal-title fw-bold text-white">
                        <i class="fa-solid fa-user-plus me-2 text-info"></i>Add New Student Application
                    </h5>
                    <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body p-4">
                    <div id="vpAddFormAlert" class="alert alert-danger d-none small py-2"></div>
                    <div class="row g-3">
                        <div class="col-12 col-md-6">
                            <label class="form-label fw-semibold small">Name *</label>
                            <input type="text" name="full_name" class="form-control" placeholder="e.g. Aayushma Karki" required>
                        </div>
                        <div class="col-12 col-md-6">
                            <label class="form-label fw-semibold small">Date of Birth *</label>
                            <input type="date" name="date_of_birth" class="form-control" required>
                        </div>
                        <div class="col-12 col-md-6">
                            <label class="form-label fw-semibold small">Father Name *</label>
                            <input type="text" name="father_name" class="form-control" placeholder="e.g. Ramesh Karki" required>
                        </div>
                        <div class="col-12 col-md-6">
                            <label class="form-label fw-semibold small">Mother Name *</label>
                            <input type="text" name="mother_name" class="form-control" placeholder="e.g. Sita Karki" required>
                        </div>
                        <div class="col-12 col-md-6">
                            <label class="form-label fw-semibold small">Mobile Number *</label>
                            <input type="tel" name="phone" class="form-control" placeholder="+977 98XXXXXXXX" required>
                        </div>
                        <div class="col-12 col-md-6">
                            <label class="form-label fw-semibold small">Email ID *</label>
                            <input type="email" name="email" class="form-control" placeholder="student@email.com" required>
                        </div>
                        <div class="col-12">
                            <label class="form-label fw-semibold small">Address *</label>
                            <input type="text" name="address" class="form-control" placeholder="e.g. Biratnagar-09, Morang, Koshi Province" required>
                        </div>
                        <div class="col-12 col-md-6">
                            <label class="form-label fw-semibold small">Course *</label>
                            <input type="text" name="course" class="form-control" placeholder="e.g. B.Tech CSE / MSc AI / B.Sc Nursing" required>
                        </div>
                        <div class="col-12 col-md-6">
                            <label class="form-label fw-semibold small">Session *</label>
                            <input type="text" name="intake" list="vpSessionDatalist" class="form-control" placeholder="e.g. Fall 2026 or 2026-2027" value="Fall 2026" required>
                            <datalist id="vpSessionDatalist">
                                <?php foreach ($placementIntakes as $intakeKey => $intakeMonth): ?>
                                    <option value="<?= htmlspecialchars($intakeKey) ?>"><?= htmlspecialchars($intakeKey) ?> (<?= htmlspecialchars($intakeMonth) ?>)</option>
                                <?php endforeach; ?>
                                <option value="2026-2027">2026-2027</option>
                                <option value="2027-2028">2027-2028</option>
                            </datalist>
                        </div>
                        <div class="col-12 col-md-8">
                            <label class="form-label fw-semibold small">University / College Name *</label>
                            <input type="text" name="target_university" id="vpAddUniSelect" list="vpUniDatalist" class="form-control" placeholder="Select or type university/college name..." oninput="vpAutoFillCountry(this.value)" required>
                            <datalist id="vpUniDatalist">
                                <?php foreach ($placementUniversities as $u): ?>
                                    <option value="<?= htmlspecialchars($u['name']) ?>"><?= htmlspecialchars($u['country']) ?></option>
                                <?php endforeach; ?>
                            </datalist>
                        </div>
                        <div class="col-12 col-md-4">
                            <label class="form-label fw-semibold small">Country *</label>
                            <select name="country" id="vpAddCountrySelect" class="form-select" required>
                                <?php foreach ($placementCountries as $c): ?>
                                    <option value="<?= htmlspecialchars($c) ?>"><?= htmlspecialchars($c) ?></option>
                                <?php endforeach; ?>
                            </select>
                        </div>
                        <div class="col-12 col-md-4">
                            <label class="form-label fw-semibold small">Degree Level</label>
                            <select name="degree_level" class="form-select">
                                <option value="Bachelor's">Bachelor's</option>
                                <option value="Master's" selected>Master's</option>
                                <option value="Diploma">Diploma</option>
                            </select>
                        </div>
                        <div class="col-12 col-md-4">
                            <label class="form-label fw-semibold small">Assigned Counselor</label>
                            <select name="counselor" class="form-select">
                                <?php foreach ($placementCounselors as $c): ?>
                                    <option value="<?= htmlspecialchars($c) ?>"><?= htmlspecialchars($c) ?></option>
                                <?php endforeach; ?>
                            </select>
                        </div>
                        <div class="col-12 col-md-4">
                            <label class="form-label fw-semibold small">Initial Status</label>
                            <select name="status" class="form-select">
                                <?php foreach ($placementStatuses as $st): ?>
                                    <option value="<?= htmlspecialchars($st) ?>"><?= htmlspecialchars($st) ?></option>
                                <?php endforeach; ?>
                            </select>
                        </div>
                        <div class="col-12 col-md-6">
                            <label class="form-label fw-semibold small">Passport / ID Number (Optional)</label>
                            <input type="text" name="passport_no" class="form-control text-uppercase" placeholder="e.g. PA9281740">
                        </div>
                        <div class="col-12 col-md-6">
                            <label class="form-label fw-semibold small">Counselor Note (Optional)</label>
                            <input type="text" name="note" class="form-control" placeholder="e.g. Verified transcripts...">
                        </div>
                    </div>
                </div>
                <div class="modal-footer bg-light border-0">
                    <button type="button" class="btn btn-outline-secondary btn-sm rounded-pill px-4" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" id="vpAddSubmitBtn" class="btn btn-sm rounded-pill px-4 fw-bold text-white" style="background:#4f46e5;">
                        <i class="fa-solid fa-check me-1"></i> Save &amp; Track Student
                    </button>
                </div>
            </form>
        </div>
    </div>
</div>

<!-- E2. STUDENT DETAIL SLIDE-OVER DRAWER (Bootstrap Offcanvas) -->
<div class="offcanvas offcanvas-end" tabindex="-1" id="vpStudentDrawer" style="width: 540px; max-width: 100vw;">
    <div class="offcanvas-header border-bottom py-3">
        <div class="d-flex align-items-center gap-3">
            <div class="vp-avatar" id="vpDrawerAvatar" style="width: 46px; height: 46px; background: linear-gradient(135deg,#4f46e5,#7c3aed);">ST</div>
            <div>
                <div class="d-flex align-items-center gap-2 flex-wrap">
                    <h5 class="offcanvas-title fw-bold mb-0" id="vpDrawerName">Student Name</h5>
                    <span class="badge bg-light text-dark border font-monospace" id="vpDrawerCode">VP-2026-000</span>
                </div>
                <div class="text-muted small" id="vpDrawerCourse">Course &amp; Degree</div>
            </div>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>

    <div class="offcanvas-body p-4">
        <!-- Application Stage & Stepper -->
        <div class="p-3 rounded-4 border bg-light mb-4">
            <div class="d-flex justify-content-between align-items-center mb-3">
                <span class="text-muted fw-bold text-uppercase" style="font-size: 0.7rem; letter-spacing: 0.05em;">Application Stage</span>
                <select id="vpDrawerStatusSelect" class="form-select form-select-sm fw-bold rounded-pill" style="width: auto;" onchange="vpUpdateStatus(vpCurrentDrawerId, this.value)">
                    <?php foreach ($placementStatuses as $st): ?>
                        <option value="<?= htmlspecialchars($st) ?>"><?= htmlspecialchars($st) ?></option>
                    <?php endforeach; ?>
                </select>
            </div>
            <div id="vpDrawerStepper"></div>
        </div>

        <!-- Profile Info Grid -->
        <div class="row g-2 mb-4" id="vpDrawerProfileGrid"></div>

        <!-- Document Verification Checklist -->
        <div class="p-3 rounded-4 border mb-4">
            <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="fw-bold text-uppercase small"><i class="fa-solid fa-file-lines text-primary me-1"></i> Document Checklist</span>
                <span class="fw-bold text-primary small vp-tabular" id="vpDrawerDocProgressText">0/5</span>
            </div>
            <div class="progress mb-3" style="height: 6px;">
                <div class="progress-bar bg-success" id="vpDrawerDocProgressBar" style="width: 0%;"></div>
            </div>
            <div class="row g-2" id="vpDrawerDocList"></div>
            <div class="text-muted mt-2" style="font-size: 0.7rem;">Tip: Click any document badge to cycle Verified / Pending / Missing.</div>
        </div>

        <!-- Application Timeline -->
        <div class="mb-4">
            <h6 class="fw-bold text-uppercase small mb-3"><i class="fa-solid fa-clock-rotate-left text-primary me-1"></i> Application Timeline</h6>
            <div class="vp-timeline" id="vpDrawerTimeline"></div>
        </div>

        <!-- Counselor Notes -->
        <div>
            <h6 class="fw-bold text-uppercase small mb-3"><i class="fa-solid fa-comments text-primary me-1"></i> Counselor Notes</h6>
            <div id="vpDrawerNotesList" class="d-flex flex-column gap-2 mb-3"></div>
            <form onsubmit="vpSubmitNote(event)" class="d-flex gap-2">
                <input type="text" id="vpDrawerNoteInput" class="form-control form-control-sm" placeholder="Add follow-up or visa update note..." required>
                <button type="submit" class="btn btn-sm btn-primary px-3 fw-semibold" style="background:#4f46e5; border-color:#4f46e5;">
                    <i class="fa-solid fa-paper-plane me-1"></i> Add
                </button>
            </form>
        </div>
    </div>
</div>

<script>
(function() {
    const VP_CSRF = <?= json_encode($_SESSION['csrf_token'] ?? '') ?>;
    const VP_UNIVERSITIES = <?= json_encode($placementUniversities) ?>;
    const VP_STATUSES = <?= json_encode($placementStatuses) ?>;
    const VP_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const VP_OFFER_STAGES = new Set(['Offer Received', 'Fee Paid', 'Visa Applied', 'Visa Approved', 'Enrolled']);
    const VP_ENROLLED_STAGES = new Set(['Visa Approved', 'Enrolled']);
    const VP_PENDING_STAGES = new Set(['Applied', 'Offer Received', 'Fee Paid', 'Visa Applied']);
    const VP_COUNTRY_COLORS = {
        UK: '#4f46e5',
        USA: '#0ea5e9',
        Australia: '#10b981',
        Canada: '#f59e0b',
        India: '#8b5cf6',
        Germany: '#ec4899'
    };
    const VP_UNI_COLORS = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6'];
    const VP_AVATAR_COLORS = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#e11d48'];
    const VP_PIPELINE = ['Applied', 'Offer Received', 'Fee Paid', 'Visa Applied', 'Visa Approved', 'Enrolled'];

    let vpStudents = <?= json_encode($dbPlacements, JSON_HEX_TAG | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_HEX_AMP) ?> || [];
    let vpFunnelChart = null;
    let vpDistChart = null;
    let vpFunnelType = 'bar';
    let vpDistMode = 'country';
    let vpSortField = 'last_updated';
    let vpSortDir = 'desc';
    let vpCurrentPage = 1;
    const VP_PAGE_SIZE = 7;
    window.vpCurrentDrawerId = null;

    function vpEsc(str) {
        const div = document.createElement('div');
        div.textContent = str == null ? '' : String(str);
        return div.innerHTML;
    }

    function vpInitials(name) {
        return String(name || 'ST').split(/\s+/).filter(Boolean).slice(0, 2).map(n => n[0].toUpperCase()).join('');
    }

    function vpStatusClass(status) {
        return 'vp-status-' + String(status || 'Applied').replace(/\s+/g, '-');
    }

    function vpGetFilters() {
        return {
            search: (document.getElementById('vpGlobalSearch')?.value || '').trim().toLowerCase(),
            intake: document.getElementById('vpIntakeFilter')?.value || 'All',
            university: document.getElementById('vpUniFilter')?.value || 'All',
            country: document.getElementById('vpCountryFilter')?.value || 'All',
            status: document.getElementById('vpStatusFilter')?.value || 'All'
        };
    }

    function vpGetCohortStudents() {
        const f = vpGetFilters();
        return vpStudents.filter(s => {
            if (f.intake !== 'All' && s.intake !== f.intake) return false;
            if (f.university !== 'All' && s.target_university !== f.university) return false;
            if (f.country !== 'All' && s.country !== f.country) return false;
            if (f.search !== '') {
                const hay = [s.full_name, s.father_name, s.mother_name, s.address, s.student_code, s.target_university, s.country, s.course, s.counselor].join(' ').toLowerCase();
                if (!hay.includes(f.search)) return false;
            }
            return true;
        });
    }

    function vpGetTableStudents() {
        const f = vpGetFilters();
        const cohort = vpGetCohortStudents();
        const list = f.status === 'All' ? cohort : cohort.filter(s => s.status === f.status);
        return [...list].sort((a, b) => {
            let va = String(a[vpSortField] || '').toLowerCase();
            let vb = String(b[vpSortField] || '').toLowerCase();
            if (va < vb) return vpSortDir === 'asc' ? -1 : 1;
            if (va > vb) return vpSortDir === 'asc' ? 1 : -1;
            return 0;
        });
    }

    function vpRenderKpis(cohort) {
        const total = cohort.length;
        const offers = cohort.filter(s => VP_OFFER_STAGES.has(s.status));
        const uncond = offers.filter(s => s.offer_type === 'Unconditional').length;
        const cond = Math.max(0, offers.length - uncond);
        const enrolledOrVisa = cohort.filter(s => VP_ENROLLED_STAGES.has(s.status));
        const enrolledOnly = cohort.filter(s => s.status === 'Enrolled').length;
        const visaOnly = cohort.filter(s => s.status === 'Visa Approved').length;
        const pending = cohort.filter(s => VP_PENDING_STAGES.has(s.status)).length;
        const rejected = cohort.filter(s => s.status === 'Rejected').length;

        const offerRate = total ? ((offers.length / total) * 100).toFixed(1) : '0.0';
        const yieldRate = total ? ((enrolledOrVisa.length / total) * 100).toFixed(1) : '0.0';

        document.getElementById('kpiTotalSent').textContent = total;
        document.getElementById('kpiRejectedNote').textContent = rejected + ' rejected';
        document.getElementById('kpiOffersCount').textContent = offers.length;
        document.getElementById('kpiOfferSplit').textContent = uncond + ' uncond. • ' + cond + ' cond.';
        document.getElementById('kpiOfferRate').textContent = offerRate + '% conv.';
        document.getElementById('kpiEnrolledCount').textContent = enrolledOrVisa.length;
        document.getElementById('kpiEnrolledSplit').textContent = enrolledOnly + ' enrolled • ' + visaOnly + ' visa';
        document.getElementById('kpiPlacementRate').textContent = yieldRate + '% yield';
        document.getElementById('kpiPendingCount').textContent = pending;
    }

    function vpRenderCharts(cohort) {
        const isDark = document.getElementById('placements-panel')?.classList.contains('vp-dark');
        const tickColor = isDark ? '#94a3b8' : '#64748b';
        const gridColor = isDark ? 'rgba(148,163,184,0.1)' : 'rgba(15,23,42,0.06)';

        // 1. Monthly Funnel Chart
        const monthMap = {};
        VP_MONTHS.forEach(m => { monthMap[m] = { apps: 0, offers: 0, enrolled: 0 }; });
        cohort.forEach(s => {
            const m = monthMap[s.submitted_month] ? s.submitted_month : 'Dec';
            monthMap[m].apps += 1;
            if (VP_OFFER_STAGES.has(s.status)) monthMap[m].offers += 1;
            if (VP_ENROLLED_STAGES.has(s.status)) monthMap[m].enrolled += 1;
        });

        const funnelCtx = document.getElementById('vpFunnelChart')?.getContext('2d');
        if (funnelCtx && typeof Chart !== 'undefined') {
            if (vpFunnelChart) vpFunnelChart.destroy();
            vpFunnelChart = new Chart(funnelCtx, {
                type: vpFunnelType === 'line' ? 'line' : 'bar',
                data: {
                    labels: VP_MONTHS,
                    datasets: [
                        {
                            label: 'Applications Sent',
                            data: VP_MONTHS.map(m => monthMap[m].apps),
                            backgroundColor: vpFunnelType === 'line' ? 'rgba(79,70,229,0.12)' : '#4f46e5',
                            borderColor: '#4f46e5',
                            borderWidth: 2,
                            borderRadius: 5,
                            fill: vpFunnelType === 'line',
                            tension: 0.35
                        },
                        {
                            label: 'Offers Received',
                            data: VP_MONTHS.map(m => monthMap[m].offers),
                            backgroundColor: vpFunnelType === 'line' ? 'rgba(14,165,233,0.12)' : '#0ea5e9',
                            borderColor: '#0ea5e9',
                            borderWidth: 2,
                            borderRadius: 5,
                            fill: vpFunnelType === 'line',
                            tension: 0.35
                        },
                        {
                            label: 'Approved / Enrolled',
                            data: VP_MONTHS.map(m => monthMap[m].enrolled),
                            backgroundColor: vpFunnelType === 'line' ? 'rgba(16,185,129,0.14)' : '#10b981',
                            borderColor: '#10b981',
                            borderWidth: 2,
                            borderRadius: 5,
                            fill: vpFunnelType === 'line',
                            tension: 0.35
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: { color: tickColor, boxWidth: 10, font: { size: 11, weight: '600' } }
                        }
                    },
                    scales: {
                        x: { grid: { display: false }, ticks: { color: tickColor, font: { size: 11 } } },
                        y: { beginAtZero: true, grid: { color: gridColor }, ticks: { stepSize: 1, color: tickColor, font: { size: 11 } } }
                    }
                }
            });
        }

        // 2. Distribution Donut Chart
        const counts = {};
        cohort.forEach(s => {
            const k = vpDistMode === 'country' ? s.country : s.target_university;
            counts[k] = (counts[k] || 0) + 1;
        });
        const entries = Object.entries(counts)
            .map(([name, val], idx) => ({
                name,
                val,
                pct: cohort.length ? Math.round((val / cohort.length) * 100) : 0,
                color: vpDistMode === 'country'
                    ? (VP_COUNTRY_COLORS[name] || VP_UNI_COLORS[idx % VP_UNI_COLORS.length])
                    : VP_UNI_COLORS[idx % VP_UNI_COLORS.length]
            }))
            .sort((a, b) => b.val - a.val);

        document.getElementById('vpDonutTotal').textContent = cohort.length;
        const distCtx = document.getElementById('vpDistChart')?.getContext('2d');
        if (distCtx && typeof Chart !== 'undefined') {
            if (vpDistChart) vpDistChart.destroy();
            vpDistChart = new Chart(distCtx, {
                type: 'doughnut',
                data: {
                    labels: entries.map(e => e.name),
                    datasets: [{
                        data: entries.map(e => e.val),
                        backgroundColor: entries.map(e => e.color),
                        borderColor: isDark ? '#0f172a' : '#ffffff',
                        borderWidth: 2
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '68%',
                    plugins: { legend: { display: false } },
                    onClick: (_, elements) => {
                        if (elements.length > 0) {
                            const label = entries[elements[0].index].name;
                            vpToggleChartFilter(label);
                        }
                    }
                }
            });
        }

        const legendEl = document.getElementById('vpDistLegend');
        if (legendEl) {
            if (entries.length === 0) {
                legendEl.innerHTML = '<div class="vp-muted small text-center py-4">No matching records.</div>';
            } else {
                legendEl.innerHTML = entries.map(item => `
                    <div class="vp-legend-item d-flex justify-content-between align-items-center" onclick="vpToggleChartFilter('${vpEsc(item.name).replace(/'/g, "\\'")}')">
                        <div class="d-flex align-items-center gap-2 text-truncate">
                            <span style="width:10px;height:10px;border-radius:50%;background:${item.color};flex-shrink:0;"></span>
                            <span class="small fw-semibold text-truncate vp-title">${vpEsc(item.name)}</span>
                        </div>
                        <div class="small vp-tabular ms-2 flex-shrink-0">
                            <strong class="vp-title">${item.val}</strong>
                            <span class="vp-muted">(${item.pct}%)</span>
                        </div>
                    </div>
                `).join('');
            }
        }
    }

    function vpRenderUniversities(cohort) {
        const grouped = {};
        VP_UNIVERSITIES.forEach(u => {
            grouped[u.name] = {
                name: u.name,
                country: u.country,
                tier: u.tier,
                sent: 0,
                offers: 0,
                enrolled: 0,
                revenue: 0
            };
        });
        cohort.forEach(s => {
            if (!grouped[s.target_university]) {
                grouped[s.target_university] = {
                    name: s.target_university,
                    country: s.country,
                    tier: 'Partner',
                    sent: 0,
                    offers: 0,
                    enrolled: 0,
                    revenue: 0
                };
            }
            const g = grouped[s.target_university];
            g.sent += 1;
            if (VP_OFFER_STAGES.has(s.status)) g.offers += 1;
            if (VP_ENROLLED_STAGES.has(s.status)) {
                g.enrolled += 1;
                g.revenue += Number(s.commission_usd || 0);
            }
        });

        const rows = Object.values(grouped)
            .filter(u => u.sent > 0)
            .map(u => ({ ...u, offerRate: u.sent ? Math.round((u.offers / u.sent) * 100) : 0 }))
            .sort((a, b) => b.revenue - a.revenue || b.sent - a.sent);

        const totalRev = rows.reduce((sum, r) => sum + r.revenue, 0);
        document.getElementById('vpTotalCommission').textContent = '$' + totalRev.toLocaleString();

        const tbody = document.getElementById('vpUniversityTbody');
        if (!tbody) return;
        if (rows.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center py-4 vp-muted">No university records match current filters.</td></tr>';
            return;
        }
        tbody.innerHTML = rows.map(u => `
            <tr onclick="vpToggleUniRow('${vpEsc(u.name).replace(/'/g, "\\'")}')">
                <td>
                    <div class="fw-bold vp-title">${vpEsc(u.name)}</div>
                    <div class="vp-muted" style="font-size:0.7rem;">${vpEsc(u.tier)}</div>
                </td>
                <td><span class="badge bg-light text-dark border">${vpEsc(u.country)}</span></td>
                <td class="text-end fw-bold vp-tabular">${u.sent}</td>
                <td>
                    <div class="d-flex align-items-center gap-2">
                        <div class="progress flex-grow-1" style="height:6px;max-width:95px;">
                            <div class="progress-bar" style="width:${u.offerRate}%;background:#4f46e5;"></div>
                        </div>
                        <span class="fw-bold small vp-tabular">${u.offerRate}%</span>
                    </div>
                </td>
                <td class="text-end"><span class="badge rounded-pill bg-success-subtle text-success fw-bold vp-tabular px-2.5">${u.enrolled}</span></td>
                <td class="text-end fw-bold vp-tabular">$${u.revenue.toLocaleString()}</td>
            </tr>
        `).join('');
    }

    function vpRenderStudentTable(tableList) {
        const total = tableList.length;
        document.getElementById('vpTableCountBadge').textContent = total + ' records';
        const totalPages = Math.max(1, Math.ceil(total / VP_PAGE_SIZE));
        if (vpCurrentPage > totalPages) vpCurrentPage = totalPages;

        const start = (vpCurrentPage - 1) * VP_PAGE_SIZE;
        const pageItems = tableList.slice(start, start + VP_PAGE_SIZE);

        const tbody = document.getElementById('vpStudentsTbody');
        if (!tbody) return;

        if (pageItems.length === 0) {
            tbody.innerHTML = '<tr><td colspan="8" class="text-center py-5 vp-muted"><i class="fa-solid fa-filter fs-4 d-block mb-2 opacity-50"></i>No matching student placement records found.</td></tr>';
        } else {
            tbody.innerHTML = pageItems.map((s, idx) => {
                const bg = VP_AVATAR_COLORS[idx % VP_AVATAR_COLORS.length];
                const statusOpts = VP_STATUSES.map(st => `<option value="${vpEsc(st)}" ${st === s.status ? 'selected' : ''}>${vpEsc(st)}</option>`).join('');
                return `
                    <tr onclick="vpOpenDrawer(${s.id})">
                        <td>
                            <div class="d-flex align-items-center gap-2.5">
                                <span class="vp-avatar" style="background:${bg};">${vpEsc(vpInitials(s.full_name))}</span>
                                <div>
                                    <div class="fw-bold vp-title">${vpEsc(s.full_name)}</div>
                                    <div class="vp-muted font-monospace" style="font-size:0.7rem;">${vpEsc(s.student_code)}</div>
                                </div>
                            </div>
                        </td>
                        <td>
                            <div class="fw-semibold vp-title">${vpEsc(s.target_university)}</div>
                            <div class="vp-muted" style="font-size:0.72rem;">${vpEsc(s.country)}</div>
                        </td>
                        <td>
                            <div class="text-truncate" style="max-width:190px;" title="${vpEsc(s.course)}">${vpEsc(s.course)}</div>
                            <span class="badge bg-light text-secondary border" style="font-size:0.65rem;">${vpEsc(s.degree_level)}</span>
                        </td>
                        <td>
                            <div class="fw-semibold">${vpEsc(s.intake_month)}</div>
                            <div class="vp-muted" style="font-size:0.7rem;">${vpEsc(s.intake)}</div>
                        </td>
                        <td class="fw-medium">${vpEsc(s.counselor)}</td>
                        <td onclick="event.stopPropagation();">
                            <select class="vp-status-pill ${vpStatusClass(s.status)}" onchange="vpUpdateStatus(${s.id}, this.value)">
                                ${statusOpts}
                            </select>
                        </td>
                        <td class="vp-muted vp-tabular">${vpEsc(s.last_updated)}</td>
                        <td class="text-end" onclick="event.stopPropagation();">
                            <div class="d-inline-flex gap-1">
                                <button type="button" class="btn btn-sm btn-outline-primary rounded-pill px-2.5" style="font-size:0.72rem;" onclick="vpOpenDrawer(${s.id})">
                                    <i class="fa-regular fa-eye me-1"></i>Details
                                </button>
                                <button type="button" class="btn btn-sm btn-outline-danger rounded-pill px-2" style="font-size:0.72rem;" onclick="vpDeleteStudent(${s.id}, '${vpEsc(s.full_name).replace(/'/g, "\\'")}')" title="Delete">
                                    <i class="fa-solid fa-trash"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        // Pagination Info & Buttons
        const infoEl = document.getElementById('vpPaginationInfo');
        if (infoEl) {
            infoEl.textContent = total === 0
                ? 'Showing 0 of 0 students'
                : `Showing ${start + 1}–${Math.min(start + VP_PAGE_SIZE, total)} of ${total} students`;
        }
        const ctrlEl = document.getElementById('vpPaginationControls');
        if (ctrlEl) {
            let btns = `<button type="button" class="btn btn-outline-secondary" ${vpCurrentPage <= 1 ? 'disabled' : ''} onclick="vpGoPage(${vpCurrentPage - 1})">&laquo;</button>`;
            for (let p = 1; p <= totalPages; p++) {
                btns += `<button type="button" class="btn ${p === vpCurrentPage ? 'btn-primary' : 'btn-outline-secondary'}" onclick="vpGoPage(${p})">${p}</button>`;
            }
            btns += `<button type="button" class="btn btn-outline-secondary" ${vpCurrentPage >= totalPages ? 'disabled' : ''} onclick="vpGoPage(${vpCurrentPage + 1})">&raquo;</button>`;
            ctrlEl.innerHTML = btns;
        }
    }

    function vpRenderChips() {
        const f = vpGetFilters();
        const badge = document.getElementById('vpActiveIntakeBadge');
        if (badge) badge.textContent = f.intake === 'All' ? 'All Intakes' : f.intake;

        const resetBtn = document.getElementById('vpResetFiltersBtn');
        const hasAny = f.search !== '' || f.intake !== 'All' || f.university !== 'All' || f.country !== 'All' || f.status !== 'All';
        if (resetBtn) resetBtn.classList.toggle('d-none', !hasAny);

        const chipsEl = document.getElementById('vpActiveChips');
        if (!chipsEl) return;
        const chips = [];
        if (f.country !== 'All') chips.push(`<button type="button" class="btn btn-xs badge rounded-pill bg-primary-subtle text-primary border" onclick="vpClearOneFilter('vpCountryFilter')">Country: ${vpEsc(f.country)} &times;</button>`);
        if (f.university !== 'All') chips.push(`<button type="button" class="btn btn-xs badge rounded-pill bg-primary-subtle text-primary border" onclick="vpClearOneFilter('vpUniFilter')">University: ${vpEsc(f.university)} &times;</button>`);
        if (f.status !== 'All') chips.push(`<button type="button" class="btn btn-xs badge rounded-pill bg-primary-subtle text-primary border" onclick="vpClearOneFilter('vpStatusFilter')">Status: ${vpEsc(f.status)} &times;</button>`);
        if (chips.length > 0) {
            chipsEl.classList.remove('d-none');
            chipsEl.classList.add('d-flex');
            chipsEl.innerHTML = '<span class="small vp-muted">Active Filters:</span>' + chips.join('');
        } else {
            chipsEl.classList.add('d-none');
            chipsEl.classList.remove('d-flex');
            chipsEl.innerHTML = '';
        }
    }

    function vpSyncFilterDropdowns() {
        const uniSel = document.getElementById('vpUniFilter');
        const intakeSel = document.getElementById('vpIntakeFilter');
        if (uniSel) {
            const existingUnis = new Set(Array.from(uniSel.options).map(o => o.value));
            vpStudents.forEach(s => {
                if (s.target_university && !existingUnis.has(s.target_university)) {
                    existingUnis.add(s.target_university);
                    const opt = document.createElement('option');
                    opt.value = s.target_university;
                    opt.textContent = s.target_university;
                    uniSel.appendChild(opt);
                }
            });
        }
        if (intakeSel) {
            const existingIntakes = new Set(Array.from(intakeSel.options).map(o => o.value));
            vpStudents.forEach(s => {
                if (s.intake && !existingIntakes.has(s.intake)) {
                    existingIntakes.add(s.intake);
                    const opt = document.createElement('option');
                    opt.value = s.intake;
                    opt.textContent = s.intake;
                    intakeSel.appendChild(opt);
                }
            });
        }
    }

    window.vpRenderAll = function() {
        vpSyncFilterDropdowns();
        const cohort = vpGetCohortStudents();
        const tableList = vpGetTableStudents();
        vpRenderChips();
        vpRenderKpis(cohort);
        vpRenderCharts(cohort);
        vpRenderUniversities(cohort);
        vpRenderStudentTable(tableList);
    };

    window.vpOnFilterChange = function() {
        vpCurrentPage = 1;
        vpRenderAll();
    };

    window.vpClearOneFilter = function(selectId) {
        const el = document.getElementById(selectId);
        if (el) el.value = 'All';
        vpOnFilterChange();
    };

    window.vpResetFilters = function() {
        document.getElementById('vpGlobalSearch').value = '';
        document.getElementById('vpIntakeFilter').value = 'All';
        document.getElementById('vpUniFilter').value = 'All';
        document.getElementById('vpCountryFilter').value = 'All';
        document.getElementById('vpStatusFilter').value = 'All';
        vpOnFilterChange();
    };

    window.vpQuickStatusFilter = function(status) {
        const sel = document.getElementById('vpStatusFilter');
        if (!sel) return;
        sel.value = (sel.value === status) ? 'All' : status;
        vpOnFilterChange();
        document.getElementById('vpStudentsTable')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    window.vpToggleUniRow = function(uniName) {
        const sel = document.getElementById('vpUniFilter');
        if (!sel) return;
        sel.value = (sel.value === uniName) ? 'All' : uniName;
        vpOnFilterChange();
    };

    window.vpToggleChartFilter = function(label) {
        const sel = document.getElementById(vpDistMode === 'country' ? 'vpCountryFilter' : 'vpUniFilter');
        if (!sel) return;
        sel.value = (sel.value === label) ? 'All' : label;
        vpOnFilterChange();
    };

    window.vpSortBy = function(field) {
        if (vpSortField === field) {
            vpSortDir = vpSortDir === 'asc' ? 'desc' : 'asc';
        } else {
            vpSortField = field;
            vpSortDir = 'asc';
        }
        vpCurrentPage = 1;
        vpRenderAll();
    };

    window.vpGoPage = function(p) {
        vpCurrentPage = p;
        vpRenderStudentTable(vpGetTableStudents());
    };

    window.vpSwitchFunnelType = function(type) {
        vpFunnelType = type;
        document.getElementById('vpBtnBarChart').classList.toggle('active', type === 'bar');
        document.getElementById('vpBtnLineChart').classList.toggle('active', type === 'line');
        vpRenderCharts(vpGetCohortStudents());
    };

    window.vpSwitchDistMode = function(mode) {
        vpDistMode = mode;
        document.getElementById('vpBtnDistCountry').classList.toggle('active', mode === 'country');
        document.getElementById('vpBtnDistUni').classList.toggle('active', mode === 'university');
        vpRenderCharts(vpGetCohortStudents());
    };

    window.vpToggleTheme = function() {
        const panel = document.getElementById('placements-panel');
        const icon = document.getElementById('vpThemeIcon');
        if (!panel) return;
        const dark = panel.classList.toggle('vp-dark');
        if (icon) icon.className = dark ? 'fa-solid fa-sun text-warning' : 'fa-solid fa-moon';
        localStorage.setItem('vp_placements_dark', dark ? '1' : '0');
        vpRenderCharts(vpGetCohortStudents());
    };

    window.vpAutoFillCountry = function(uniName) {
        const match = VP_UNIVERSITIES.find(u => u.name === uniName);
        const countrySel = document.getElementById('vpAddCountrySelect');
        if (match && countrySel) {
            countrySel.value = match.country;
        }
    };

    window.vpExportCsv = function() {
        const f = vpGetFilters();
        const params = new URLSearchParams({
            type: 'placements',
            search: f.search,
            university: f.university,
            country: f.country,
            intake: f.intake,
            status: f.status
        });
        window.open('export_csv.php?' + params.toString(), '_blank');
    };

    async function vpApiCall(payload) {
        const res = await fetch('placement_api.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...payload, csrf_token: VP_CSRF })
        });
        const data = await res.json();
        if (!res.ok || !data.success) {
            throw new Error(data.message || 'Operation failed');
        }
        return data;
    }

    window.vpSubmitAddStudent = async function(e) {
        e.preventDefault();
        const form = e.target;
        const alertBox = document.getElementById('vpAddFormAlert');
        const btn = document.getElementById('vpAddSubmitBtn');
        alertBox.classList.add('d-none');
        btn.disabled = true;

        try {
            const fd = new FormData(form);
            const payload = Object.fromEntries(fd.entries());
            payload.action = 'add_student';
            const data = await vpApiCall(payload);
            vpStudents.unshift(data.student);
            form.reset();
            const modalEl = document.getElementById('vpAddStudentModal');
            bootstrap.Modal.getOrCreateInstance(modalEl).hide();
            vpRenderAll();
        } catch (err) {
            alertBox.textContent = err.message;
            alertBox.classList.remove('d-none');
        } finally {
            btn.disabled = false;
        }
    };

    window.vpUpdateStatus = async function(id, newStatus) {
        try {
            const data = await vpApiCall({ action: 'update_status', id, status: newStatus });
            vpStudents = vpStudents.map(s => s.id === id ? data.student : s);
            vpRenderAll();
            if (window.vpCurrentDrawerId === id) {
                vpPopulateDrawer(data.student);
            }
        } catch (err) {
            alert(err.message);
            vpRenderAll();
        }
    };

    window.vpToggleDoc = async function(id, docName) {
        try {
            const data = await vpApiCall({ action: 'toggle_document', id, doc_name: docName });
            vpStudents = vpStudents.map(s => s.id === id ? data.student : s);
            if (window.vpCurrentDrawerId === id) {
                vpPopulateDrawer(data.student);
            }
        } catch (err) {
            alert(err.message);
        }
    };

    window.vpSubmitNote = async function(e) {
        e.preventDefault();
        const input = document.getElementById('vpDrawerNoteInput');
        const text = (input.value || '').trim();
        if (!text || !window.vpCurrentDrawerId) return;
        try {
            const data = await vpApiCall({ action: 'add_note', id: window.vpCurrentDrawerId, text });
            vpStudents = vpStudents.map(s => s.id === window.vpCurrentDrawerId ? data.student : s);
            input.value = '';
            vpPopulateDrawer(data.student);
            vpRenderStudentTable(vpGetTableStudents());
        } catch (err) {
            alert(err.message);
        }
    };

    window.vpDeleteStudent = async function(id, name) {
        if (!confirm(`Delete placement record for ${name}?`)) return;
        try {
            await vpApiCall({ action: 'delete_student', id });
            vpStudents = vpStudents.filter(s => s.id !== id);
            vpRenderAll();
        } catch (err) {
            alert(err.message);
        }
    };

    function vpPopulateDrawer(s) {
        window.vpCurrentDrawerId = s.id;
        document.getElementById('vpDrawerAvatar').textContent = vpInitials(s.full_name);
        document.getElementById('vpDrawerName').textContent = s.full_name;
        document.getElementById('vpDrawerCode').textContent = s.student_code;
        document.getElementById('vpDrawerCourse').textContent = `${s.course} • ${s.degree_level}`;
        document.getElementById('vpDrawerStatusSelect').value = s.status;

        // Pipeline Stepper
        const stepperEl = document.getElementById('vpDrawerStepper');
        if (s.status === 'Rejected') {
            stepperEl.innerHTML = '<div class="alert alert-danger py-2 px-3 small mb-0"><i class="fa-solid fa-circle-xmark me-1"></i> Application Rejected. Select another stage above to reopen.</div>';
        } else {
            const activeIdx = VP_PIPELINE.indexOf(s.status);
            stepperEl.innerHTML = `<div class="row g-1">${VP_PIPELINE.map((step, i) => {
                const done = i <= activeIdx;
                const curr = i === activeIdx;
                const color = curr ? '#4f46e5' : (done ? '#10b981' : '#cbd5e1');
                return `
                    <div class="col-2 text-center" style="cursor:pointer;" onclick="vpUpdateStatus(${s.id}, '${step}')">
                        <div class="vp-stepper-bar" style="background:${color};"></div>
                        <div class="mt-1 fw-semibold" style="font-size:0.62rem;color:${curr ? '#4f46e5' : (done ? '#334155' : '#94a3b8')};">${step.replace(' Received', '')}</div>
                    </div>
                `;
            }).join('')}</div>`;
        }

        // Profile Info Grid
        document.getElementById('vpDrawerProfileGrid').innerHTML = `
            <div class="col-6"><div class="p-2.5 rounded-3 border bg-white"><div class="text-muted" style="font-size:0.65rem;">FATHER NAME</div><div class="small fw-semibold text-truncate">${vpEsc(s.father_name || '—')}</div></div></div>
            <div class="col-6"><div class="p-2.5 rounded-3 border bg-white"><div class="text-muted" style="font-size:0.65rem;">MOTHER NAME</div><div class="small fw-semibold text-truncate">${vpEsc(s.mother_name || '—')}</div></div></div>
            <div class="col-6"><div class="p-2.5 rounded-3 border bg-white"><div class="text-muted" style="font-size:0.65rem;">DATE OF BIRTH</div><div class="small fw-semibold vp-tabular">${vpEsc(s.date_of_birth || '—')}</div></div></div>
            <div class="col-6"><div class="p-2.5 rounded-3 border bg-white"><div class="text-muted" style="font-size:0.65rem;">MOBILE NUMBER</div><div class="small fw-semibold vp-tabular">${vpEsc(s.phone)}</div></div></div>
            <div class="col-6"><div class="p-2.5 rounded-3 border bg-white"><div class="text-muted" style="font-size:0.65rem;">EMAIL ID</div><div class="small fw-semibold text-truncate">${vpEsc(s.email)}</div></div></div>
            <div class="col-6"><div class="p-2.5 rounded-3 border bg-white"><div class="text-muted" style="font-size:0.65rem;">SESSION / INTAKE</div><div class="small fw-semibold">${vpEsc(s.intake)} (${vpEsc(s.intake_month)})</div></div></div>
            <div class="col-12"><div class="p-2.5 rounded-3 border bg-white"><div class="text-muted" style="font-size:0.65rem;">ADDRESS</div><div class="small fw-semibold">${vpEsc(s.address || '—')}</div></div></div>
            <div class="col-6"><div class="p-2.5 rounded-3 border bg-white"><div class="text-muted" style="font-size:0.65rem;">UNIVERSITY / COLLEGE</div><div class="small fw-semibold text-truncate">${vpEsc(s.target_university)} (${vpEsc(s.country)})</div></div></div>
            <div class="col-6"><div class="p-2.5 rounded-3 border bg-white"><div class="text-muted" style="font-size:0.65rem;">COUNSELOR &amp; COMM.</div><div class="small fw-semibold">${vpEsc(s.counselor)} &bull; <span class="text-success">$${Number(s.commission_usd || 0).toLocaleString()}</span></div></div></div>
        `;

        // Document Checklist
        const docs = Object.entries(s.documents || {});
        const verified = docs.filter(([, v]) => v === 'Verified').length;
        const pct = docs.length ? Math.round((verified / docs.length) * 100) : 0;
        document.getElementById('vpDrawerDocProgressText').textContent = `${verified}/${docs.length} (${pct}%)`;
        document.getElementById('vpDrawerDocProgressBar').style.width = pct + '%';

        const docBadgeStyle = {
            Verified: 'bg-success-subtle text-success border-success-subtle',
            Pending: 'bg-warning-subtle text-warning-emphasis border-warning-subtle',
            Missing: 'bg-danger-subtle text-danger border-danger-subtle'
        };
        document.getElementById('vpDrawerDocList').innerHTML = docs.map(([k, v]) => `
            <div class="col-6">
                <button type="button" class="btn btn-light border w-100 d-flex justify-content-between align-items-center px-2.5 py-2" onclick="vpToggleDoc(${s.id}, '${vpEsc(k).replace(/'/g, "\\'")}')">
                    <span class="small fw-semibold">${vpEsc(k)}</span>
                    <span class="badge border ${docBadgeStyle[v] || docBadgeStyle.Pending}" style="font-size:0.65rem;">${vpEsc(v)}</span>
                </button>
            </div>
        `).join('');

        // Timeline
        const tl = s.timeline || [];
        document.getElementById('vpDrawerTimeline').innerHTML = tl.length === 0
            ? '<div class="text-muted small">No timeline events recorded.</div>'
            : tl.map(item => `
                <div class="vp-timeline-item">
                    <span class="vp-timeline-dot"></span>
                    <div class="d-flex justify-content-between align-items-center">
                        <strong class="small">${vpEsc(item.title)}</strong>
                        <span class="text-muted font-monospace" style="font-size:0.68rem;">${vpEsc(item.date)}</span>
                    </div>
                    <div class="text-muted small">${vpEsc(item.detail)}</div>
                </div>
            `).join('');

        // Notes
        const notes = s.notes || [];
        document.getElementById('vpDrawerNotesList').innerHTML = notes.length === 0
            ? '<div class="text-muted small text-center p-2 border rounded-3 border-dashed">No counselor notes added yet.</div>'
            : notes.map(n => `
                <div class="p-2.5 rounded-3 border bg-light">
                    <div class="d-flex justify-content-between align-items-center" style="font-size:0.72rem;">
                        <strong>${vpEsc(n.author)}</strong>
                        <span class="text-muted font-monospace">${vpEsc(n.date)}</span>
                    </div>
                    <div class="small mt-1">${vpEsc(n.text)}</div>
                </div>
            `).join('');
    }

    window.vpOpenDrawer = function(id) {
        const student = vpStudents.find(s => s.id === id);
        if (!student) return;
        vpPopulateDrawer(student);
        const drawerEl = document.getElementById('vpStudentDrawer');
        bootstrap.Offcanvas.getOrCreateInstance(drawerEl).show();
    };

    document.addEventListener('DOMContentLoaded', function() {
        if (localStorage.getItem('vp_placements_dark') === '1') {
            document.getElementById('placements-panel')?.classList.add('vp-dark');
            const icon = document.getElementById('vpThemeIcon');
            if (icon) icon.className = 'fa-solid fa-sun text-warning';
        }
        vpRenderAll();

        // Re-render charts smoothly when switching into the Placements tab
        const tabBtn = document.getElementById('placements-tab');
        if (tabBtn) {
            tabBtn.addEventListener('shown.bs.tab', function() {
                vpRenderCharts(vpGetCohortStudents());
            });
        }
    });
})();
</script>
