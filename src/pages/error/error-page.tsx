import MessagePage from '@/components/message-page';

export default function ErrorPage() {
  return (
    <MessagePage
      title="Something went wrong"
      message="That’s on us, not you. Go back to your dashboard and try again."
    />
  );
}
