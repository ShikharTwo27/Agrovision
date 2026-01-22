import ChatUI from '../components/ChatUI';

function Assistant() {
  return (
    <div className="flex flex-col items-center w-full">
      <h1 className="text-3xl font-bold mb-6 text-center">AI Agricultural Assistant</h1>
      <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 text-center max-w-2xl">
        Chat with our AI to get instant advice on plant diseases, crop management, and soil health.
      </p>
      <div className="w-full max-w-4xl h-[75vh]">
        <ChatUI />
      </div>
    </div>
  );
}

export default Assistant;