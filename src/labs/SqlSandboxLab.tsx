import React, { useMemo, useState } from 'react';
import { Play } from 'lucide-react';

interface Row { [key: string]: string | number | null }

const STUDENTS: Row[] = [
  { sid: 1, name: 'Aarav', dept: 'DS', gpa: 9.1 },
  { sid: 2, name: 'Diya', dept: 'AI', gpa: 8.6 },
  { sid: 3, name: 'Kabir', dept: 'DS', gpa: 7.4 },
  { sid: 4, name: 'Meera', dept: 'CS', gpa: 9.5 },
  { sid: 5, name: 'Rohan', dept: 'AI', gpa: 8.2 },
  { sid: 6, name: 'Sana', dept: 'DS', gpa: 8.9 },
];

const ENROLLMENTS: Row[] = [
  { sid: 1, course: 'ML', score: 92 },
  { sid: 1, course: 'DBMS', score: 88 },
  { sid: 2, course: 'ML', score: 85 },
  { sid: 2, course: 'AI', score: 91 },
  { sid: 3, course: 'DBMS', score: 70 },
  { sid: 4, course: 'ML', score: 96 },
  { sid: 4, course: 'AI', score: 94 },
  { sid: 5, course: 'AI', score: 78 },
  { sid: 6, course: 'ML', score: 90 },
];

const PRESET_QUERIES = [
  { label: 'All DS Students', sql: 'SELECT sid, name, gpa FROM students WHERE dept = DS ORDER BY gpa DESC' },
  { label: 'High GPA > 8.5', sql: 'SELECT name, dept, gpa FROM students WHERE gpa > 8.5 ORDER BY gpa DESC' },
  { label: 'GROUP BY Dept', sql: 'SELECT dept, COUNT(*) AS cnt, AVG(gpa) AS avg_gpa FROM students GROUP BY dept' },
  { label: 'JOIN Enrollments', sql: 'SELECT name, dept, course, score FROM students JOIN enrollments ON sid WHERE score >= 88 ORDER BY score DESC' },
  { label: 'Course Stats', sql: 'SELECT course, COUNT(*) AS enrolled, AVG(score) AS avg_score FROM enrollments GROUP BY course' },
];

function evalCondition(row: Row, whereClause: string): boolean {
  const parts = whereClause.split(/\s+AND\s+/i);
  return parts.every((part) => {
    const m = part.trim().match(/^(\w+)\s*(>=|<=|!=|=|>|<)\s*'?([^']+?)'?$/);
    if (!m) return true;
    const [, col, op, rawVal] = m;
    const lhs = row[col];
    if (lhs === undefined || lhs === null) return false;
    const numVal = Number(rawVal);
    const rhs = !Number.isNaN(numVal) && rawVal !== '' ? numVal : rawVal;
    switch (op) {
      case '=': return String(lhs).toLowerCase() === String(rhs).toLowerCase();
      case '!=': return String(lhs).toLowerCase() !== String(rhs).toLowerCase();
      case '>': return Number(lhs) > Number(rhs);
      case '<': return Number(lhs) < Number(rhs);
      case '>=': return Number(lhs) >= Number(rhs);
      case '<=': return Number(lhs) <= Number(rhs);
      default: return true;
    }
  });
}

