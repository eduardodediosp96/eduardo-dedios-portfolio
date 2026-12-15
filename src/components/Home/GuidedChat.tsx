import { CopperSeal, Monogram } from './CopperSeal';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { Drawer } from './GuidedChat.styles';

const Challenge = lazy(() =>
  import('@marsidev/react-turnstile').then((module) => ({
    default: module.Turnstile,
  })),
);
const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;
const direct = Boolean(endpoint && siteKey);
const topics = ['shopify', 'role', 'technical', 'general'] as const;
type Topic = (typeof topics)[number];
type Step = 'topic' | 'message' | 'review' | 'sent';
type Status = 'idle' | 'sending' | 'failed' | 'blocked';

export default function GuidedChat({ email }: { email: string }) {
  const { t, i18n } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<Topic>('shopify');
  const [step, setStep] = useState<Step>('topic');
  const [drafts, setDrafts] = useState<Partial<Record<Topic, string>>>({});
  const [reply, setReply] = useState('');
  const [token, setToken] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const requestId = useRef('');
  const message = drafts[topic] ?? '';
  const subject = t('chat.' + topic);
  const mailto =
    'mailto:' +
    email +
    '?subject=' +
    encodeURIComponent('[Portfolio] ' + subject) +
    '&body=' +
    encodeURIComponent(message.trim());
  const busy = status === 'sending';
  const review = step === 'review';

  useEffect(() => {
    if (!open) return;
    const area = content.current!;
    area.scrollTop = step === 'review' ? area.scrollHeight : 0;
    area
      .querySelector<HTMLElement>('[data-focus]')
      ?.focus({ preventScroll: true });
  }, [open, step]);

  function edit(next: Step) {
    setStatus('idle');
    setToken('');
    setStep(next);
  }
  function reset() {
    setDrafts({});
    setReply('');
    requestId.current = '';
    edit('topic');
  }
  async function send() {
    if (!direct || !token || busy) return;
    setStatus('sending');
    try {
      requestId.current ||= crypto.randomUUID();
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          message: message.trim(),
          reply: reply.trim(),
          token,
          id: requestId.current,
        }),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok || (await res.json()).accepted !== true)
        throw new Error('Not accepted');
      setStep('sent');
      setStatus('idle');
      setDrafts({});
      setReply('');
    } catch {
      setStatus('failed');
    } finally {
      setToken('');
    }
  }

  return (
    <>
      <button
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        {t('reach.write')} ↗
      </button>
      {createPortal(
        <Drawer
          ref={dialog}
          aria-label={t('chat.title')}
          onClose={() => {
            setOpen(false);
            setToken('');
            if (step === 'sent') reset();
          }}
          onTouchStart={(e) => e.stopPropagation()}
          onTouchEnd={(e) => e.stopPropagation()}
        >
          <div className="shell">
            <header>
              <Monogram />
              {open && <CopperSeal />}
              <div>
                <strong>Eduardo Dedios</strong>
                <small>{t('chat.async')}</small>
              </div>
            </header>
            <div className="top">
              <div className="meta">
                {t('contact')} &nbsp; / &nbsp;{' '}
                {step === 'sent'
                  ? '✓'
                  : step === 'topic'
                    ? '01 — 03'
                    : review
                      ? '03 — 03'
                      : '02 — 03'}
              </div>
              <button
                className="close"
                aria-label={t('reach.close')}
                onClick={() => dialog.current?.close()}
              >
                ×
              </button>
            </div>
            <div className="thread" ref={content}>
              <section key={step}>
                {step === 'sent' ? (
                  <div role="status">
                    <div className="bubble">{t('chat.sent')}</div>
                    <button className="primary" data-focus onClick={reset}>
                      {t('chat.new')}
                    </button>
                  </div>
                ) : (
                  <>
                    {step === 'topic' && <h2>{t('chat.start')}</h2>}
                    {step === 'topic' ? (
                      <div className="choices">
                        {topics.map((key, i) => (
                          <button
                            data-focus={i === 0 ? '' : undefined}
                            key={key}
                            onClick={() => {
                              setTopic(key);
                              edit('message');
                            }}
                          >
                            <i aria-hidden>0{i + 1}</i>
                            <span>{t('chat.' + key)}</span>
                            <svg
                              aria-hidden
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                            >
                              <path d="M3 12h17m-7-7 7 7-7 7" />
                            </svg>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <>
                        <button
                          className="answer"
                          disabled={busy}
                          onClick={() => edit('topic')}
                        >
                          {subject} <span>✎</span>
                        </button>
                        {!review && (
                          <div id="question">{t('chat.' + topic + 'Q')}</div>
                        )}
                        {step === 'message' && (
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              if (message.trim()) edit('review');
                            }}
                          >
                            <textarea
                              data-focus
                              aria-labelledby="question"
                              placeholder={t('chat.placeholder')}
                              required
                              maxLength={1200}
                              rows={5}
                              value={message}
                              onChange={(e) => {
                                requestId.current = '';
                                setDrafts({
                                  ...drafts,
                                  [topic]: e.target.value,
                                });
                              }}
                            />
                            <div className="action">
                              <small>{message.length} / 1200</small>
                              <button
                                disabled={!message.trim()}
                                className="primary"
                              >
                                {t('chat.next')} →
                              </button>
                            </div>
                          </form>
                        )}
                        {review && (
                          <>
                            <button
                              className="answer"
                              disabled={busy}
                              onClick={() => edit('message')}
                            >
                              {message} <span>✎</span>
                            </button>
                            {direct ? (
                              <form
                                onSubmit={(e) => {
                                  e.preventDefault();
                                  void send();
                                }}
                              >
                                <label className="bubble" htmlFor="reply">
                                  {t('chat.email')}
                                </label>
                                <input
                                  data-focus
                                  id="reply"
                                  type="email"
                                  maxLength={254}
                                  required
                                  autoComplete="email"
                                  value={reply}
                                  disabled={busy}
                                  onChange={(e) => {
                                    requestId.current = '';
                                    setReply(e.target.value);
                                  }}
                                />
                                {open && !busy && (
                                  <Suspense fallback="…">
                                    <Challenge
                                      siteKey={siteKey}
                                      options={{
                                        theme: 'dark',
                                        size: 'flexible',
                                        language: i18n.language,
                                        action: 'portfolio',
                                      }}
                                      onSuccess={(value) => {
                                        setToken(value);
                                        if (status === 'blocked')
                                          setStatus('idle');
                                      }}
                                      onExpire={() => setToken('')}
                                      onError={() => {
                                        setToken('');
                                        setStatus('blocked');
                                      }}
                                    />
                                  </Suspense>
                                )}
                                {(status === 'failed' ||
                                  status === 'blocked') && (
                                  <p role="alert">
                                    {t('chat.error')}{' '}
                                    <a href={mailto}>{t('chat.open')} ↗</a>
                                  </p>
                                )}
                                <button
                                  className="primary"
                                  disabled={!token || busy}
                                >
                                  {busy
                                    ? t('chat.sending')
                                    : status === 'failed'
                                      ? t('chat.retry')
                                      : t('chat.send')}{' '}
                                  →
                                </button>
                              </form>
                            ) : (
                              <>
                                <div className="bubble">{t('chat.draft')}</div>
                                <a className="primary" href={mailto} data-focus>
                                  {t('chat.open')} ↗
                                </a>
                              </>
                            )}
                            <button
                              className="edit"
                              disabled={busy}
                              onClick={() => edit('message')}
                            >
                              {t('chat.edit')}
                            </button>
                          </>
                        )}
                      </>
                    )}
                  </>
                )}
              </section>
            </div>
            <footer>
              <a href={'mailto:' + email}>{email}</a>
              {step !== 'topic' && step !== 'sent' && (
                <button disabled={busy} onClick={reset}>
                  {t('chat.reset')}
                </button>
              )}
            </footer>
          </div>
        </Drawer>,
        document.body,
      )}
    </>
  );
}
