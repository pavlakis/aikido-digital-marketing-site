import assert from 'node:assert/strict'

export async function checkPricing(tab) {
  const pricingUrl = 'http://127.0.0.1:5173/pricing'
  await tab.goto(pricingUrl, { waitUntil: 'networkidle0' })
  assert.equal(await tab.$$eval('nav a[href="/pricing"][aria-current="page"]', links => links.length), 2)
  const cards = await tab.$$eval('.plan', nodes => nodes.map(node => [
    node.querySelector('h3').textContent, node.querySelector('.amount').textContent.trim(),
    node.querySelector('a').getAttribute('href')
  ]))
  assert.deepEqual(cards, [
    ['Organisation', '£200 per year', '/contact?topic=organisation'],
    ['Organisation with Affiliates', '£350 per year', '/contact?topic=organisation-with-affiliates'],
    ['Umbrella Organisation or Governing Body', 'Bespoke pricing', '/contact?topic=umbrella-organisation']
  ])
  const branches = await tab.$$eval('.tree', trees => trees.map(tree =>
    [...tree.querySelectorAll('li')].filter(node => !node.querySelector('ul')).map(leaf => {
      const path = []
      for (let node = leaf; node; node = node.parentElement.closest('li')) {
        path.unshift(node.firstElementChild.textContent)
      }
      return path.join('/')
    })
  ))
  const direct = 'Organisation/Dojo/Members'
  const affiliate = 'Organisation/Affiliate/Dojo/Members'
  const umbrella = cards[2][0] + '/Organisation '
  assert.deepEqual(branches, [
    [direct, direct, direct], [direct, affiliate, affiliate, affiliate],
    ['A/Dojo/Members', 'A/Dojo/Members', 'B/Dojo/Members', 'B/Affiliate/Dojo/Members'].map(path => umbrella + path)
  ])
  assert.deepEqual(await tab.$$eval('.comparison tbody tr', rows =>
    rows.map(row => [...row.cells].map(cell => cell.textContent).join('|'))
  ), [
    'Annual subscription|£200|£350|Bespoke pricing', 'Organisational structure|Single-tier|Multi-tier|Multi-organisation',
    'Organisations|1|1|2 or more', 'Dojos|Multiple|Multiple|Multiple', 'Members|Up to 500|Up to 500|Tailored',
    'Affiliates|Not applicable|Up to 5|Tailored', 'Affiliate administration|No|Yes|Supported',
    'Multi-organisation oversight|No|No|Yes', 'Managed onboarding|Yes|Yes|Yes'
  ])
  const positions = () => tab.$$eval('.plan', nodes => nodes.map(node => Math.round(node.getBoundingClientRect().top)))
  assert.equal(new Set(await positions()).size, 1, 'All desktop cards share a row')
  await tab.screenshot({ path: '/tmp/aikido-pricing-desktop.png' })
  await tab.setViewport({ width: 320, height: 800 })
  assert.equal(new Set(await positions()).size, 3, 'Cards stack on phones')
  assert(await tab.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await tab.focus('.comparison')
  await tab.keyboard.press('ArrowRight')
  await tab.waitForFunction(() => document.querySelector('.comparison').scrollLeft > 0)
  await tab.focus('.faq summary')
  await tab.keyboard.press('Enter')
  assert(await tab.$eval('.faq details', item => item.open))
  const clickLink = async selector => {
    await tab.$eval(selector, link => link.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await tab.click(selector)
  }
  for (const [title, , href] of cards) {
    await clickLink(`main a[href="${href}"]`)
    await tab.waitForSelector('#contact-message')
    assert.equal(new URL(tab.url()).pathname, '/contact')
    assert((await tab.$eval('#contact-message', message => message.value)).includes(title + ' subscription'))
    await clickLink('footer a[href="/pricing"]')
    await tab.waitForSelector('.plan')
  }
  await tab.screenshot({ path: '/tmp/aikido-pricing-mobile.png' })
}
