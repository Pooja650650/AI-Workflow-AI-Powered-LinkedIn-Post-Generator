export default function LoadingAnimation() {
  return (
    <div className="loading-state" role="status" aria-live="polite">
      <span className="loading-dots" aria-hidden="true"><i /><i /><i /></span>
      <span>Creating your post...</span>
    </div>
  );
}
