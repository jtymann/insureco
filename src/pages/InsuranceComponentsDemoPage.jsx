import PolicyCard from '../components/builder/PolicyCard';
import CoverageComparisonTable from '../components/builder/CoverageComparisonTable';
import QuoteCalculator from '../components/builder/QuoteCalculator';
import ClaimsProcessTimeline from '../components/builder/ClaimsProcessTimeline';
import AgentContactCard from '../components/builder/AgentContactCard';
import FaqAccordion from '../components/builder/FaqAccordion';
import './InsuranceComponentsDemoPage.scss';

export default function InsuranceComponentsDemoPage() {
  return (
    <div className="insurance-demo">
      <header className="insurance-demo__header">
        <h1>Insurance Components</h1>
        <p>
          Preview of the six reusable Builder components. Each one is also registered with Builder
          for use in the Visual Editor.
        </p>
      </header>

      <section className="insurance-demo__section" aria-labelledby="demo-policy-cards">
        <h2 id="demo-policy-cards">PolicyCard</h2>
        <div className="insurance-demo__cards">
          <PolicyCard
            planName="Basic"
            pricePerMonth="49"
            description="Essential protection for budget-conscious drivers."
            features={[{ text: 'Liability coverage' }, { text: 'Uninsured motorist' }]}
            ctaText="Choose Basic"
          />
          <PolicyCard
            planName="Standard"
            pricePerMonth="89"
            description="Our most popular balance of coverage and price."
            features={[
              { text: 'Everything in Basic' },
              { text: 'Collision and comprehensive' },
              { text: '24/7 roadside assistance' },
            ]}
            ctaText="Choose Standard"
            highlighted
          />
          <PolicyCard
            planName="Premium"
            pricePerMonth="129"
            description="Maximum coverage with the lowest deductibles."
            features={[
              { text: 'Everything in Standard' },
              { text: 'Rental car reimbursement' },
              { text: 'New car replacement' },
            ]}
            ctaText="Choose Premium"
          />
        </div>
      </section>

      <section className="insurance-demo__section" aria-labelledby="demo-comparison">
        <h2 id="demo-comparison">CoverageComparisonTable</h2>
        <CoverageComparisonTable />
      </section>

      <section className="insurance-demo__section" aria-labelledby="demo-quote">
        <h2 id="demo-quote">QuoteCalculator</h2>
        <QuoteCalculator />
      </section>

      <section className="insurance-demo__section" aria-labelledby="demo-timeline">
        <h2 id="demo-timeline">ClaimsProcessTimeline</h2>
        <ClaimsProcessTimeline />
      </section>

      <section className="insurance-demo__section" aria-labelledby="demo-agent">
        <h2 id="demo-agent">AgentContactCard</h2>
        <AgentContactCard />
      </section>

      <section className="insurance-demo__section" aria-labelledby="demo-faq">
        <h2 id="demo-faq">FaqAccordion (one open at a time)</h2>
        <FaqAccordion singleOpen />
      </section>
    </div>
  );
}
