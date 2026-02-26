const fs = require('fs');
const path = require('path');

const contentDir = path.join(__dirname, 'content');

function readJSON(relPath) {
  return JSON.parse(fs.readFileSync(path.join(contentDir, relPath), 'utf8'));
}

// Recursively replace all {placeholder} strings in any value (string, array, object)
function replacePlaceholders(obj, vars) {
  if (typeof obj === 'string') {
    return obj.replace(/\{(\w+)\}/g, (_, key) => vars[key] !== undefined ? vars[key] : `{${key}}`);
  }
  if (Array.isArray(obj)) {
    return obj.map(item => replacePlaceholders(item, vars));
  }
  if (obj !== null && typeof obj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      out[k] = replacePlaceholders(v, vars);
    }
    return out;
  }
  return obj;
}

function buildPersonData(P) {
  // Load all content files
  const lifePaths = readJSON('life-path.json');
  const expressions = readJSON('expression.json');
  const soulUrges = readJSON('soul-urge.json');
  const birthdays = readJSON('birthday.json');
  const personalities = readJSON('personality.json');
  const maturities = readJSON('maturity.json');
  const personalYears = readJSON('personal-year.json');
  const lpSuCombos = readJSON('combos/lp-su.json');
  const lpExprCombos = readJSON('combos/lp-expr.json');
  const bdayMatCombos = readJSON('combos/birthday-maturity.json');
  const suPersCombos = readJSON('combos/su-personality.json');

  // Look up raw content by number values
  function lookup(data, key, label) {
    const entry = data[String(key)];
    if (!entry) throw new Error(`Missing content for ${label} = ${key}. Valid keys: ${Object.keys(data).join(', ')}`);
    return entry;
  }

  const lp = lookup(lifePaths, P.numbers.lifePath, 'Life Path');
  const expr = lookup(expressions, P.numbers.expression, 'Expression');
  const su = lookup(soulUrges, P.numbers.soulUrge, 'Soul Urge');
  const bday = lookup(birthdays, P.numbers.birthday, 'Birthday');
  const pers = lookup(personalities, P.numbers.personality, 'Personality');
  const mat = lookup(maturities, P.numbers.maturity, 'Maturity');
  const py = lookup(personalYears, P.personalYear, 'Personal Year');

  const lpSu = lookup(lpSuCombos, `${P.numbers.lifePath}-${P.numbers.soulUrge}`, 'LP+SU combo');
  const lpExpr = lookup(lpExprCombos, `${P.numbers.lifePath}-${P.numbers.expression}`, 'LP+Expr combo');
  const bdayMat = lookup(bdayMatCombos, `${P.numbers.birthday}-${P.numbers.maturity}`, 'Birthday+Maturity combo');
  const suPers = lookup(suPersCombos, `${P.numbers.soulUrge}-${P.numbers.personality}`, 'SU+Personality combo');

  // Build placeholder variables
  const vars = {
    firstName: P.firstName,
    birthDate: P.birthDate,
    lpValue: String(P.numbers.lifePath),
    lpName: lp.name,
    exprValue: String(P.numbers.expression),
    exprName: expr.name,
    suValue: String(P.numbers.soulUrge),
    suName: su.name,
    bdayValue: String(P.numbers.birthday),
    bdayName: bday.name,
    persValue: String(P.numbers.personality),
    persName: pers.name,
    matValue: String(P.numbers.maturity),
    matName: mat.name,
    pyValue: String(P.personalYear),
    pyName: py.name,
    archetype: lpSu.archetype,
    element: lp.element,
  };

  // Replace placeholders in all content and assemble D object
  const D = {
    // Person info
    firstName: P.firstName,
    birthDate: P.birthDate,

    // Core numbers with resolved content
    lifePath: {
      value: P.numbers.lifePath,
      ...replacePlaceholders(lp, vars),
    },
    expression: {
      value: P.numbers.expression,
      ...replacePlaceholders(expr, vars),
    },
    soulUrge: {
      value: P.numbers.soulUrge,
      ...replacePlaceholders(su, vars),
    },
    birthday: {
      value: P.numbers.birthday,
      ...replacePlaceholders(bday, vars),
    },
    personality: {
      value: P.numbers.personality,
      ...replacePlaceholders(pers, vars),
    },
    maturity: {
      value: P.numbers.maturity,
      ...replacePlaceholders(mat, vars),
    },
    personalYear: {
      value: P.personalYear,
      ...replacePlaceholders(py, vars),
    },

    // Combo content
    combo: replacePlaceholders(lpSu, vars),
    lpExpr: replacePlaceholders(lpExpr, vars),
    bdayMat: replacePlaceholders(bdayMat, vars),
    suPers: replacePlaceholders(suPers, vars),
  };

  return D;
}

module.exports = { buildPersonData };
