import MessagePage from '@/components/message-page';

export default function NotFound() {
  return (
    <MessagePage
      title="Page not found"
      message="The page you’re looking for doesn’t exist, or it may have moved."
    />
  );
}
