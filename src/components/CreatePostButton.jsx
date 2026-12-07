import { ArrowRight, LoaderCircle } from 'lucide-react';

export default function CreatePostButton({ isLoading }) {
  return (
    <button className="create-button" type="submit" disabled={isLoading}>
      {isLoading ? <><LoaderCircle className="button-spinner" size={18} /> Creating your post...</> : <>Create Post <ArrowRight size={17} strokeWidth={2.2} /></>}
    </button>
  );
}
