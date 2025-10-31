import {faker} from '@faker-js/faker'
import fs from 'fs'

function loadData() {
  try {
    if (fs.existsSync('scripts/data.json')) {
      return JSON.parse(fs.readFileSync('scripts/data.json', 'utf8'))
    }
  } catch (e) {
    console.log('No existing data, generate new data')
  }
  return null
}

const makeRepo = () => {
  return {
    id: faker.number.int({min: 1, max: 99}),
    name: faker.lorem.word(),
    description: faker.lorem.sentence(),
    language: faker.lorem.word(),
    recent_pr_count: faker.number.int({max: 30}),
    updated_at: faker.date.past().toISOString(),
    risk_score: faker.number.int({min: 20, max: 95})
  }
}

// pr data
const makePR = () => ({
  id: faker.number.int({min: 1, max: 99}),
  number: faker.number.int({min: 1, max: 99}),
  title: faker.lorem.sentence(),
  state: faker.helpers.arrayElement(['open', 'closed', 'merged']),
  user: faker.internet.username(),
  risk_score: faker.number.int({min: 30, max: 95}),
  created_at: faker.date.past().toISOString()
})

//comment data
const makeComment = () => ({
  id: faker.number.int(),
  body: faker.lorem.sentences(),
  user: faker.internet.username(),
  created_at: faker.date.past().toISOString()
})

//pr file data
const makeFile = () => ({
  sha: faker.git.commitSha(),
  filename: faker.system.filePath(),
  status: faker.helpers.arrayElement(['added', 'removed', 'modified']),
  additions: faker.number.int({max: 100}),
  deletions: faker.number.int({max: 50})
})

//trend data for charts
const makeTrend = () => ({
  dateDisplay: faker.date.past().toISOString(),
  activity: faker.number.int(),
  avgRisk: faker.number.int()
})

// make repo list
function generateRepos() {
  const data = loadData()
  return data?.repos || []
}

//make pr list
function generatePRs() {
  const data = loadData()
  return data?.prs || []
}

//make comment list
function generateComments() {
  const data = loadData()
  return data?.comments || []
}

//make pr file change list
function generateFiles() {
  const data = loadData()
  return data?.files || []
}

//make trend data
function generateTrends() {
  const data = loadData()
  return data?.trends || { trends: [] }
}
// use for repo risk
function generateRiskScore(fixedScore = null) {
  return {
    risk_score: fixedScore || faker.number.int({min: 20, max: 95}),
    details: [...Array(3)].map(() => ({ message: faker.lorem.sentence() })),
    recommendations: [...Array(2)].map(() => faker.lorem.sentence())
  }
}

//make repo detail data
function generateRepoDetail() {
  const data = loadData()
  return data?.repoDetail || {}
}


function generateData() {
  faker.seed(Date.now())
  const data = {
    repos: [...Array(5)].map(makeRepo),
    prs: [...Array(5)].map(makePR),
    comments: [...Array(3)].map(makeComment),
    files: [...Array(3)].map(makeFile),
    trends: { trends: [...Array(10)].map(makeTrend) },
    repoDetail: makeRepo()
  }
  fs.writeFileSync('scripts/data.json', JSON.stringify(data, null, 2))
}

if (process.argv[1].includes('generate-mock-data.mjs')) {
  generateData()
  console.log('New sample data generated')
}

export {
  generateRepos,
  generatePRs,
  generateComments,
  generateFiles,
  generateTrends,
  generateRiskScore,
  generateRepoDetail
}