const t = require('tap')
const fixture = require('../fixtures/index.js')
const chalk = require('../fixtures/chalk')
const Report = require('../..')
const install = require('../../lib/reporters/install.js')

t.formatSnapshot = ({ report, exitCode }) => `${report}\nexitCode=${exitCode}`

t.test('summary includes info severity alone and alongside other severities', async t => {
  const { noColor } = await chalk()
  const summary = vulnerabilities => install.summary({
    vulnerabilities: {},
    metadata: { vulnerabilities },
  }, { chalk: noColor })

  t.equal(summary({ info: 1, low: 0, total: 1 }), '1 info severity vulnerability')
  t.equal(summary({ info: 1, low: 2, total: 3 }), '3 vulnerabilities (1 info, 2 low)')
})

for (const f of fixture.files) {
  t.test(f, async t => {
    const data = fixture(f)
    const { color, noColor } = await chalk()
    t.matchSnapshot({ report: install.summary(data, { chalk: color }) }, 'summary color')
    t.matchSnapshot({ report: install.summary(data, { chalk: noColor }) }, 'summary no color')
    t.matchSnapshot(Report(data, { reporter: 'install', chalk: color }), 'default settings')
    t.matchSnapshot(Report(data, { reporter: 'install', chalk: noColor }), 'no color')
    t.end()
  })
}
