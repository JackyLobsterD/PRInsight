import {faker} from '@faker-js/faker'

faker.seed(456)

// Generate consistent repo data
let repoCache = null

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
  if (!repoCache) {
    faker.seed(789)
    repoCache = [...Array(5)].map(makeRepo)
  }
  return repoCache
}

//make pr list
function generatePRs() {
  return [...Array(5)].map(makePR)
}

//make comment list
function generateComments() {
  return [...Array(3)].map(makeComment)
}

//make pr file change list
function generateFiles() {
  return [...Array(3)].map(makeFile)
}

//make trend data
function generateTrends() {
  return {
    trends: [...Array(10)].map(makeTrend)
  }
}
// use for repo risk
function generateRiskScore(fixedScore = null) {
  const makeRiskDetail = () => {
    return {
      message: faker.lorem.sentence()
    }
  }

  return {
    risk_score: fixedScore || faker.number.int({min: 20, max: 95}),
    details: [...Array(3)].map(makeRiskDetail),
    recommendations: [...Array(2)].map(() => faker.lorem.sentence())
  }
}

//make repo detail data
function generateRepoDetail() {
  const name = faker.lorem.word()
  return {
    name: name,
    description: faker.lorem.sentence(),
    language: faker.lorem.word(),
    created_at: faker.date.past().toISOString(),
    updated_at: faker.date.past().toISOString()
  }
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