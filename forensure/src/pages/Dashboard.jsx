import {
  Shield,
  FileText,
  Clock,
  Activity,
  Database,
  CheckCircle2,
  XCircle,
  BarChart3,
} from "lucide-react";
import PropTypes from "prop-types";
import { useAccount, usePublicClient } from "wagmi";
import { useEffect, useState, useContext } from "react";
import { EvidencesContext } from "../contexts/evidencesContext";

const DashboardCard = ({ icon, title, value, change, positive = true }) => (
  <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 hover:shadow-lg transition-all">
    <div className="flex items-center justify-between mb-4">
      <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full">
        {icon}
      </div>
      <span
        className={`text-sm ${positive ? "text-green-600" : "text-red-600"}`}
      >
        {change}%
      </span>
    </div>
    <h3 className="text-gray-600 dark:text-gray-300 text-sm mb-1">{title}</h3>
    <p className="text-2xl font-bold text-gray-800 dark:text-white">{value}</p>
  </div>
);

const RecentActivityItem = ({ type, description, timestamp, status }) => {
  const getStatusIcon = () => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="text-green-500" size={20} />;
      case "failed":
        return <XCircle className="text-red-500" size={20} />;
      default:
        return <Clock className="text-yellow-500" size={20} />;
    }
  };

  return (
    <div className="flex items-center border-b dark:border-gray-700 py-3 hover:bg-gray-50 dark:hover:bg-gray-800 px-4 transition-colors">
      <div className="mr-4">{getStatusIcon()}</div>
      <div className="flex-grow">
        <p className="text-sm font-medium text-gray-800 dark:text-white">
          {description}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{type}</p>
      </div>
      <span className="text-xs text-gray-400 dark:text-gray-500">
        {timestamp}
      </span>
    </div>
  );
};

RecentActivityItem.propTypes = {
  type: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  timestamp: PropTypes.string.isRequired,
  status: PropTypes.string.isRequired,
};

const Dashboard = () => {
  const [totalTransactions, setTotalTransactions] = useState(0);
  const { address, isConnected } = useAccount();
  const publicClient = usePublicClient();
  const { evidences } = useContext(EvidencesContext);

  useEffect(() => {
    const fetchTotalTransactions = async () => {
      if (!isConnected || !address) {
        return; // or handle disconnected state
      }

      try {
        const blockNumber = await publicClient.getBlockNumber();
        const block = await publicClient.getBlock({
          blockNumber,
        });
        setTotalTransactions(block.transactions.length);
        console.log("Total Transactions: ", totalTransactions);
      } catch (error) {
        console.error("Error fetching transactions:", error);
      }
    };

    if (isConnected) {
      fetchTotalTransactions();
    }
  }, [isConnected, address, publicClient]);

  return (
    <div className="space-y-6 pt-[100px]">
      {/* Dashboard Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          Forensics Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-300">
          Comprehensive overview of digital evidence and system status
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <DashboardCard
          icon={<Shield size={24} className="text-blue-500" />}
          title="Total Investigations"
          value={evidences.length.toString()}
          change={15}
        />
        <DashboardCard
          icon={<FileText size={24} className="text-green-500" />}
          title="Evidence Processed"
          value="256 TB"
          change={22}
        />
        <DashboardCard
          icon={<Database size={24} className="text-purple-500" />}
          title="Blockchain Transactions"
          value="1,284"
          change={-5}
          positive={false}
        />
      </div>

      {/* Recent Activity and System Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md">
          <div className="flex justify-between items-center p-4 border-b dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              Recent Activity
            </h2>
            <Activity className="text-gray-500" size={20} />
          </div>
          <div>
            <RecentActivityItem
              type="Evidence Upload"
              description="High-profile case evidence processed"
              timestamp="2 mins ago"
              status="completed"
            />
            <RecentActivityItem
              type="Blockchain Verification"
              description="Chain of custody validated"
              timestamp="15 mins ago"
              status="completed"
            />
            <RecentActivityItem
              type="Encryption"
              description="Advanced encryption applied"
              timestamp="45 mins ago"
              status="completed"
            />
            <RecentActivityItem
              type="System Check"
              description="Integrity scan in progress"
              timestamp="1 hour ago"
              status="pending"
            />
          </div>
        </div>

        {/* System Status */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
              System Status
            </h2>
            <BarChart3 className="text-gray-500" size={20} />
          </div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 dark:text-gray-300">
                  Storage Capacity
                </span>
                <span className="text-gray-800 dark:text-white">65%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                <div
                  className="bg-blue-600 h-2.5 rounded-full"
                  style={{ width: "65%" }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 dark:text-gray-300">
                  Blockchain Nodes
                </span>
                <span className="text-gray-800 dark:text-white">
                  4/6 Active
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                <div
                  className="bg-green-600 h-2.5 rounded-full"
                  style={{ width: "66%" }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 dark:text-gray-300">
                  Security Integrity
                </span>
                <span className="text-gray-800 dark:text-white">98%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                <div
                  className="bg-purple-600 h-2.5 rounded-full"
                  style={{ width: "98%" }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

DashboardCard.propTypes = {
  icon: PropTypes.node.isRequired,
  title: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  change: PropTypes.number.isRequired,
  positive: PropTypes.bool,
};

export default Dashboard;
