const { execSync } = require('child_process');
const out = execSync('gh api "repos/AkashMagare/hourplanner/commits?per_page=3"', { encoding: 'utf8' });
const j = JSON.parse(out);
console.log(j.map(c => c.sha.slice(0, 7) + ' ' + c.commit.message).join('\n'));
