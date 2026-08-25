import type { AdvisoryQuestion, AskQuestionInput, Expert } from '../types';
import { EXPERTS, SEED_QUESTIONS } from '../data/experts';
import { delay, readJson, uid, writeJson } from './storage';

const QUESTIONS_KEY = 'ks_questions';

function loadQuestions(): AdvisoryQuestion[] {
  const stored = readJson<AdvisoryQuestion[]>(QUESTIONS_KEY, []);
  if (stored.length === 0) {
    writeJson(QUESTIONS_KEY, SEED_QUESTIONS);
    return [...SEED_QUESTIONS];
  }
  return stored;
}

export async function getQuestions(): Promise<AdvisoryQuestion[]> {
  await delay(200);
  const questions = loadQuestions();
  return [...questions].sort((a, b) => {
    const aOpen = a.answer ? 1 : 0;
    const bOpen = b.answer ? 1 : 0;
    if (aOpen !== bOpen) return aOpen - bOpen;
    return b.askedAt.localeCompare(a.askedAt);
  });
}

export async function askQuestion(input: AskQuestionInput): Promise<AdvisoryQuestion> {
  await delay();
  const question: AdvisoryQuestion = {
    id: uid('q-'),
    question: input.question.trim(),
    crop: input.crop,
    askedByName: input.askedByName.trim() || 'Anonymous farmer',
    askedAt: new Date().toISOString(),
  };
  const questions = loadQuestions();
  questions.unshift(question);
  writeJson(QUESTIONS_KEY, questions);
  return question;
}

export async function answerQuestion(
  id: string,
  answer: string,
  expertName: string,
): Promise<AdvisoryQuestion | undefined> {
  await delay();
  const questions = loadQuestions();
  const index = questions.findIndex((q) => q.id === id);
  if (index === -1) return undefined;
  questions[index]!.answer = answer.trim();
  questions[index]!.answeredBy = expertName;
  questions[index]!.answeredAt = new Date().toISOString();
  writeJson(QUESTIONS_KEY, questions);
  return questions[index];
}

export async function getExperts(): Promise<Expert[]> {
  await delay(150);
  return [...EXPERTS];
}
