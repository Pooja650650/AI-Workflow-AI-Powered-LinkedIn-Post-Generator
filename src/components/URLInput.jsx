import { Link2 } from 'lucide-react';

export default function URLInput({ value, onChange, disabled }) {
  return (
    <div className="url-field">
      <label htmlFor="post-url">Paste the link you want to share</label>
      <div className="input-wrap">
        <Link2 className="input-icon" size={19} aria-hidden="true" />
        <input
          id="post-url"
          name="url"
          type="url"
          inputMode="url"
          autoComplete="url"
          placeholder="Provide the URL here…"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled}
          aria-describedby="url-hint"
        />
        {value && <span className="input-ready" aria-label="URL entered" />}
      </div>
      <p className="input-hint" id="url-hint">An article, a resource, or anything you can’t wait to share.</p>
    </div>
  );
}
