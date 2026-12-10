import { useState } from 'react';
import { Button, Select, SelectItem, TextInput, Tile } from '@carbon/react';
import './QuoteCalculator.scss';

const DEFAULT_COVERAGE_TYPES = [
  { label: 'Auto', baseRate: '45' },
  { label: 'Home', baseRate: '60' },
  { label: 'Renters', baseRate: '15' },
];

// PLACEHOLDER MATH ONLY — not an actuarial model and not a real quote.
// Estimate = base rate for the coverage type
//          + $0.40 per $1,000 of coverage
//          × 1.3 if age < 25, × 1.2 if age >= 65.
export function estimateMonthlyPremium({ baseRate, age, coverageAmount }) {
  const ageFactor = age < 25 ? 1.3 : age >= 65 ? 1.2 : 1;
  return (baseRate + (coverageAmount / 1000) * 0.4) * ageFactor;
}

let idCounter = 0;

export default function QuoteCalculator({
  heading = 'Estimate Your Premium',
  description = 'Answer a few questions to see a ballpark monthly price.',
  coverageTypes = DEFAULT_COVERAGE_TYPES,
  defaultCoverageAmount = '100000',
  ctaText = 'Calculate Estimate',
  disclaimer = 'Placeholder estimate for demonstration only. This is not a real quote and does not reflect actual rates.',
}) {
  const typeList = Array.isArray(coverageTypes) && coverageTypes.length ? coverageTypes : DEFAULT_COVERAGE_TYPES;
  const [uid] = useState(() => `quote-calc-${++idCounter}`);
  const [coverageType, setCoverageType] = useState(typeList[0]?.label ?? '');
  const [age, setAge] = useState('');
  const [zip, setZip] = useState('');
  const [coverageAmount, setCoverageAmount] = useState(String(defaultCoverageAmount ?? ''));
  const [errors, setErrors] = useState({});
  const [estimate, setEstimate] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    const ageNum = Number(age);
    const amountNum = Number(coverageAmount);
    const nextErrors = {};
    if (!Number.isInteger(ageNum) || ageNum < 16 || ageNum > 110) {
      nextErrors.age = 'Enter an age between 16 and 110.';
    }
    if (!/^\d{5}$/.test(zip.trim())) {
      nextErrors.zip = 'Enter a 5-digit ZIP code.';
    }
    if (!Number.isFinite(amountNum) || amountNum < 1000) {
      nextErrors.coverageAmount = 'Enter a coverage amount of at least $1,000.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setEstimate(null);
      return;
    }
    const selected = typeList.find((type) => type.label === coverageType) ?? typeList[0];
    setEstimate(
      estimateMonthlyPremium({
        baseRate: Number(selected?.baseRate) || 0,
        age: ageNum,
        coverageAmount: amountNum,
      }),
    );
  };

  return (
    <Tile className="builder-quote-calculator">
      {heading && <h2 className="builder-quote-calculator__heading">{heading}</h2>}
      {description && <p className="builder-quote-calculator__description">{description}</p>}
      <form className="builder-quote-calculator__form" onSubmit={handleSubmit} noValidate>
        <Select
          id={`${uid}-type`}
          labelText="Coverage type"
          value={coverageType}
          onChange={(event) => setCoverageType(event.target.value)}
        >
          {typeList.map((type, index) => (
            <SelectItem key={index} value={type.label} text={type.label} />
          ))}
        </Select>
        <TextInput
          id={`${uid}-age`}
          labelText="Age"
          inputMode="numeric"
          value={age}
          onChange={(event) => setAge(event.target.value)}
          invalid={Boolean(errors.age)}
          invalidText={errors.age}
        />
        <TextInput
          id={`${uid}-zip`}
          labelText="ZIP code"
          inputMode="numeric"
          maxLength={5}
          value={zip}
          onChange={(event) => setZip(event.target.value)}
          invalid={Boolean(errors.zip)}
          invalidText={errors.zip}
        />
        <TextInput
          id={`${uid}-amount`}
          labelText="Coverage amount ($)"
          inputMode="numeric"
          value={coverageAmount}
          onChange={(event) => setCoverageAmount(event.target.value)}
          invalid={Boolean(errors.coverageAmount)}
          invalidText={errors.coverageAmount}
        />
        <div className="builder-quote-calculator__actions">
          <Button type="submit" kind="primary">
            {ctaText}
          </Button>
        </div>
      </form>

      <div className="builder-quote-calculator__result" aria-live="polite">
        {estimate !== null && (
          <>
            <span className="builder-quote-calculator__result-label">Estimated monthly premium</span>
            <span className="builder-quote-calculator__result-value">
              ${estimate.toFixed(2)}
              <span className="builder-quote-calculator__result-suffix">/mo</span>
            </span>
          </>
        )}
      </div>
      {disclaimer && <p className="builder-quote-calculator__disclaimer">{disclaimer}</p>}
    </Tile>
  );
}
