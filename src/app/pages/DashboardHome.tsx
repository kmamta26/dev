import React from 'react';
import { useNavigate } from 'react-router';
import { Package, Activity, XCircle, Clock } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useApp } from '../context/AppContext';

export const DashboardHome: React.FC = () => {
  const navigate = useNavigate();
  const { deployments } = useApp();

  const totalDeployments = deployments.length;
  const activeDeployments = deployments.filter(d => d.status === 'running').length;
  const buildingDeployments = deployments.filter(d => d.status === 'building').length;
  const failedDeployments = deployments.filter(d => d.status === 'failed').length;

  const recentDeployments = deployments.slice(-5).reverse();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'bg-green-500';
      case 'building':
        return 'bg-yellow-400';
      case 'failed':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'running':
        return <Badge className="bg-green-500 hover:bg-green-600">Running</Badge>;
      case 'building':
        return <Badge className="bg-yellow-400 hover:bg-yellow-500 text-gray-900">Building</Badge>;
      case 'failed':
        return <Badge className="bg-red-500 hover:bg-red-600">Failed</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Overview of your deployments and activity</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Total Deployments</p>
              <p className="text-3xl font-bold text-gray-900">{totalDeployments}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6 text-blue-500" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Active Deployments</p>
              <p className="text-3xl font-bold text-gray-900">{activeDeployments}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <Activity className="w-6 h-6 text-green-500" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Building</p>
              <p className="text-3xl font-bold text-gray-900">{buildingDeployments}</p>
            </div>
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-500" />
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Failed Deployments</p>
              <p className="text-3xl font-bold text-gray-900">{failedDeployments}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <XCircle className="w-6 h-6 text-red-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
          <Button
            onClick={() => navigate('/dashboard/deployments')}
            variant="outline"
            className="border-blue-500 text-blue-500 hover:bg-blue-50 rounded-xl"
          >
            View All
          </Button>
        </div>

        {recentDeployments.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No deployments yet</p>
            <Button
              onClick={() => navigate('/dashboard/new')}
              className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl"
            >
              Create Your First Deployment
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {recentDeployments.map((deployment) => (
              <div
                key={deployment.id}
                className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(deployment.status)}`} />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900">{deployment.projectName}</h3>
                    <p className="text-sm text-gray-600">
                      Port: {deployment.port} • {new Date(deployment.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {getStatusBadge(deployment.status)}
                  {deployment.status === 'running' && (
                    <a
                      href={deployment.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 hover:text-blue-600 text-sm font-medium"
                    >
                      View Live
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Quick Actions */}
      <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 border-0 rounded-2xl shadow-md text-white">
        <h2 className="text-xl font-bold mb-2">Ready to Deploy?</h2>
        <p className="text-blue-100 mb-4">Upload your project and get it live in seconds</p>
        <Button
          onClick={() => navigate('/dashboard/new')}
          className="bg-white text-blue-600 hover:bg-blue-50 rounded-xl"
        >
          New Deployment
        </Button>
      </Card>
    </div>
  );
};
