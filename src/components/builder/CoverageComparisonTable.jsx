import {
  Table,
  TableHead,
  TableRow,
  TableHeader,
  TableBody,
  TableCell,
} from '@carbon/react';
import { Checkmark, Close } from '@carbon/icons-react';
import './CoverageComparisonTable.scss';

const DEFAULT_PLANS = [
  { name: 'Basic', highlighted: false },
  { name: 'Standard', highlighted: true },
  { name: 'Premium', highlighted: false },
];

const DEFAULT_ROWS = [
  { label: 'Liability coverage', values: 'yes, yes, yes' },
  { label: 'Collision coverage', values: 'no, yes, yes' },
  { label: 'Roadside assistance', values: 'no, yes, yes' },
  { label: 'Deductible', values: '$1,000, $500, $250' },
  { label: 'Rental car reimbursement', values: 'no, no, yes' },
];

const YES = ['yes', 'y', 'true', 'check', 'included', '✓'];
const NO = ['no', 'n', 'false', 'cross', 'none', 'excluded', '✗', '-', '—'];

function renderValue(raw) {
  const value = (raw ?? '').trim();
  const lower = value.toLowerCase();
  if (YES.includes(lower)) {
    return (
      <span className="builder-coverage-table__icon builder-coverage-table__icon--yes">
        <Checkmark size={20} aria-hidden="true" />
        <span className="builder-coverage-table__sr-only">Included</span>
      </span>
    );
  }
  if (NO.includes(lower)) {
    return (
      <span className="builder-coverage-table__icon builder-coverage-table__icon--no">
        <Close size={20} aria-hidden="true" />
        <span className="builder-coverage-table__sr-only">Not included</span>
      </span>
    );
  }
  return value;
}

export default function CoverageComparisonTable({
  heading = 'Compare Coverage',
  plans = DEFAULT_PLANS,
  rows = DEFAULT_ROWS,
  featureColumnLabel = 'Coverage',
}) {
  const planList = Array.isArray(plans) ? plans : [];
  const rowList = Array.isArray(rows) ? rows : [];

  return (
    <section className="builder-coverage-table">
      {heading && <h2 className="builder-coverage-table__heading">{heading}</h2>}
      <div
        className="builder-coverage-table__scroll"
        role="region"
        aria-label={heading || 'Coverage comparison'}
        tabIndex={0}
      >
        <Table className="builder-coverage-table__table">
          <TableHead>
            <TableRow>
              <TableHeader>{featureColumnLabel}</TableHeader>
              {planList.map((plan, index) => (
                <TableHeader
                  key={index}
                  className={plan?.highlighted ? 'builder-coverage-table__plan--highlighted' : ''}
                >
                  {plan?.name}
                </TableHeader>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {rowList.map((row, rowIndex) => {
              const values = (row?.values ?? '').split(',');
              return (
                <TableRow key={rowIndex}>
                  <TableCell className="builder-coverage-table__label">{row?.label}</TableCell>
                  {planList.map((plan, planIndex) => (
                    <TableCell
                      key={planIndex}
                      className={plan?.highlighted ? 'builder-coverage-table__plan--highlighted' : ''}
                    >
                      {renderValue(values[planIndex])}
                    </TableCell>
                  ))}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
