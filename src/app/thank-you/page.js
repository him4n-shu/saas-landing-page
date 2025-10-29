'use client';

import { CheckCircleIcon, StarIcon, ArrowRightIcon, CheckIcon } from '@heroicons/react/24/outline';

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-indigo-600">SaaSify</h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Success Section */}
      <section className="py-20 bg-gradient-to-br from-green-50 via-white to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <CheckCircleIcon className="mx-auto h-16 w-16 text-green-500 mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Welcome to SaaSify!
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Your account has been successfully verified. You're now ready to start your journey with us and transform your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Get Started
              <ArrowRightIcon className="inline-block w-5 h-5 ml-2" />
            </button>
            <button className="text-indigo-600 hover:text-indigo-700 px-8 py-4 rounded-lg text-lg font-semibold border-2 border-indigo-600 transition-colors">
              Explore Features
            </button>
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your Dashboard Awaits
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Here's what you can expect from your SaaSify dashboard.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckIcon className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Project Management</h3>
              <p className="text-gray-600">
                Create and manage your projects with our intuitive interface. Track progress and collaborate with your team.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <StarIcon className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Analytics & Insights</h3>
              <p className="text-gray-600">
                Get detailed analytics and insights about your business performance. Make data-driven decisions.
              </p>
            </div>
            
            <div className="bg-gray-50 p-8 rounded-lg">
              <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckIcon className="w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Team Collaboration</h3>
              <p className="text-gray-600">
                Work together with your team members. Share files, communicate, and stay organized.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-indigo-100 mb-8">
            Your account is all set up. Here are some recommended next steps to make the most of SaaSify.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">1. Complete Your Profile</h3>
              <p className="text-indigo-100">
                Add your business information and preferences to personalize your experience.
              </p>
            </div>
            
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">2. Create Your First Project</h3>
              <p className="text-indigo-100">
                Start by creating your first project and explore all the features available.
              </p>
            </div>
            
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">3. Invite Your Team</h3>
              <p className="text-indigo-100">
                Collaborate with your team members by inviting them to join your workspace.
              </p>
            </div>
            
            <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-2">4. Explore Integrations</h3>
              <p className="text-indigo-100">
                Connect your favorite tools and services to streamline your workflow.
              </p>
            </div>
          </div>
          
          <div className="mt-12">
            <button className="bg-white hover:bg-gray-100 text-indigo-600 px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
              Access Your Dashboard
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">SaaSify</h3>
            <p className="text-gray-400 mb-8">
              Thank you for choosing SaaSify. We're excited to help you succeed!
            </p>
            <div className="flex justify-center space-x-6">
              <a href="#" className="text-gray-400 hover:text-white">Help Center</a>
              <a href="#" className="text-gray-400 hover:text-white">Contact Support</a>
              <a href="#" className="text-gray-400 hover:text-white">Documentation</a>
            </div>
            <p className="text-gray-500 text-sm mt-8">
              © 2024 SaaSify. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
