import React from 'react';
import { Lock, Shield, MessageSquare, Zap, Users, Globe } from 'lucide-react';
import Link from 'next/link';
const Main = () => {
  return (
    <div className="min-h-[300vh] bg-linear-to-b from-slate-50 to-white text-gray-800">


      {/* Hero Section - First Viewport */}
      <section className="min-h-screen flex items-center pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-8">
              <Lock className="w-10 h-10 text-blue-600" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Secure, Private <span className="text-blue-600">Messaging</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
              Experience end-to-end encrypted conversations that keep your messages private, 
              secure, and accessible only to you and your recipients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/login">
              <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium cursor-pointer">
                Create Free Account
              </button>
              </Link>
              <button className="px-8 py-3 bg-white text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition font-medium cursor-not-allowed " disabled>
                Learn More
              </button>
            </div>
          </div>

          {/* Hero Stats */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">10K+</div>
              <div className="text-gray-600">Active Users</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">∞</div>
              <div className="text-gray-600">Free Messages</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
              <div className="text-gray-600">Encrypted</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">24/7</div>
              <div className="text-gray-600">Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Second Viewport */}
      <section id="features" className="min-h-screen bg-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful Features
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Everything you need for modern, secure communication
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Military-Grade Encryption</h3>
              <p className="text-gray-600">
                All messages are secured with end-to-end encryption. No one else can read your conversations, not even us.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Lightning Fast</h3>
              <p className="text-gray-600">
                Experience real-time messaging with minimal latency. Messages are delivered instantly, anywhere in the world.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Group Chats</h3>
              <p className="text-gray-600">
                Create encrypted group conversations with up to 256 members. Perfect for teams, friends, and communities.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center mb-6">
                <MessageSquare className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">Self-Destructing Messages</h3>
              <p className="text-gray-600">
                Send messages that automatically disappear after being read. Perfect for sensitive information.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-yellow-100 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-4">File Sharing</h3>
              <p className="text-gray-600">
                Share files up to 2GB securely. All files are encrypted during transfer and storage.
              </p>
            </div>

            <div className="bg-slate-50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-7 h-7 text-indigo-600" />
              </div>
              <h3 className="text-xl font-bold mb-4">No Boundaries</h3>
              <p className="text-gray-600">
                Connect with anyone, anywhere. Our service works across all devices and platforms seamlessly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section - Third Viewport */}
      <section id="security" className="min-h-screen bg-linear-to-br from-blue-600 to-indigo-700 text-white py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Built on Trust
            </h2>
            <p className="text-xl opacity-90 max-w-3xl mx-auto">
              Your privacy is our top priority. We&apos;ve designed our platform with security at its core.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-6">How We Protect You</h3>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-xl font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">End-to-End Encryption</h4>
                    <p className="opacity-90">
                      Messages are encrypted on your device and only decrypted on the recipient&apos;s device.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-xl font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">Zero-Knowledge Architecture</h4>
                    <p className="opacity-90">
                      We don&apos;t store your encryption keys. Only you and your contacts can read your messages.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-xl font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">Open Source</h4>
                    <p className="opacity-90">
                      Our code is open for security audits. Transparency builds trust in our security claims.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center shrink-0">
                    <span className="text-xl font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">No Data Collection</h4>
                    <p className="opacity-90">
                      We don&apos;t track you, analyze your conversations, or sell your data. Period.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Security Features</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span>Two-Factor Authentication</span>
                  <span className="text-green-400">✓</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span>Perfect Forward Secrecy</span>
                  <span className="text-green-400">✓</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span>Device Verification</span>
                  <span className="text-green-400">✓</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span>Screen Lock Protection</span>
                  <span className="text-green-400">✓</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span>Message Backup Encryption</span>
                  <span className="text-green-400">✓</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                  <span>Disappearing Messages</span>
                  <span className="text-green-400">✓</span>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="mt-20 text-center">
            <h3 className="text-2xl font-bold mb-6">Ready to Chat Securely?</h3>
            <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
              Join thousands of users who trust us with their private conversations.
            </p>
            <Link href="/login">
            <button className="px-10 py-4 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition font-bold text-lg cursor-pointer">
              Get Started For Free
            </button>
            </Link>
            <p className="mt-6 text-sm opacity-80">
              No credit card required • 30-day free trial • Cancel anytime
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Main;