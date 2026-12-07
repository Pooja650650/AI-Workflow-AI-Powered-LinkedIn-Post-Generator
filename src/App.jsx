import { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import Header from './components/Header.jsx';
import URLInput from './components/URLInput.jsx';
import CreatePostButton from './components/CreatePostButton.jsx';
import LoadingAnimation from './components/LoadingAnimation.jsx';
import StatusMessage from './components/StatusMessage.jsx';
import { createPostFromUrl } from './services/webhookService.js';

const MIN_LOADING_TIME = 2000;

function isValidHttpUrl(value) {
  try {
    const parsedUrl = new URL(value);
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:';
  } catch {
    return false;
  }
}

export default function App() {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '', urn: '' });

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedUrl = url.trim();

    if (!trimmedUrl) {
      setStatus({ type: 'error', message: 'Please enter a URL to get started.', urn: '' });
      return;
    }

    if (!isValidHttpUrl(trimmedUrl)) {
      setStatus({ type: 'error', message: 'Enter a valid URL beginning with http:// or https://.', urn: '' });
      return;
    }

    if (status.type === 'loading') return;

    setStatus({ type: 'loading', message: '', urn: '' });
    const startedAt = Date.now();

    try {
      const result = await createPostFromUrl(trimmedUrl);
      const remainingTime = MIN_LOADING_TIME - (Date.now() - startedAt);
      if (remainingTime > 0) {
        await new Promise((resolve) => window.setTimeout(resolve, remainingTime));
      }
      setStatus({ type: 'success', message: 'Your post is ready to share.', urn: result.urn });
      setUrl('');
    } catch (error) {
      const remainingTime = MIN_LOADING_TIME - (Date.now() - startedAt);
      if (remainingTime > 0) {
        await new Promise((resolve) => window.setTimeout(resolve, remainingTime));
      }
      setStatus({
        type: 'error',
        message: error?.message || 'We couldn’t create your post. Please try again.',
        urn: '',
      });
    }
  }

  return (
    <div className="app-shell" id="top">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <Header />

      <main className="main-content">
        <section className="hero" aria-labelledby="page-title">
          <div className="eyebrow"><Sparkles size={14} strokeWidth={2.2} /> YOUR IDEAS, READY TO SHARE</div>
          <h1 id="page-title">Turn a link into a<br /><span>moment worth sharing.</span></h1>
          <p className="hero-description">Drop in an article, resource, or story. We’ll help turn it into your next great social post.</p>

          <form className="creator-card" onSubmit={handleSubmit} noValidate>
            <div className="card-topline">
              <div className="step-indicator"><span>01</span><i /> CREATE YOUR POST</div>
              <span className="private-note">Simple &amp; secure</span>
            </div>
            <URLInput value={url} onChange={(value) => {
              setUrl(value);
              if (status.type === 'error') setStatus({ type: 'idle', message: '', urn: '' });
            }} disabled={status.type === 'loading'} />
            <CreatePostButton isLoading={status.type === 'loading'} />

            {status.type === 'loading' && <LoadingAnimation />}
            {status.type === 'success' && <StatusMessage type="success" message={status.message} urn={status.urn} />}
            {status.type === 'error' && <StatusMessage type="error" message={status.message} />}

            <div className="card-footnote"><span className="lock-dot" /> Your link is only used to create your post</div>
          </form>

          <div className="below-card-note">
            <span>Made for people with something to say</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </div>
        </section>

        <section className="benefits" id="how-it-works" aria-label="How it works">
          <article className="benefit">
            <span className="benefit-number">01</span>
            <div><h2>Bring a link</h2><p>Start with something worth sharing.</p></div>
          </article>
          <div className="benefit-divider" />
          <article className="benefit">
            <span className="benefit-number">02</span>
            <div><h2>Make it a post</h2><p>Let your next idea take shape.</p></div>
          </article>
          <div className="benefit-divider" />
          <article className="benefit">
            <span className="benefit-number">03</span>
            <div><h2>Share your voice</h2><p>Bring good conversations to life.</p></div>
          </article>
        </section>
      </main>

      <footer className="site-footer"><span>POSTLY</span><span>Make something worth sharing.</span><span>© {new Date().getFullYear()}</span></footer>
    </div>
  );
}
