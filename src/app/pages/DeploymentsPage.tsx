import React, { useState } from 'react';
import { Package, ExternalLink, Trash2, Search } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../components/ui/alert-dialog';

export const DeploymentsPage: React.FC = () => {
  const { deployments, deleteDeployment } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filteredDeployments = deployments.filter(deployment =>
    deployment.projectName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'bg-green-500 hover:bg-green-600';
      case 'building':
        return 'bg-yellow-400 hover:bg-yellow-500 text-gray-900';
      case 'failed':
        return 'bg-red-500 hover:bg-red-600';
      default:
        return 'bg-gray-500';
    }
  };

  const handleDelete = (id: string) => {
    deleteDeployment(id);
    setDeleteId(null);
    toast.success('Deployment deleted successfully');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Deployments</h1>
          <p className="text-gray-600">Manage all your deployed projects</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative flex-1 md:flex-none md:w-80">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search deployments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 border-slate-300 focus:border-blue-500 focus:ring-blue-500 rounded-xl"
            />
          </div>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 bg-white border border-slate-200 rounded-xl text-center">
          <p className="text-2xl font-bold text-gray-900">{deployments.length}</p>
          <p className="text-sm text-gray-600">Total</p>
        </Card>
        <Card className="p-4 bg-white border border-slate-200 rounded-xl text-center">
          <p className="text-2xl font-bold text-green-600">
            {deployments.filter(d => d.status === 'running').length}
          </p>
          <p className="text-sm text-gray-600">Running</p>
        </Card>
        <Card className="p-4 bg-white border border-slate-200 rounded-xl text-center">
          <p className="text-2xl font-bold text-yellow-500">
            {deployments.filter(d => d.status === 'building').length}
          </p>
          <p className="text-sm text-gray-600">Building</p>
        </Card>
      </div>

      {/* Deployments Grid */}
      {filteredDeployments.length === 0 ? (
        <Card className="p-12 bg-white border border-slate-200 rounded-2xl shadow-sm text-center">
          <Package className="w-20 h-20 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            {searchQuery ? 'No deployments found' : 'No deployments yet'}
          </h3>
          <p className="text-gray-600 mb-6">
            {searchQuery ? 'Try a different search term' : 'Start by creating your first deployment'}
          </p>
          {!searchQuery && (
            <Button
              onClick={() => window.location.href = '/dashboard/new'}
              className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl"
            >
              Create Deployment
            </Button>
          )}
        </Card>
      ) : (
        <div className="grid gap-6">
          {filteredDeployments.map((deployment) => (
            <Card
              key={deployment.id}
              className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-xl font-bold text-gray-900">
                      {deployment.projectName}
                    </h3>
                    <Badge className={getStatusColor(deployment.status)}>
                      {deployment.status.charAt(0).toUpperCase() + deployment.status.slice(1)}
                    </Badge>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Port:</span>
                      <span className="ml-2 font-medium text-gray-900">{deployment.port}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Created:</span>
                      <span className="ml-2 font-medium text-gray-900">
                        {new Date(deployment.createdAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>

                  {deployment.status === 'running' && (
                    <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-xl">
                      <div className="flex items-center gap-2">
                        <ExternalLink className="w-4 h-4 text-blue-500" />
                        <a
                          href={deployment.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:text-blue-700 font-medium break-all"
                        >
                          {deployment.liveUrl}
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex lg:flex-col gap-3">
                  {deployment.status === 'running' && (
                    <Button
                      onClick={() => window.open(deployment.liveUrl, '_blank')}
                      className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl flex-1 lg:flex-none"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Visit Site
                    </Button>
                  )}
                  <Button
                    onClick={() => setDeleteId(deployment.id)}
                    variant="outline"
                    className="border-red-500 text-red-500 hover:bg-red-50 rounded-xl flex-1 lg:flex-none"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>

              {/* Deployment Logs (if available) */}
              {deployment.logs && deployment.logs.length > 0 && (
                <details className="mt-4">
                  <summary className="cursor-pointer text-sm font-medium text-gray-700 hover:text-gray-900">
                    View Deployment Logs
                  </summary>
                  <div className="mt-3 bg-gray-900 text-green-400 p-4 rounded-xl font-mono text-sm max-h-48 overflow-y-auto">
                    {deployment.logs.map((log, index) => (
                      <div key={index} className="mb-1">
                        {log}
                      </div>
                    ))}
                  </div>
                </details>
              )}
            </Card>
          ))}
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your deployment
              and remove all associated data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteId && handleDelete(deleteId)}
              className="bg-red-500 hover:bg-red-600"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