function runMiniSql(query: string): { cols: string[]; rows: Row[]; error?: string } {
  try {
    const clean = query.trim().replace(/;$/, '').replace(/\s+/g, ' ');
    const selMatch = clean.match(/^SELECT\s+(.+?)\s+FROM\s+(\w+)(?:\s+JOIN\s+(\w+)(?:\s+ON\s+(\w+))?)?(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+(\w+))?(?:\s+ORDER\s+BY\s+(\w+)(?:\s+(ASC|DESC))?)?$/i);
    if (!selMatch) {
      return { cols: [], rows: [], error: 'Supported syntax: SELECT cols FROM table [JOIN table2 ON key] [WHERE cond] [GROUP BY col] [ORDER BY col ASC|DESC]' };
    }
    const [, colsRaw, table1, table2, joinKey, whereRaw, groupByCol, orderCol, orderDir] = selMatch;
    const t1 = table1.toLowerCase() === 'students' ? STUDENTS : table1.toLowerCase() === 'enrollments' ? ENROLLMENTS : null;
    if (!t1) return { cols: [], rows: [], error: `Unknown table "${table1}". Use "students" or "enrollments".` };

    let data: Row[] = t1.map((r) => ({ ...r }));
    if (table2) {
      const t2 = table2.toLowerCase() === 'students' ? STUDENTS : table2.toLowerCase() === 'enrollments' ? ENROLLMENTS : null;
      if (!t2) return { cols: [], rows: [], error: `Unknown table "${table2}".` };
      const key = joinKey || 'sid';
      const joined: Row[] = [];
      for (const a of data) {
        for (const b of t2) {
          if (a[key] === b[key]) joined.push({ ...a, ...b });
        }
      }
      data = joined;
    }

    if (whereRaw) data = data.filter((r) => evalCondition(r, whereRaw));

    if (groupByCol) {
      const groups = new Map<string, Row[]>();
      for (const r of data) {
        const k = String(r[groupByCol]);
        if (!groups.has(k)) groups.set(k, []);
        groups.get(k)!.push(r);
      }
      const exprs = colsRaw.split(',').map((s) => s.trim());
      const outRows: Row[] = [];
      const outCols: string[] = [];
      for (const [gKey, grp] of groups.entries()) {
        const out: Row = {};
        exprs.forEach((ex) => {
          const aliasM = ex.match(/^(.+?)(?:\s+AS\s+(\w+))?$/i);
          const expr = aliasM ? aliasM[1].trim() : ex;
          const alias = aliasM && aliasM[2] ? aliasM[2] : expr;
          if (!outCols.includes(alias)) outCols.push(alias);
          const aggM = expr.match(/^(COUNT|AVG|SUM|MIN|MAX)\((\*|\w+)\)$/i);
          if (aggM) {
            const fn = aggM[1].toUpperCase();
            const col = aggM[2];
            if (fn === 'COUNT') out[alias] = grp.length;
            else {
              const vals = grp.map((r) => Number(r[col])).filter((v) => !Number.isNaN(v));
              if (fn === 'SUM') out[alias] = vals.reduce((s, v) => s + v, 0);
              if (fn === 'AVG') out[alias] = vals.length ? Number((vals.reduce((s, v) => s + v, 0) / vals.length).toFixed(2)) : 0;
              if (fn === 'MIN') out[alias] = vals.length ? Math.min(...vals) : 0;
              if (fn === 'MAX') out[alias] = vals.length ? Math.max(...vals) : 0;
            }
          } else {
            out[alias] = gKey;
          }
        });
        outRows.push(out);
      }
      return { cols: outCols, rows: outRows };
    }

    if (orderCol) {
      const desc = orderDir?.toUpperCase() === 'DESC';
      data.sort((a, b) => {
        const av = a[orderCol], bv = b[orderCol];
        const cmp = typeof av === 'number' && typeof bv === 'number' ? av - bv : String(av).localeCompare(String(bv));
        return desc ? -cmp : cmp;
      });
    }

    const cols = colsRaw.trim() === '*' ? (data[0] ? Object.keys(data[0]) : []) : colsRaw.split(',').map((s) => s.trim());
    const projected = data.map((r) => {
      const o: Row = {};
      cols.forEach((c) => { o[c] = r[c] ?? 'NULL'; });
      return o;
    });
    return { cols, rows: projected };
  } catch (e) {
    return { cols: [], rows: [], error: String(e) };
  }
}

export const SqlSandboxLab: React.FC = () => {
  const [query, setQuery] = useState(PRESET_QUERIES[0].sql);
  const [activeSql, setActiveSql] = useState(PRESET_QUERIES[0].sql);

  const result = useMemo(() => runMiniSql(activeSql), [activeSql]);

  return (
    <div>
      <div style={{ fontSize: 12.5, color: 'var(--text-muted)', marginBottom: 10 }}>
        Available tables: <code className="inline-code">students(sid, name, dept, gpa)</code> ·{' '}
        <code className="inline-code">enrollments(sid, course, score)</code>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
        {PRESET_QUERIES.map((p) => (
          <button
            key={p.label}
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => { setQuery(p.sql); setActiveSql(p.sql); }}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          rows={2}
          style={{
            flex: 1,
            minWidth: 260,
            fontFamily: 'var(--font-mono)',
            fontSize: 13,
            padding: '10px 12px',
            borderRadius: 9,
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-subtle)',
            resize: 'vertical',
          }}
        />
        <button type="button" className="btn btn-primary" onClick={() => setActiveSql(query)}>
          <Play size={15} /> Run SQL
        </button>
      </div>

      {result.error ? (
        <div className="callout callout-trap" style={{ margin: 0 }}>{result.error}</div>
      ) : (
        <div className="data-table-wrap" style={{ margin: 0 }}>
          <table className="data-table">
            <thead>
              <tr>{result.cols.map((c) => <th key={c}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {result.rows.length === 0 ? (
                <tr><td colSpan={Math.max(1, result.cols.length)} style={{ textAlign: 'center', color: 'var(--text-muted)' }}>0 rows returned</td></tr>
              ) : (
                result.rows.map((r, i) => (
                  <tr key={i}>
                    {result.cols.map((c) => <td key={c}>{String(r[c] ?? 'NULL')}</td>)}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>
        Returned <strong>{result.rows.length}</strong> row(s).
      </div>
    </div>
  );
};
