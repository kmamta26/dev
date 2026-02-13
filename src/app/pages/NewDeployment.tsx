import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Upload, CheckCircle2, Loader2 } from 'lucide-react';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useApp } from '../context/AppContext';
import { toast } from 'sonner';

export const NewDeployment: React.FC = () => {
  const navigate = useNavigate();
  const { addDeployment, deployments } = useApp();
  const [projectName, setProjectName] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [deploymentComplete, setDeploymentComplete] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [liveUrl, setLiveUrl] = useState('');

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.name.endsWith('.zip')) {
      setFile(droppedFile);
    } else {
      toast.error('Please upload a ZIP file');
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.name.endsWith('.zip')) {
      setFile(selectedFile);
    } else {
      toast.error('Please upload a ZIP file');
    }
  };

  const handleDeploy = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!projectName || !file) {
      toast.error('Please provide project name and file');
      return;
    }

    setIsDeploying(true);
    setLogs([]);

    // Simulate log streaming
    const simulatedLogs = [
      'Starting deployment...',
      'Extracting project files...',
      'Building Docker container...',
      'Installing dependencies...',
      'Configuring NGINX reverse proxy...',
      'Setting up SSL certificates...',
      'Starting container...',
      'Deployment successful!'
    ];

    for (let i = 0; i < simulatedLogs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 400));
      setLogs(prev => [...prev, simulatedLogs[i]]);
    }

    await addDeployment(projectName, file);
    const url = `https://${projectName}.devdeploy.app`;
    setLiveUrl(url);
    setDeploymentComplete(true);
    setIsDeploying(false);
    toast.success('Deployment successful!');
  };

  const handleNewDeployment = () => {
    setProjectName('');
    setFile(null);
    setIsDeploying(false);
    setDeploymentComplete(false);
    setLogs([]);
    setLiveUrl('');
  };

  if (deploymentComplete) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Deployment Successful!</h1>
          <p className="text-gray-600">Your project is now live</p>
        </div>

        <Card className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-center">
          <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            {projectName} is Live!
          </h2>
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-6">
            <p className="text-sm text-gray-600 mb-2">Your deployment is accessible at:</p>
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:text-blue-600 font-medium text-lg break-all"
            >
              {liveUrl}
            </a>
          </div>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => navigate('/dashboard/deployments')}
              className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl"
            >
              View All Deployments
            </Button>
            <Button
              onClick={handleNewDeployment}
              variant="outline"
              className="border-blue-500 text-blue-500 hover:bg-blue-50 rounded-xl"
            >
              Deploy Another Project
            </Button>
          </div>
        </Card>

        {/* Deployment Logs */}
        <Card className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Deployment Logs</h3>
          <div className="bg-gray-900 text-green-400 p-4 rounded-xl font-mono text-sm max-h-96 overflow-y-auto">
            {logs.map((log, index) => (
              <div key={index} className="mb-1">
                [{new Date().toLocaleTimeString()}] {log}
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  if (isDeploying) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Deploying {projectName}</h1>
          <p className="text-gray-600">Please wait while we deploy your project...</p>
        </div>

        <Card className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm text-center">
          <Loader2 className="w-16 h-16 text-blue-500 animate-spin mx-auto mb-6" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Deployment in Progress</h2>
          <p className="text-gray-600">This may take a few moments...</p>
        </Card>

        {/* Live Logs */}
        <Card className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Live Deployment Logs</h3>
          <div className="bg-gray-900 text-green-400 p-4 rounded-xl font-mono text-sm max-h-96 overflow-y-auto">
            {logs.map((log, index) => (
              <div key={index} className="mb-1 animate-in fade-in">
                [{new Date().toLocaleTimeString()}] {log}
              </div>
            ))}
            <div className="animate-pulse">▋</div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">New Deployment</h1>
        <p className="text-gray-600">Upload your project and deploy it instantly</p>
      </div>

      <Card className="p-8 bg-white border border-slate-200 rounded-2xl shadow-sm">
        <form onSubmit={handleDeploy} className="space-y-6">
          {/* Project Name */}
          <div>
            <Label htmlFor="projectName" className="text-gray-900 text-lg mb-2 block">
              Project Name
            </Label>
            <Input
              id="projectName"
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'))}
              placeholder="my-awesome-project"
              required
              className="border-slate-300 focus:border-blue-500 focus:ring-blue-500 rounded-xl"
            />
            <p className="text-sm text-gray-500 mt-2">
              Your project will be available at: {projectName || 'project-name'}.devdeploy.app
            </p>
          </div>

          {/* File Upload */}
          <div>
            <Label className="text-gray-900 text-lg mb-2 block">
              Upload Project (ZIP file)
            </Label>
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
                isDragging
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50'
              }`}
            >
              <Upload className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              {file ? (
                <div>
                  <p className="text-gray-900 font-medium mb-2">{file.name}</p>
                  <p className="text-gray-600 text-sm mb-4">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setFile(null)}
                    className="border-slate-300 text-gray-700 hover:bg-slate-100 rounded-xl"
                  >
                    Remove File
                  </Button>
                </div>
              ) : (
                <div>
                  <p className="text-gray-900 font-medium mb-2">
                    Drag and drop your ZIP file here
                  </p>
                  <p className="text-gray-600 text-sm mb-4">or</p>
                  <label htmlFor="fileInput">
                    <Button
                      type="button"
                      onClick={() => document.getElementById('fileInput')?.click()}
                      variant="outline"
                      className="border-blue-500 text-blue-500 hover:bg-blue-50 rounded-xl"
                    >
                      Browse Files
                    </Button>
                  </label>
                  <input
                    id="fileInput"
                    type="file"
                    accept=".zip"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={!projectName || !file}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-6 text-lg rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Deploy Project
          </Button>
        </form>
      </Card>

      {/* Info Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <h4 className="font-medium text-gray-900 mb-1">Automatic Docker Build</h4>
          <p className="text-sm text-gray-600">
            Your project is automatically containerized using Docker
          </p>
        </Card>
        <Card className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <h4 className="font-medium text-gray-900 mb-1">NGINX Configuration</h4>
          <p className="text-sm text-gray-600">
            Reverse proxy is automatically configured for optimal performance
          </p>
        </Card>
        <Card className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <h4 className="font-medium text-gray-900 mb-1">Instant SSL</h4>
          <p className="text-sm text-gray-600">
            SSL certificates are automatically provisioned for security
          </p>
        </Card>
      </div>
    </div>
  );
};
