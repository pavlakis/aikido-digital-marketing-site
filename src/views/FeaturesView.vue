<template>
  <div class="page-content">
    <section class="features-section" role="region" aria-labelledby="all-features-heading">
      <div class="container">
        <div class="text-center mb-5">
          <h1 id="all-features-heading" class="display-4 fw-bold text-dark mb-3">One Platform for Your Entire Aikido Organisation</h1>
          <p class="lead text-muted" style="max-width: 800px; margin: 0 auto;">
            Manage membership renewals, grading, attendance and reporting across your dojos, association or governing body.
          </p>
        </div>

        <FeatureLinks />
        <div class="row g-4 mb-5">
          <div class="col-lg-6">
            <div class="feature-card text-start">
              <div class="feature-icon"><i class="fas fa-users" aria-hidden="true"></i></div>
              <h2 id="membership-management" tabindex="-1" class="h4 fw-bold mb-3">Members and renewals</h2>
              <p>Members receive an expiry reminder, renew online and get a membership certificate.</p>
              <p class="mb-0">Registrars can check a member’s profile, membership status and expiry date in the same record, from their first online application through each renewal.</p>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="feature-card text-start">
              <div class="feature-icon"><i class="fas fa-sitemap" aria-hidden="true"></i></div>
              <h2 id="organisation-management" tabindex="-1" class="h4 fw-bold mb-3">Dojos &amp; Organisation Structure</h2>
              <p>Most Aikido associations aren't a single club — they're made up of affiliated dojos, each with their own venues, class schedules and instructor appointments, sitting within a wider regional or national structure.</p>
              <p class="mb-0">Members belong to dojos within a region or association. Your association can manage its records independently and include a national governing body if it has that affiliation.</p>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="feature-card text-start">
              <div class="feature-icon"><i class="fas fa-graduation-cap" aria-hidden="true"></i></div>
              <h2 id="grading-management" tabindex="-1" class="h4 fw-bold mb-3">Grades &amp; Instructor Records</h2>
              <p>Keep a complete, verifiable grading history for every member — Kyu and Dan grades, teaching titles and instructor appointments by dojo — with grade certificates generated digitally rather than issued by hand.</p>
              <p class="mb-0">When a member moves dojos, transfers to another association, or an instructor takes on a new appointment, their record moves with them.</p>
              <router-link class="d-inline-block mt-3" to="/whats-new/grading-authority">See how grading authority works</router-link>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="feature-card text-start">
              <div class="feature-icon"><i class="fas fa-clipboard-check" aria-hidden="true"></i></div>
              <h2 id="attendance" tabindex="-1" class="h4 fw-bold mb-3">Attendance</h2>
              <p>Members check in on their phones and the dojo confirms who trained. Parents can check in children who attend the same class together.</p>
              <p class="mb-0">Instructors and administrators can use the verified attendance history for gradings, insurance queries and reporting.</p>
              <router-link class="d-inline-block mt-3" to="/whats-new/attendance-register">Follow a class check-in</router-link>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="feature-card text-start">
              <div class="feature-icon"><i class="fas fa-file-contract" aria-hidden="true"></i></div>
              <h2 class="h4 fw-bold mb-3">Documentation &amp; Insurance</h2>
              <p>Membership documentation, instructor documentation and venue insurance documentation are generated and stored digitally, so the right paperwork is ready whenever it's needed — for a member, an instructor, or an insurer.</p>
              <p class="mb-0">Certificates and records are produced automatically as part of the normal membership and grading process, rather than as separate admin tasks.</p>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="feature-card text-start">
              <div class="feature-icon"><i class="fas fa-users-cog" aria-hidden="true"></i></div>
              <h2 class="h4 fw-bold mb-3">Roles &amp; Permissions</h2>
              <p>Registrars, organisation administrators, grade administrators, technical administrators, chairs, instructors and governing-body roles all have different responsibilities — and AikidoDigital gives each of them access appropriate to their role, no more and no less.</p>
              <p class="mb-0">Organisation registrars retain proper control over their members' data at all times.</p>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="feature-card text-start">
              <div class="feature-icon"><i class="fas fa-shield-alt" aria-hidden="true"></i></div>
              <h2 class="h4 fw-bold mb-3">Security &amp; Auditability</h2>
              <p>Two-factor authentication and account protection help keep organisation data secure, while administrative audit logs give organisations visibility over changes made within the system.</p>
              <p class="mb-0">These controls are particularly important for organisations handling member and junior/child data, and are built into AikidoDigital as standard.</p>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="feature-card text-start">
              <div class="feature-icon"><i class="fas fa-chart-bar" aria-hidden="true"></i></div>
              <h2 id="reporting" tabindex="-1" class="h4 fw-bold mb-3">Reporting &amp; Insights</h2>
              <p>Generate membership reports, grade reports, organisation statistics, and insurance or compliance reporting for committee meetings, AGMs or a governing-body return.</p>
              <p class="mb-0">Reporting is privacy-conscious by design: organisations get aggregated information by default, with controlled workflows for accessing more detailed data where appropriate.</p>
            </div>
          </div>

          <div class="col-lg-6">
            <div class="feature-card text-start">
              <div class="feature-icon"><i class="fas fa-puzzle-piece" aria-hidden="true"></i></div>
              <h2 class="h4 fw-bold mb-3">Marketplace</h2>
              <p>As your organisation's requirements grow, AikidoDigital's modular Marketplace lets you activate additional functionality when you need it, rather than paying for capability you don't.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    <OrganisationEnquiry />
  </div>
</template>

<script>
import FeatureLinks from '../components/FeatureLinks.vue'
import OrganisationEnquiry from '../components/OrganisationEnquiry.vue'
export default { name: 'FeaturesView', components: { FeatureLinks, OrganisationEnquiry } }
</script>

<style scoped>
.page-content {
  padding-top: 0;
}
</style>
