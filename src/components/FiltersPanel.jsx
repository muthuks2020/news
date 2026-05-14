import React from 'react';
import { validateDateRange } from '../utils/validation';

export function FiltersPanel({ filters, onUpdate, onClear }) {
  const dateError = validateDateRange(filters.dateFrom, filters.dateTo);

  return (
    <div className="arb-filters">
      <div className="arb-filters__header">
        <h3>▼ Filters <span style={{fontWeight:400,color:'var(--arb-text-faint)',fontSize:'.75rem'}}>narrow results</span></h3>
        <button className="arb-btn arb-btn--ghost arb-btn--sm" onClick={onClear}>Clear</button>
      </div>
      <div className="arb-filters__body">
        <div className="arb-field">
          <label htmlFor="f-dateFrom">Date From</label>
          <input id="f-dateFrom" type="date" className="arb-input" value={filters.dateFrom} onChange={e => onUpdate('dateFrom', e.target.value)} />
        </div>
        <div className="arb-field">
          <label htmlFor="f-dateTo">Date To</label>
          <input id="f-dateTo" type="date" className={`arb-input${dateError ? ' arb-input--error' : ''}`} value={filters.dateTo} onChange={e => onUpdate('dateTo', e.target.value)} />
          {dateError && <span className="arb-field-error">{dateError}</span>}
        </div>
        <div className="arb-field">
          <label htmlFor="f-category">Category</label>
          <select id="f-category" className="arb-select" value={filters.category} onChange={e => onUpdate('category', e.target.value)}>
            <option value="">All Categories</option>
            <option value="retail">Retail</option>
            <option value="wholesale">Wholesale</option>
            <option value="export">Export</option>
          </select>
        </div>
        <div className="arb-field">
          <label htmlFor="f-status">Status</label>
          <select id="f-status" className="arb-select" value={filters.status} onChange={e => onUpdate('status', e.target.value)}>
            <option value="">All Statuses</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="pending">Pending</option>
          </select>
        </div>
        <div className="arb-field">
          <label htmlFor="f-region">Region</label>
          <select id="f-region" className="arb-select" value={filters.region} onChange={e => onUpdate('region', e.target.value)}>
            <option value="">All Regions</option>
            <option value="north">North</option>
            <option value="south">South</option>
            <option value="east">East</option>
            <option value="west">West</option>
          </select>
        </div>
        <div className="arb-field">
          <label htmlFor="f-rowLimit">Row Limit</label>
          <div className="arb-row-limit">
            {['all','100','500','1000'].map(val => (
              <label key={val}>
                <input type="radio" name="rowLimit" value={val} checked={filters.rowLimit === val} onChange={() => onUpdate('rowLimit', val)} />
                {val === 'all' ? 'All Rows' : `Top ${val}`}
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
