import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Ticket, Lock, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { UserRole } from '@/types';

interface LoginPageProps {
  role: 'superadmin' | 'subadmin';
}

export default function LoginPage({ role }: LoginPageProps) {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { login, isAuthenticated, role: userRole } = useAuth();
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  useEffect(() => {
    if (isAuthenticated) {
      if (userRole === 'superadmin') {
        navigate('/admin/super');
      } else if (userRole === 'subadmin') {
        navigate('/admin/sub');
      }
    }
  }, [isAuthenticated, userRole, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const success = login(formData.email, formData.password, role as UserRole);
    
    if (success) {
      toast({
        title: 'Login Successful',
        description: `Welcome back!`,
      });
      
      if (role === 'superadmin') {
        navigate('/admin/super');
      } else {
        navigate('/admin/sub');
      }
    } else {
      toast({
        title: 'Login Failed',
        description: 'Invalid email or password',
        variant: 'destructive',
      });
    }
  };

  const isSuperAdmin = role === 'superadmin';

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <Ticket className="h-10 w-10 text-blue-600" />
            <h1 className="text-3xl font-bold text-slate-900">TicketHub</h1>
          </Link>
        </div>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-2xl">
              {isSuperAdmin ? 'Super Admin Login' : 'Sub Admin Login'}
            </CardTitle>
            <CardDescription>
              {isSuperAdmin 
                ? 'Access platform management and analytics' 
                : 'Manage your events and view sales data'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    id="email"
                    type="email"
                    placeholder={isSuperAdmin ? 'admin@ticketapp.com' : 'subadmin@ticketapp.com'}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder={isSuperAdmin ? 'admin123' : 'sub123'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <Button type="submit" className="w-full" size="lg">
                Sign In
              </Button>
            </form>

            {!isSuperAdmin && (
              <div className="mt-6 text-center">
                <p className="text-sm text-slate-600">
                  Don't have an account?{' '}
                  <Link to="/signup" className="text-blue-600 hover:underline font-medium">
                    Sign up
                  </Link>
                </p>
              </div>
            )}

            <div className="mt-4 text-center">
              <Link to="/" className="text-sm text-blue-600 hover:underline">
                Back to Home
              </Link>
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <p className="text-xs text-blue-900 font-semibold mb-1">Demo Credentials:</p>
              <p className="text-xs text-blue-800">
                {isSuperAdmin 
                  ? 'Email: admin@ticketapp.com | Password: admin123'
                  : 'Create an account or use existing credentials'}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
