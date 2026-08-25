import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  BadgeCheck,
  CheckCircle2,
  Clock,
  GraduationCap,
  Languages,
  MessageCircleQuestion,
  Phone,
  Send,
  Star,
  Users,
} from 'lucide-react';
import type { AdvisoryQuestion, Expert } from '../types';
import { CROPS } from '../data/crops';
import { askQuestion, getExperts, getQuestions } from '../services/advisoryService';
import { useAuth } from '../contexts/AuthContext';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Spinner from '../components/ui/Spinner';
import Textarea from '../components/ui/Textarea';
import { timeAgo } from '../utils/format';

export default function AdvisoryPage() {
  const { user } = useAuth();
  const [questions, setQuestions] = useState<AdvisoryQuestion[] | null>(null);
  const [experts, setExperts] = useState<Expert[] | null>(null);
  const [requestedExperts, setRequestedExperts] = useState<Set<string>>(new Set());

  const [name, setName] = useState(user?.name ?? '');
  const [crop, setCrop] = useState('Wheat');
  const [question, setQuestion] = useState('');
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    let active = true;
    void getQuestions().then((q) => active && setQuestions(q));
    void getExperts().then((e) => active && setExperts(e));
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (question.trim().length < 15) {
      setFormError('Describe your problem in at least 15 characters — more detail gets better answers.');
      return;
    }
    setFormError('');
    setSubmitting(true);
    try {
      const created = await askQuestion({
        question,
        crop,
        askedByName: name || user?.name || 'Anonymous farmer',
      });
      setQuestions((prev) => [created, ...(prev ?? [])]);
      setSubmitted(true);
      setQuestion('');
      window.setTimeout(() => setSubmitted(false), 6000);
    } finally {
      setSubmitting(false);
    }
  }

  function requestConsultation(expert: Expert) {
    setRequestedExperts((prev) => new Set(prev).add(expert.id));
  }

  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Ask an Expert
        </h1>
        <p className="mt-3 text-stone-600">
          Free agronomy help from verified scientists and field experts. Browse answered questions
          or ask your own — replies usually arrive within a few hours.
        </p>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <Card className="p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-stone-900">
              <MessageCircleQuestion size={19} className="text-brand-700" />
              Post your question
            </h2>
            <form onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <Input
                  label="Your name"
                  placeholder="e.g., Ram Kisan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <Select label="Crop affected" value={crop} onChange={(e) => setCrop(e.target.value)}>
                  {Array.from(new Set(CROPS.map((c) => c.name)))
                    .sort()
                    .concat('Other')
                    .map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                </Select>
              </div>
              <Textarea
                label="What's happening in your field?"
                required
                rows={4}
                placeholder="Describe symptoms, crop stage, recent weather and any sprays already done…"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                error={formError}
              />
              {user ? (
                <Button type="submit" loading={submitting} leftIcon={<Send size={15} />}>
                  Submit question
                </Button>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <Button type="submit" loading={submitting} leftIcon={<Send size={15} />}>
                    Submit as guest
                  </Button>
                  <span className="text-xs text-stone-500">
                    Tip: sign in to track answers on your dashboard.
                  </span>
                </div>
              )}
              {submitted && (
                <p className="rounded-lg bg-brand-50 px-3 py-2.5 text-sm font-medium text-brand-800">
                  Question submitted! An expert will respond shortly — check the list below.
                </p>
              )}
            </form>
          </Card>

          <div>
            <h2 className="mb-4 font-display text-xl font-semibold text-stone-900">Community Q&A</h2>
            {!questions ? (
              <div className="flex justify-center py-10">
                <Spinner />
              </div>
            ) : (
              <ul className="space-y-4">
                {questions.map((q) => (
                  <li key={q.id}>
                    <Card className="p-5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                        <Badge tone="green">{q.crop}</Badge>
                        <span>{q.askedByName}</span>
                        <span>·</span>
                        <span>{timeAgo(q.askedAt)}</span>
                        {!q.answer && (
                          <Badge tone="amber">
                            <Clock size={11} /> Awaiting expert response
                          </Badge>
                        )}
                      </div>
                      <p className="mt-2.5 text-sm font-medium leading-relaxed text-stone-900">
                        {q.question}
                      </p>
                      {q.answer && (
                        <div className="mt-3 rounded-xl bg-brand-50/70 p-4">
                          <p className="text-sm leading-relaxed text-stone-700">{q.answer}</p>
                          <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-800">
                            <BadgeCheck size={14} /> {q.answeredBy}, Agri Expert
                            {q.answeredAt && (
                              <span className="font-normal text-stone-500">
                                · {timeAgo(q.answeredAt)}
                              </span>
                            )}
                          </p>
                        </div>
                      )}
                    </Card>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-stone-900">
            <GraduationCap size={20} className="text-brand-700" /> Our experts
          </h2>
          {!experts ? (
            <div className="flex justify-center py-10">
              <Spinner />
            </div>
          ) : (
            <ul className="space-y-4">
              {experts.map((expert) => {
                const requested = requestedExperts.has(expert.id);
                return (
                  <li key={expert.id}>
                    <Card className="p-5">
                      <div className="flex items-start gap-3.5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-100 font-display text-base font-bold text-brand-800">
                          {expert.initials}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="truncate font-semibold text-stone-900">{expert.name}</h3>
                            <span
                              className={`inline-flex items-center gap-1.5 text-[11px] font-medium ${
                                expert.available ? 'text-brand-700' : 'text-stone-400'
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  expert.available ? 'bg-brand-500' : 'bg-stone-300'
                                }`}
                              />
                              {expert.available ? 'Available' : 'Busy'}
                            </span>
                          </div>
                          <p className="text-xs text-stone-500">{expert.specialization}</p>
                          <p className="mt-0.5 text-xs italic text-stone-400">
                            {expert.qualification} · {expert.experienceYears} yrs
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-600">
                            <span className="inline-flex items-center gap-1">
                              <Star size={13} className="text-harvest-500" fill="currentColor" />
                              <strong>{expert.rating.toFixed(1)}</strong> ({expert.consultations}{' '}
                              consults)
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Users size={13} className="text-stone-400" />
                              Verified advisor
                            </span>
                          </div>
                          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                            <Languages size={13} className="text-stone-400" />
                            {expert.languages.map((lang) => (
                              <span
                                key={lang}
                                className="rounded-full bg-stone-100 px-2 py-0.5 text-[11px] font-medium text-stone-600"
                              >
                                {lang}
                              </span>
                            ))}
                          </div>
                          <div className="mt-3">
                            {requested ? (
                              <Badge tone="green">
                                <CheckCircle2 size={12} /> Request sent — expect a call
                              </Badge>
                            ) : (
                              <Button
                                size="sm"
                                variant="outline"
                                disabled={!expert.available}
                                onClick={() => requestConsultation(expert)}
                                leftIcon={<Phone size={14} />}
                              >
                                {expert.available ? 'Request callback' : 'Currently busy'}
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
