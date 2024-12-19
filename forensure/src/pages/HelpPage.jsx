import {
  Shield,
  Database,
  Link,
  Search,
  FileCheck,
  Lock,
  Share2,
  History,
  AlertCircle,
  HelpCircle,
} from "lucide-react";
// import { Alert, AlertDescription } from "@/components/ui/alert";

const HelpPage = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-8 bg-gray-100 dark:bg-transparent mt-[100px] text-gray-900 dark:text-gray-100">
      {/* Header */}
      <div className="flex items-center space-x-3 border-b border-gray-200 dark:border-gray-800 pb-4">
        <HelpCircle className="w-8 h-8 text-blue-500" />
        <h1 className="text-2xl font-bold">Help & Documentation</h1>
      </div>

      {/* Quick Start Alert */}
      <div className="bg-blue-500 bg-opacity-10 border-blue-500">
        <div className="w-4 h-4 text-blue-500" />
        <div className="ml-2">
          New to the system? Start with our Quick Start Guide below.
        </div>
      </div>

      {/* Main Content */}
      <div className="grid gap-6">
        {/* Quick Start */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-500" />
            Quick Start Guide
          </h2>
          <div className="bg-gray-200 dark:bg-gray-800 p-4 rounded-lg">
            <ol className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="font-semibold">1.</span>
                <p>Log in with your secure credentials to access the system</p>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-semibold">2.</span>
                <p>Choose a case or create a new investigation</p>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-semibold">3.</span>
                <p>Upload digital evidence using the secure upload feature</p>
              </li>
            </ol>
          </div>
        </section>

        {/* Key Features */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <Database className="w-5 h-5 text-blue-500" />
            Key Features
          </h2>
          <div className="grid gap-4">
            <div className="bg-gray-200 dark:bg-gray-800 p-4 rounded-lg flex items-start gap-3">
              <Link className="w-5 h-5 text-blue-500 mt-1" />
              <div>
                <h3 className="font-semibold">Blockchain Integration</h3>
                <p>
                  Immutable tracking of evidence chain-of-custody using
                  distributed ledger technology
                </p>
              </div>
            </div>
            <div className="bg-gray-200 dark:bg-gray-800 p-4 rounded-lg flex items-start gap-3">
              <Lock className="w-5 h-5 text-blue-500 mt-1" />
              <div>
                <h3 className="font-semibold">Advanced Encryption</h3>
                <p>
                  Military-grade encryption for evidence storage and
                  transmission
                </p>
              </div>
            </div>
            <div className="bg-gray-200 dark:bg-gray-800 p-4 rounded-lg flex items-start gap-3">
              <Search className="w-5 h-5 text-blue-500 mt-1" />
              <div>
                <h3 className="font-semibold">Provenance Tracking</h3>
                <p>
                  Complete history and verification of digital evidence handling
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Common Tasks */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-blue-500" />
            Common Tasks
          </h2>
          <div className="grid gap-4">
            <div className="bg-gray-200 dark:bg-gray-800 p-4 rounded-lg">
              <h3 className="font-semibold flex items-center gap-2">
                <Share2 className="w-4 h-4 text-blue-500" />
                Evidence Sharing
              </h3>
              <p>
                Learn how to securely share evidence with authorized parties
              </p>
            </div>
            <div className="bg-gray-200 dark:bg-gray-800 p-4 rounded-lg">
              <h3 className="font-semibold flex items-center gap-2">
                <History className="w-4 h-4 text-blue-500" />
                Audit Trail Access
              </h3>
              <p>
                View and export comprehensive audit logs for each piece of
                evidence
              </p>
            </div>
            <div className="bg-gray-200 dark:bg-gray-800 p-4 rounded-lg">
              <h3 className="font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-blue-500" />
                Verification Process
              </h3>
              <p>Verify the authenticity and integrity of digital evidence</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HelpPage;
