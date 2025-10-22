import CCGEEmailTemplate from '../components/CCGEEmailTemplate';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">CCGE Email Template Preview</h1>
          <p className="text-gray-600">Modern, conversion-optimized email design</p>
        </div>
        
        {/* Email Preview Container */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <CCGEEmailTemplate 
            recipientName="John Doe"
            courseType="both"
          />
        </div>
        
        {/* Preview Info */}
        <div className="mt-8 p-6 bg-blue-50 rounded-lg">
          <h2 className="text-xl font-semibold text-blue-800 mb-4">Email Features:</h2>
          <ul className="space-y-2 text-blue-700">
            <li>✅ Modern pastel color scheme</li>
            <li>✅ Conversion-optimized layout</li>
            <li>✅ Social proof and urgency elements</li>
            <li>✅ Mobile-responsive design</li>
            <li>✅ Professional course cards</li>
            <li>✅ Compelling marketing copy</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
